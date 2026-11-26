import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { translationSourceHash } from '../src/lib/translation-source.mjs';
import { checkTranslationFreshness } from '../scripts/check-translation-freshness.mjs';

test('real wiki sync preserves Chinese bytes and reports reader-facing source drift', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'chinaguide-zh-sync-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const wiki = join(root, 'wiki-repo');
  const site = join(root, 'site');
  const content = join(site, 'src/content');
  mkdirSync(join(wiki, 'wiki/concepts'), { recursive: true });
  mkdirSync(join(content, 'guides/zh'), { recursive: true });
  cpSync('scripts', join(site, 'scripts'), { recursive: true });
  cpSync('src/lib', join(site, 'src/lib'), { recursive: true });
  symlinkSync(resolve('node_modules'), join(site, 'node_modules'), 'dir');
  const git = (...args) => execFileSync('git', args, { cwd: wiki, stdio: 'pipe' });
  git('init', '-b', 'main');
  git('config', 'user.name', 'Sync test');
  git('config', 'user.email', 'test@example.com');
  const wikiFile = join(wiki, 'wiki/concepts/sample.md');
  const initial = '---\ntitle: Sample\nlast_verified: 2026-11-01\nreview:\n  status: audited\nfaqs: [{q: Sample?, a: Original}]\n---\nFirst version.\n';
  writeFileSync(wikiFile, initial);
  git('add', '.');
  git('commit', '-m', 'Initial source');
  const env = { ...process.env, GITHUB_TOKEN: '', GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: `url.${wiki}.insteadOf`, GIT_CONFIG_VALUE_0: 'git@github.com:chinatrip/foreigner-visiting-china-wiki.git' };
  const sync = () => execFileSync(process.execPath, ['scripts/sync-content.mjs'], { cwd: site, env, stdio: 'pipe' });
  sync();
  const en = join(content, 'guides/sample.md');
  const zh = join(content, 'guides/zh/sample.md');
  const hash = translationSourceHash(readFileSync(en, 'utf8'));
  const translation = `---\ntitle: 样例\nlang: zh-CN\nsource_en: guides/sample\nsource_last_verified: 2026-11-01\nsource_hash: ${hash}\n---\n初稿。\n`;
  writeFileSync(zh, translation);
  assert.deepEqual(checkTranslationFreshness(content), []);
  const saved = readFileSync(en, 'utf8');
  for (const change of [saved.replace('Original', 'Revised'), saved.replace('2026-11-01', '2026-11-02')]) {
    writeFileSync(en, change);
    assert.ok(checkTranslationFreshness(content).some(message => message.includes('guides/zh/sample.md')));
  }
  writeFileSync(en, saved);
  writeFileSync(wikiFile, initial.replace('First version.', 'Second version.'));
  git('add', '.');
  git('commit', '-m', 'Change body without bumping verification date');
  sync();
  assert.match(readFileSync(en, 'utf8'), /Second version/);
  assert.equal(readFileSync(zh, 'utf8'), translation);
  assert.match(readFileSync(join(site, 'sync-report.md'), 'utf8'), /Translations requiring review[\s\S]*guides\/zh\/sample.md/);
});
