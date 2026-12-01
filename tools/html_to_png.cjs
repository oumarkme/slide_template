// Screenshots every slide of html/index.html, one PNG per slide, and reports
// slides whose content does not fit the window.
// Usage: node html_to_png.cjs <index.html> <out_dir> [WxH] [playwright_dir]
// Needs playwright (npm install playwright) and Chromium
// (npx playwright install chromium).
const path = require('path');
const fs = require('fs');

const [indexHtml, outDir, size = '1280x720', pwDir] = process.argv.slice(2);
const {chromium} = require(pwDir || 'playwright');

(async () => {
  fs.mkdirSync(outDir, {recursive: true});
  const [width, height] = size.split('x').map(Number);
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport: {width, height}});
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('file://' + path.resolve(indexHtml));
  await page.waitForFunction(
      () => window.Reveal && Reveal.isReady && Reveal.isReady(),
  );
  await page.waitForLoadState('networkidle');
  const count = await page.evaluate(() => Reveal.getTotalSlides());
  for (let i = 0; i < count; i++) {
    await page.evaluate((k) => Reveal.slide(k), i);
    await page.waitForTimeout(250);
    const name = String(i + 1).padStart(2, '0');
    await page.screenshot({path: path.join(outDir, `h-${name}.png`)});
    const report = await page.evaluate(() => {
      const slide = Reveal.getCurrentSlide();
      const body = slide.querySelector('.body');
      if (!body) return null;
      return {
        fit: Number(body.style.getPropertyValue('--fit') || 1).toFixed(2),
        tall: body.scrollHeight - body.clientHeight,
        wide: body.scrollWidth - body.clientWidth,
      };
    });
    if (report && (report.fit < 1 || report.tall > 1 || report.wide > 1)) {
      console.log(`slide ${name}: text scale ${report.fit}, overflow ` +
          `${report.tall} px down, ${report.wide} px right`);
    }
  }
  await browser.close();
  console.log(`wrote ${count} PNGs to ${outDir}` +
      (errors.length ? `; page errors: ${errors.join(' | ')}` : ''));
})();
