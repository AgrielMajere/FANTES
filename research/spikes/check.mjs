import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import {preview} from 'vite';
const server=await preview({preview:{host:'127.0.0.1',port:38097,strictPort:true}});
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
for (const engine of ['babylon','three','playcanvas']){
  const context=await browser.newContext({viewport:{width:900,height:760}}),page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(`http://127.0.0.1:38097/?engine=${engine}`);
  await page.waitForFunction(()=>window.research?.done,null,{timeout:90000});
  const result=await page.evaluate(()=>window.research.report);
  result.pageErrors=errors;
  // Re-open the browser database after a real reload, and verify slot identity.
  await page.reload();await page.waitForFunction(()=>window.research?.done,null,{timeout:90000});
  result.persistedHeroes=await page.evaluate(()=>window.research.report.previousHeroes);
  if(result.persistedHeroes[0]?.level!==2 || result.persistedHeroes[1]?.level!==7)result.pass=false;
  await page.screenshot({path:`../results/${engine}-diagnostic.png`});
  results.push(result);await context.close();
}
await browser.close();
await new Promise((resolve,reject)=>server.httpServer.close(e=>e?reject(e):resolve()));
await fs.writeFile('../results/browser-checks.json',JSON.stringify({date:new Date().toISOString(),note:'Software rendering. Capability checks only; not a performance or visual quality benchmark.',results},null,2));
console.log(JSON.stringify(results,null,2));
if(results.some(r=>!r.pass || r.pageErrors.length))process.exitCode=1;
