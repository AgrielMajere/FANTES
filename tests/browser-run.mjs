import {chromium} from 'playwright';
import {createServer} from 'vite';
import {mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';

const server = await createServer({root:resolve('tests/browser'),server:{host:'127.0.0.1',port:38097,strictPort:true,fs:{allow:[process.cwd()]}}});
const profile = await mkdtemp(join(tmpdir(),'fantes-save-test-'));
const results=[];
let browser;
try {
  await server.listen();
  for (const phase of ['create','resume']) {
    browser = await chromium.launchPersistentContext(profile,{
      ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),
      headless:true,args:['--no-sandbox'],
    });
    const page = await browser.newPage();
    const errors=[];page.on('pageerror',e=>errors.push(String(e)));
    await page.goto(`http://127.0.0.1:38097/?phase=${phase}`);
    await page.locator('#result[data-state="pass"],#result[data-state="fail"]').waitFor();
    const result=JSON.parse(await page.locator('#result').textContent());
    result.pageErrors=errors;
    result.userAgent=await page.evaluate(()=>navigator.userAgent);
    results.push(result);
    assert.equal(result.pass,true,JSON.stringify(result));
    assert.equal(errors.length,0);
    // Close the browser process, then open the same test profile afresh.
    await browser.close();browser=undefined;
  }
  assert.equal(results[0].selectedHero.id,results[1].selectedHero.id);
  assert.deepEqual(results[0].selectedHero,results[1].selectedHero);
  await mkdir('tests/results',{recursive:true});
  await writeFile('tests/results/opening-browser.json',JSON.stringify({verifiedAt:new Date().toISOString(),browserRestartTest:true,results},null,2)+'\n');
  console.log('PASS: four independent heroes, appearance and journey preserved across a real browser restart.');
} finally {
  if(browser)await browser.close();
  await server.close();
  await rm(profile,{recursive:true,force:true});
}
