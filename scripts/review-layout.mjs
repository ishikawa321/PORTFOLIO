import { chromium, expect } from '@playwright/test';
const browser = await chromium.launch({channel:'chrome'});
for(const width of [1440,390]) {
 const page=await browser.newPage({viewport:{width,height:900}});
 await page.goto('http://localhost:5173/');
 await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images) img.loading='eager';await Promise.allSettled([...document.images].map(img=>img.decode()));});
 for(const [name,selector] of [['home','#home'],['work','#work'],['skills','#skills']]) {
  await page.locator(selector).evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+window.scrollY-(innerWidth<768?76:96)}));
  if(name!=='home') await expect.poll(()=>page.locator('.site-background-shade').evaluate(e=>Number(getComputedStyle(e,'::after').opacity))).toBeCloseTo(.76,2);
  await page.screenshot({path:`test-results/review-${name}-${width}.png`});
 }
 await page.close();
}
await browser.close();
