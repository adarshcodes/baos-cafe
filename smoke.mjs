import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4219,strictPort:true}})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:840}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await page.goto('http://127.0.0.1:4219/',{waitUntil:'networkidle'})
 await page.waitForTimeout(1200)
 assert(await page.locator('#world').isVisible())
 await page.locator('.intro a').click()
 await page.waitForTimeout(1600)
 for(const index of [1,2,3,4,0]){
  await page.locator('#tabs button').nth(index).click()
  await page.locator('#feature').evaluate(i=>i.decode())
  assert(await page.locator('#prices div').count()>1)
 }
 await page.locator('#lang').click()
 assert.equal(await page.locator('html').getAttribute('lang'),'de')
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.locator('header .logo').click()
 await page.waitForTimeout(500)
 assert(await page.locator('body.static').count())
 assert.deepEqual(errors,[])
 console.log('Build and five menu categories, images, DE and reduced motion passed')
} finally {await browser.close();server.httpServer.close()}
