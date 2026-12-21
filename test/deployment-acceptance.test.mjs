import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { plan, verify, verifyPage } from '../scripts/acceptance/check.mjs';
import { advice, matchingPR, pending, render, report, reviewContext } from '../scripts/acceptance/report.mjs';

const origin = 'https://preview.example';
const build = 'merge-45-1';
const stages = { tests: 'success', deploy: 'success', verify: 'success' };
function temp(t) {
  const dir = mkdtempSync(join(tmpdir(), 'cg-qa-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('diff selection preserves language, collection, renamed paths and the 12306 slug', () => {
  const { pages, articles } = plan(['src/pages/zh/checklist.astro', 'src/pages/apps/index.astro',
    'src/content/apps/zh/12306.md', 'src/content/guides/es/visa-types.md', 'src/content/guides/old.md']);
  assert.deepEqual([...pages], ['/zh/checklist/', '/apps/']);
  assert.deepEqual([...articles.keys()], ['/zh/apps/12306', '/es/guides/visa-types', '/guides/old']);
  assert.throws(() => plan(['src/content/guides/new/lang/page.md']), /Unmapped/);
  assert.ok(plan(['src/lib/facts.mjs']).articles.has('/zh/guides/visa-types'));
});

test('HTTP 200 on the previous alias is not a pass and stops downstream checks', async t => {
  const output = join(temp(t), 'results.json');
  t.mock.method(globalThis, 'fetch', async () => new Response('<meta name="chinaguide-build" content="old"><h1>old</h1>'));
  let called = false;
  const ok = await verify({ origin, build, files: [], output, attempts: 1, browser: () => { called = true; } });
  assert.equal(ok, false);
  assert.equal(called, false);
  const { results } = JSON.parse(readFileSync(output));
  assert.deepEqual(results.map(r => r.ok), [false, null]);
});

test('a missing or redirected route fails even when the home page is available', async t => {
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    assert.equal(opts.redirect, 'manual');
    if (url === origin + '/') return new Response('<meta name="chinaguide-build" content="merge-45-1"><h1>new</h1>');
    return new Response('', { status: url.endsWith('/zh/') ? 302 : 404 });
  });
  await verifyPage(origin, '/', build);
  await assert.rejects(verifyPage(origin, '/zh/', build), /302/);
  await assert.rejects(verifyPage(origin, '/apps/12306/', build), /404/);
});

test('a skipped upload, failed test, absent evidence or browser failure never claims acceptance', () => {
  const results = [{ name: 'QR', ok: true }];
  const base = { origin, preview: true, results, stages };
  assert.match(render(base), /自动验收通过/);
  for (const override of [
    { stages: { tests: 'failure', deploy: 'skipped', verify: 'skipped' } },
    { stages: { ...stages, deploy: 'skipped', verify: 'skipped' } },
    { results: [] }, { results: [{ name: 'QR', ok: false, detail: 'wrong bot' }] },
  ]) {
    assert.doesNotMatch(render({ ...base, ...override }), /自动验收通过/);
  }
  assert.match(render({ ...base, preview: false, stages: { ...stages, verify: 'failure' } }), /不会自动回滚/);
});

test('only an unambiguous exact merge commit gets a production comment', () => {
  const pr = { number: 177, base: { ref: 'main' }, merged_at: 'today', merge_commit_sha: 'abc' };
  assert.equal(matchingPR([pr], 'abc'), 177);
  assert.equal(matchingPR([pr], 'def'), null);
  assert.equal(matchingPR([{ ...pr, merged_at: null }], 'abc'), null);
  assert.equal(matchingPR([pr, { ...pr, number: 178 }], 'abc'), null);
  assert.equal(matchingPR([], 'abc'), null);
});

function fakePR() {
  const updates = [];
  const context = { repo: { owner: 'example', repo: 'site' }, eventName: 'pull_request', sha: 'merge', runId: 45,
    payload: { pull_request: { number: 1, head: { sha: 'abc', repo: { full_name: 'example/site' } } } } };
  const github = {
    paginate: async () => ['someone', 'github-actions[bot]'].map((login, i) => ({
      user: { login }, body: '<!-- ci-preview-bot -->\nold', id: i + 1,
    })),
    rest: {
      pulls: { get: async () => ({ data: { state: 'open', head: { sha: 'abc' } } }) },
      issues: { updateComment: async data => updates.push(data) },
    },
  };
  return { github, context, updates };
}

test('pending replaces the bot’s evidence only, and an old rerun cannot overwrite a newer push', async () => {
  const api = fakePR();
  assert.equal(await pending(api), true);
  assert.equal(api.updates[0].comment_id, 2);
  assert.match(api.updates[0].body, /正在验证.*旧版结果已失效/);
  api.context.payload.pull_request.head.sha = 'older';
  assert.equal(await pending(api), false);
  assert.equal(api.updates.length, 1);
});

test('fork summaries work without credentials, and stale evidence fails closed', async t => {
  const dir = temp(t);
  const summary = join(dir, 'summary.md');
  const vars = { RUNNER_TEMP: dir, GITHUB_STEP_SUMMARY: summary, QA_ORIGIN: origin, CI_BUILD_ID: build,
    GITHUB_REPOSITORY: 'example/site', TESTS_OUTCOME: 'success', DEPLOY_OUTCOME: 'success', VERIFY_OUTCOME: 'success' };
  const old = { ...process.env };
  t.after(() => { for (const k of Object.keys(vars)) if (k in old) process.env[k] = old[k]; else delete process.env[k]; });
  Object.assign(process.env, vars);
  const api = fakePR();
  api.context.payload.pull_request.head.repo.full_name = 'fork/site';
  const failures = [];
  await report({ ...api, core: { setFailed: msg => failures.push(msg) } });
  assert.equal(api.updates.length, 0);
  assert.equal(failures.length, 1);
  assert.match(readFileSync(summary, 'utf8'), /自动验收失败/);
});

test('open review threads stay unresolved even if their files changed', async () => {
  const thread = { path: 'test.js', isResolved: false, comments: { nodes: [{ url: 'https://github.com/example' }] } };
  const reviewThreads = { nodes: [thread, { ...thread, isResolved: true }], pageInfo: { hasNextPage: false } };
  const github = { graphql: async () => ({ repository: { pullRequest: { reviewThreads } } }) };
  const state = await reviewContext(github, {}, 1, ['test.js']);
  assert.equal(state.open, 1);
  assert.equal(state.touched, 1);
});

test('the advisory model receives no raw error, review body or API key in its prompt', async t => {
  const old = process.env.DEEPSEEK_API_KEY;
  t.after(() => { if (old === undefined) delete process.env.DEEPSEEK_API_KEY; else process.env.DEEPSEEK_API_KEY = old; });
  process.env.DEEPSEEK_API_KEY = 'test-secret';
  const data = { files: ['src/foo.js'], stages, results: [{ name: 'QR', ok: false, detail: 'raw-error' }],
    review: { open: 1, touched: 0, summary: 'raw-comment' } };
  const respond = next => async (_url, options) => {
    assert.doesNotMatch(options.body, /raw-error|raw-comment|test-secret/);
    assert.match(options.body, /QR/);
    return Response.json({ choices: [{ message: { content: JSON.stringify({ next }) } }] });
  };
  assert.equal(await advice(data, respond('检查二维码')), '检查二维码');
  await assert.rejects(advice(data, respond('@someone')), /invalid suggestion/);
});
