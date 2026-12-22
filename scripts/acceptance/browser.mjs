import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import jsQR from 'jsqr';

const bot = 'https://t.me/china_travel_guide_bot';
const link = page => page.getByRole('link', { name: 'Ask on Telegram' });

// Read the displayed QR at CSS size. A correct href does not prove it scans.
async function readQR(image) {
  const { pixels, width, height } = await image.evaluate(async img => {
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.clientWidth;
    canvas.height = img.clientHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return { pixels: [...data.data], width: data.width, height: data.height };
  });
  return jsQR(Uint8ClampedArray.from(pixels), width, height)?.data;
}

export async function checkBrowser(origin, build, check) {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    async function open(path, mobile = false) {
      const page = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 },
        hasTouch: mobile, isMobile: mobile, serviceWorkers: 'block',
      });
      page.setDefaultTimeout(8000);
      // Exercise the real tap, but never contact Telegram or external analytics.
      await page.context().route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.origin === origin) return route.continue();
        if (url.href === bot) return route.fulfill({ status: 200, body: 'intercepted' });
        return route.abort();
      });
      const res = await page.goto(origin + path, {
        referer: 'https://chinaguide.ai/', waitUntil: 'load', timeout: 20000,
      });
      assert.equal(res?.status(), 200, path + ' HTTP status');
      assert.equal(page.url(), origin + path, 'unexpected redirect');
      assert.equal(await page.locator('meta[name="chinaguide-build"]').getAttribute('content'), build, 'stale HTML');
      await page.locator('h1').first().waitFor();
      return page;
    }

    await check('桌面端 · Telegram 地址、图标、二维码默认隐藏', async () => {
      const page = await open('/');
      const button = link(page);
      await button.waitFor();
      assert.equal(await button.getAttribute('href'), bot);
      const logo = button.locator('img[src="/telegram-logo.svg"]');
      await logo.waitFor();
      await logo.evaluate(img => img.decode());
      const qr = button.locator('img[src="/chinaguide-telegram-qr.png"]');
      assert.equal(await qr.count(), 1);
      assert.equal(await qr.isVisible(), false);
      await check('悬浮显示 · 扫码地址与按钮一致', async () => {
        await button.hover();
        await qr.waitFor();
        assert.equal(await readQR(qr), bot, 'QR does not decode to the bot URL');
        await page.mouse.move(0, 0);
        await qr.waitFor({ state: 'hidden' });
      });
      await check('键盘聚焦 · 显示二维码', async () => {
        await page.keyboard.press('Tab');
        await button.focus();
        await qr.waitFor();
      });
    });
    await check('手机端 · 轻触直达 Telegram（拦截外部请求）', async () => {
      const page = await open('/', true);
      const button = link(page);
      assert.equal(await button.getAttribute('href'), bot);
      assert.equal(await button.locator('img[src$="-qr.png"]').isVisible(), false);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'horizontal overflow');
      await Promise.all([page.waitForURL(bot), button.tap()]);
    });
    for (const path of ['/zh/', '/es/']) {
      await check(path + ' · 首页未展示英文咨询入口', async () => {
        const page = await open(path);
        assert.equal(await page.locator('a[href="' + bot + '"]').count(), 0);
        assert.equal(await link(page).count(), 0);
      });
    }
  } finally {
    await browser.close();
  }
}
