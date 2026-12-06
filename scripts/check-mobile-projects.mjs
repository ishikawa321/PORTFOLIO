import { chromium, expect } from '@playwright/test';
const browser = await chromium.launch({channel:'chrome'});
for (const width of [1440,390]) {
 const page = await browser.newPage({viewport:{width,height:900}});
 await page.goto('http://localhost:5173/');
 await page.locator('.project-audivelle').scrollIntoViewIfNeeded();
 await expect.poll(()=>page.locator('.site-background-shade').evaluate(e=>Number(getComputedStyle(e,'::after').opacity))).toBeCloseTo(.76,2);
 await page.locator('.project-audivelle img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
 await page.screenshot({path:`test-results/mobile-apps-${width}.png`});
 for (const name of ['Audivelle','CheckMate']) {
  await page.getByRole('button',{name:`Explore ${name}`,exact:true}).click();
  await page.getByRole('dialog').screenshot({path:`test-results/${name}-${width}.png`});
  const clipped=await page.getByRole('dialog').locator('.chess-screen').evaluateAll(elements=>elements.some(e=>e.scrollHeight>e.clientHeight+2));
  if(clipped) throw new Error('Chess board preview content clipped');
  const broken = await page.getByRole('dialog').locator('img').evaluateAll(imgs=>imgs.filter(img=>!img.complete || !img.naturalWidth).map(img=>img.src));
  if(broken.length) throw new Error(JSON.stringify(broken));
  if(await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth)) throw new Error('Overflow');
  await page.keyboard.press('Escape');
 }
 await page.close();
}
await browser.close();
