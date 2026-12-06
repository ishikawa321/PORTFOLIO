import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:430,height:820},deviceScaleFactor:1});
for(const [id,url] of [['bukidnon','https://bukidnon-scenes.vercel.app/'],['atelier','https://atelier-4ij7.vercel.app/'],['waterdistrict','https://maramag-waterdistrict-web.vercel.app/login']]) {
 await page.goto(url,{waitUntil:'networkidle',timeout:45000}).catch(()=>{});
 const options=id==='atelier'?{clip:{x:0,y:96,width:430,height:724}}:{};
 await page.screenshot({...options,path:`public/projects/${id}-mobile.jpg`,type:'jpeg',quality:90});
}
await browser.close();
