const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
(async () => {
  // Optional installed browser, e.g. PLAYWRIGHT_CHROMIUM_CHANNEL=msedge.
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL });
  try {
    const slides = process.argv.includes("--first-only") ? ["1"] : ["1", "2"];
    for (const slide of slides) {
      for (const [mobile, width, height] of [[false, 1920, 700], [true, 1080, 1350]]) {
        const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
        const url = pathToFileURL(path.join(__dirname, "banner.html"));
        url.searchParams.set("s", slide);
        url.searchParams.set("m", mobile ? "1" : "0");
        await page.goto(url.href);
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(__dirname, "..", "public", "images", "banners", `banner-${slide}${mobile ? "-mobile" : ""}.jpg`), type: "jpeg", quality: 90 });
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
