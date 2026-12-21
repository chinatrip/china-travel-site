// Run against the uploaded build. Never treat a green upload or a reused alias as evidence.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import matter from 'gray-matter';
import { isPublishedPage } from '../../src/lib/content-locales.mjs';
import { checkBrowser } from './browser.mjs';

export function plan(files) {
  const pages = new Set();
  const articles = new Map();
  for (const file of files) {
    const article = file.match(/^src\/content\/(guides|apps)\/(?:(zh|es)\/)?([a-z0-9-]+)\.md$/);
    if (article) {
      const [, section, lang, slug] = article;
      articles.set((lang ? '/' + lang : '') + '/' + section + '/' + slug, file);
    } else if (/^src\/content\/.*\.md$/.test(file)) {
      throw new Error('Unmapped content path: ' + file);
    }
    const page = file.match(/^src\/pages\/([a-z0-9/-]+)\.astro$/);
    if (page && page[1] !== '404') pages.add('/' + (page[1] + '/').replace(/(^|\/)index\/$/, '$1'));
    if (/^src\/(layouts|components|styles)\/|^worker\//.test(file)) {
      for (const route of ['/guides/', '/zh/guides/', '/apps/', '/zh/apps/']) pages.add(route);
    }
    if (/^src\/(lib\/facts|pages\/api|layouts\/GuideLayout)|^worker\/|^scripts\/acceptance\//.test(file)) {
      for (const route of ['/guides/visa-types', '/zh/guides/visa-types', '/es/guides/visa-types', '/apps/12306']) {
        if (!articles.has(route)) articles.set(route, null);
      }
    }
  }
  return { pages, articles };
}

export async function request(origin, path, status = 200) {
  const response = await fetch(origin + path, {
    redirect: 'manual', signal: AbortSignal.timeout(12000),
    headers: { 'Cache-Control': 'no-cache', Referer: 'https://chinaguide.ai/' },
  });
  assert.equal(response.status, status, path + ' HTTP ' + response.status + ', expected ' + status);
  return response.text();
}

export async function verifyPage(origin, path, build) {
  const html = await request(origin, path);
  assert.ok(html.includes('<meta name="chinaguide-build" content="' + build + '"'), path + ' 版本标记缺失或与本次构建不符');
  assert.ok(html.includes('<h1'), path + ' 缺少一级标题');
}

async function verifyAsset(origin, path) {
  const expected = readFileSync('dist' + path, 'utf8');
  assert.ok(expected && (await request(origin, path)) === expected, path + ' 与本次构建产物不一致');
}

async function verifyArticle(origin, route, file, build) {
  const published = !file || (existsSync(file) && isPublishedPage(matter.read(file).data));
  const assets = [route + '.json'];
  if (!/^\/(es|zh)\//.test(route)) assets.push(route + '.md');
  if (!published) {
    for (const path of [route + '/', ...assets]) await request(origin, path, 404);
    return '已删除或未发布，确认返回 404';
  }
  await verifyPage(origin, route + '/', build);
  for (const path of assets) await verifyAsset(origin, path);
  return 'HTML + ' + (assets.length === 2 ? 'JSON + Markdown' : 'JSON');
}

export async function verify({ origin, build, files, output, attempts = 8, browser = checkBrowser }) {
  assert.ok(build && new URL(origin).origin === origin);
  const results = [];
  async function check(name, run) {
    const result = { name };
    results.push(result);
    try {
      result.detail = await run();
      result.ok = true;
    } catch (err) {
      result.ok = false;
      result.detail = err.message.split('\n')[0].slice(0, 180);
    }
    console.log(result.ok ? 'PASS' : 'FAIL', name, result.detail || '');
    return result.ok;
  }
  const ready = await check('首页构建版本', async () => {
    for (let i = 1; ; i++) {
      try {
        await verifyPage(origin, '/', build);
        return;
      } catch (err) {
        if (i >= attempts) throw err;
        await sleep(4000);
      }
    }
  });
  if (ready) {
    await check('Agent 页面索引与构建产物一致', () => verifyAsset(origin, '/api/v1/pages.json'));
    await check('改动范围解析', async () => {
      const { pages, articles } = plan(files);
      const tasks = [
        ...Array.from(pages, path => () => check(path, () => verifyPage(origin, path, build))),
        ...Array.from(articles, ([route, file]) => () => check(route + '/', () => verifyArticle(origin, route, file, build))),
      ];
      for (let i = 0; i < tasks.length; i += 4) await Promise.all(tasks.slice(i, i + 4).map(run => run()));
      return tasks.length + ' 个附加页面';
    });
    try {
      await browser(origin, build, check);
    } catch (err) {
      await check('浏览器运行环境', () => { throw err; });
    }
  } else {
    results.push({ name: '页面、Agent 索引与浏览器交互', ok: null, detail: '版本未确认，跳过' });
  }
  writeFileSync(output, JSON.stringify({ origin, build, files, results }));
  return results.every(r => r.ok === true);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { QA_ORIGIN, CI_BUILD_ID, QA_BASE, RUNNER_TEMP } = process.env;
  const base = !QA_BASE || /^0+$/.test(QA_BASE) ? 'HEAD^' : QA_BASE;
  const files = execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', base, 'HEAD', '--'],
    { encoding: 'utf8' }).split('\0').filter(Boolean);
  const passed = await verify({ origin: QA_ORIGIN, build: CI_BUILD_ID, files, output: join(RUNNER_TEMP, 'qa.json') });
  if (!passed) process.exitCode = 1;
}
