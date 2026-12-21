import {chromium} from 'playwright'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage()
page.on('pageerror',e=>console.log(e));page.on('console',m=>{if(['error','warning'].includes(m.type())) console.log(m.text().slice(0,220))})

page.on("response",r=>{if(r.status()>=400) console.log(r.url(),r.status())})
for(const [width,height] of [[1440,900],[375,812],[320,568],[768,1024]]){
 await page.setViewportSize({width,height})
 await page.goto('http://127.0.0.1:5187/',{waitUntil:'networkidle'})
 await page.waitForTimeout(1150)
 console.log(width,await page.evaluate(()=>[document.body.scrollWidth,document.body.className]))
 if(width!==768)await page.screenshot({path:'home'+width+'.jpg'})
 if(width===1440||width===375){
 await page.locator('header .pill').click()
 await page.waitForTimeout(1950)
 console.log(page.url(),await page.evaluate(()=>document.querySelector('#world').parentNode.className))
 await page.screenshot({path:'shop'+width+'.jpg'})
 await page.locator('header .logo').click()
 await page.waitForTimeout(2250)
 console.log(await page.evaluate(()=>[window.scrollY,document.querySelector('#world').parentNode.className]))
 if(width===375)await page.locator('#toggle').click()
 await page.locator('nav a').first().click()
 await page.waitForTimeout(1400)
 console.log(page.url(),await page.evaluate(()=>window.scrollY))
 }
}
await browser.close()
