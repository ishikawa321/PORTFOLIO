import { chromium } from '@playwright/test';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
for (const [id,url] of [['bukidnon','https://bukidnon-scenes.vercel.app/'],['atelier','https://atelier-4ij7.vercel.app/'],['waterdistrict','https://maramag-waterdistrict-web.vercel.app/login']]) {
 await page.goto(url,{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
 await page.screenshot({...(id === 'atelier' ? {clip:{x:0,y:96,width:1440,height:904}} : {}),path:`public/projects/${id}.jpg`,type:'jpeg',quality:90});
 console.log(id,await page.title());
}
await browser.close();
