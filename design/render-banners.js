const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [s, m, w, h] of [['1','0',1920,700],['1','1',1080,1350],['2','0',1920,700],['2','1',1080,1350]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await p.goto(`file://${__dirname}/banner.html?s=${s}&m=${m}`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${__dirname}/b${s}${m==="1"?"-mobile":""}.png` });
    await p.close();
  }
  await b.close();
})();
