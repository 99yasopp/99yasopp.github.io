/**
 * Regenerates public/og.png (the social card).
 *
 *   npm run build && npm run preview
 *   node scripts/og.mjs http://localhost:4173/
 *
 * Needs Playwright available (`npm i -D playwright && npx playwright install chromium`).
 * It is a one-time tool, not part of the app or the build.
 */
import { chromium } from 'playwright';

const url = process.argv[2] || 'http://localhost:4173/';

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'dark' });
await page.goto(url, { waitUntil: 'networkidle' });
// Loader floor (1.5s) + intro sweep (2.6s) + a little air.
await page.waitForTimeout(5600);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('public/og.png written');
