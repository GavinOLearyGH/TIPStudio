import {chromium} from "playwright";
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {mkdir,readFile} from "node:fs/promises";
const server=spawn("python3",["-m","http.server","8765","--bind","127.0.0.1"],{stdio:"ignore"});
const base="http://127.0.0.1:8765/";
let browser;
const names=["TIPDaily","TIPWars","TIPDots","TIPStudio","TIPCoach","TIP7","TIP9"];
const sizes=[[320,568],[360,640],[390,844],[430,932],[768,1024],[1363,936],[390,600],[667,375]];
try{
 let ready=false;for(let i=0;i<60;i++){try{if((await fetch(base)).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,100))}assert.ok(ready,"Local server");
 browser=await chromium.launch({headless:true});
 await mkdir("qa-artifacts",{recursive:true});
 for(const [width,height] of sizes){
  const ctx=await browser.newContext({viewport:{width,height},reducedMotion:"reduce",serviceWorkers:"block"});
  await ctx.route("**/*",route=>new URL(route.request().url()).hostname==="127.0.0.1"?route.continue():route.abort());
  const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  await page.goto(base);await page.getByRole("heading",{name:"Make every club count."}).waitFor();
  const geom=await page.evaluate(()=>{const r=s=>{const b=document.querySelector(s).getBoundingClientRect();return {w:b.width,h:b.height,bottom:b.bottom,y:b.y}};return {row:r(".tip-app-header__row"),mark:r(".tip-app-header__mark"),btn:r(".tip-app-header__menu"),main:r("main"),gap:parseFloat(getComputedStyle(document.querySelector("main")).paddingTop),font:getComputedStyle(document.querySelector(".tip-app-header__name")).fontSize,weight:getComputedStyle(document.querySelector(".tip-app-header__name")).fontWeight,descriptor:getComputedStyle(document.querySelector(".tip-app-header__descriptor")).fontSize,overflow:document.documentElement.scrollWidth>innerWidth}});
  assert.equal(geom.row.h,64);assert.equal(geom.row.w,Math.min(width,560));assert.equal(geom.mark.w,36);assert.equal(geom.mark.h,36);assert.ok(geom.btn.w>=48&&geom.btn.h>=48);assert.equal(geom.gap,24);assert.equal(geom.font,"20px");assert.equal(geom.weight,"800");assert.equal(geom.descriptor,"12px");assert.equal(geom.overflow,false);
  const button=page.getByRole("button",{name:"Explore TIP products"}),nav=page.getByRole("navigation",{name:"TIP products"});
  if(width===390&&height===844){await page.screenshot({path:"qa-artifacts/home-mobile.png",fullPage:true});const jpg=await page.screenshot({type:"jpeg",quality:60});console.log("TIPSTUDIO_HOME_JPEG "+jpg.toString("base64"))}
  await button.click();
  assert.equal(await nav.isVisible(),true);
  assert.deepEqual(await nav.locator(".tip-product-nav__link").evaluateAll(es=>es.map(e=>e.querySelector("span").childNodes[0].textContent)),names);
  assert.equal(await nav.locator('[aria-current="page"]').count(),1);assert.match(await nav.locator('[aria-current="page"]').textContent(),/TIPStudio/);
  assert.deepEqual(await nav.locator("h3").allTextContents(),["TIP Games · Play the Game","TIP Studio · Build the Bag","TIP Training · Build the Player"]);
  assert.equal(await nav.getByRole("link",{name:/TIPDaily/}).getAttribute("href"),"https://www.theirishpar.com/DailyChallenge/");
  assert.equal(await nav.locator(".tip-product-nav__link").evaluateAll(es=>es.every(e=>e.getBoundingClientRect().height>=48)),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(width===390&&height===844){await page.screenshot({path:"qa-artifacts/menu-mobile.png",fullPage:true});console.log("TIPSTUDIO_MENU_JPEG "+(await page.screenshot({type:"jpeg",quality:60,fullPage:true})).toString("base64"))}
  await page.keyboard.press("Escape");assert.equal(await nav.isVisible(),false);assert.equal(await button.evaluate(e=>document.activeElement===e),true);
  await page.locator('a[href="#/bag"]').click();await page.getByRole("heading",{name:"My Bag",exact:true}).waitFor();
  await page.locator('a[href="#/bag/new"]').first().click();await page.getByRole("heading",{name:"Add club",exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(width===390&&height===844){await page.screenshot({path:"qa-artifacts/add-club-mobile.png",fullPage:true});console.log("TIPSTUDIO_FORM_JPEG "+(await page.screenshot({type:"jpeg",quality:60,fullPage:true})).toString("base64"))}
  assert.deepEqual(errors,[]);await ctx.close();console.log("PASS "+width+"×"+height+" V1.1 header, seven-entry menu, 48px targets, bag form, no horizontal overflow");
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true,serviceWorkers:"block"});
 const page=await ctx.newPage();await page.goto(base);
 await page.evaluate(()=>localStorage.setItem("tipdaily.test.sentinel","untouched"));
 await page.locator('a[href="#/bag"]').click();await page.getByRole("link",{name:"Add club",exact:true}).click();
 await page.getByLabel("Club name (required)").fill("7 iron");
 await page.getByLabel("Brand / model").fill("My iron");
 await page.getByLabel("Loft",{exact:true}).fill("32°");await page.getByLabel("Length",{exact:true}).fill("37 in");
 await page.getByLabel("Notes").fill("Test note");
 await page.getByRole("button",{name:"Save club"}).click();
 await page.getByRole("heading",{name:"7 iron",exact:true}).waitFor();assert.match(await page.locator(".club-card").innerText(),/32°/);
 await page.reload();await page.getByRole("heading",{name:"7 iron",exact:true}).waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem("tipdaily.test.sentinel")),"untouched");
 await page.getByRole("link",{name:"Edit 7 iron"}).click();await page.getByLabel("Club name (required)").fill("<img src=x onerror=alert(1)>");
 page.once("dialog",d=>d.dismiss());await page.getByRole("link",{name:"Cancel",exact:true}).click();await page.waitForFunction(()=>location.hash.startsWith("#/bag/edit/"));assert.equal(await page.getByLabel("Club name (required)").inputValue(),"<img src=x onerror=alert(1)>");
 await page.getByRole("button",{name:"Save club"}).click();await page.getByRole("heading",{name:"<img src=x onerror=alert(1)>",exact:true}).waitFor();assert.equal(await page.locator(".club-card img").count(),0);
 await page.screenshot({path:"qa-artifacts/bag-record-mobile.png",fullPage:true});
 const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Export My Bag"}).click();const download=await downloadPromise;assert.equal(download.suggestedFilename(),"TIPStudio-My-Bag.json");const data=JSON.parse(await readFile(await download.path(),"utf8"));assert.equal(data.clubs.length,1);
 await page.getByRole("link",{name:/Edit </}).click();page.once("dialog",d=>d.accept());await page.getByRole("button",{name:"Remove club"}).click();await page.getByRole("heading",{name:"Start with one club."}).waitFor();
 await page.getByRole("link",{name:"← Home",exact:true}).click();await page.locator('a[href="#/workshop"]').click();
 await page.getByRole("button",{name:"Enquire about club building"}).click();await page.getByLabel("Details (optional)").fill("Replace my grip & check lie");
 const mail=await page.locator("#enquiry-link").getAttribute("href");assert.ok(mail.startsWith("mailto:theirishpar@gmail.com?"));assert.ok(decodeURIComponent(mail).includes("Replace my grip & check lie"));
 await page.getByLabel("Details (optional)").fill("");await page.screenshot({path:"qa-artifacts/workshop-mobile.png",fullPage:true});
 await page.getByRole("link",{name:"← Home",exact:true}).click();await page.locator('a[href="#/equipment"]').click();await page.getByText("Loft",{exact:true}).click();assert.equal(await page.locator("details[open]").count(),1);
 await page.screenshot({path:"qa-artifacts/equipment-mobile.png",fullPage:true});
 await page.goto(base+"#/bag/new");await page.getByLabel("Club name (required)").fill("Must not overwrite");await page.evaluate(()=>localStorage.setItem("tipstudio.bag.v1","{not valid"));await page.getByRole("button",{name:"Save club"}).click();await page.getByText("Unable to save.",{exact:false}).waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem("tipstudio.bag.v1")),"{not valid");page.once("dialog",d=>d.accept());await page.reload();await page.goto(base+"#/bag");await page.reload();await page.getByRole("button",{name:"Download existing data"}).waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem("tipstudio.bag.v1")),"{not valid");assert.equal(await page.getByRole("link",{name:"Add club",exact:true}).count(),0);
 await ctx.close();console.log("PASS bag create/edit/save/reload/delete/export, draft guard, escaped user data, foreign keys, enquiry draft, reference, corrupt storage protection");
 const remote=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});
 await remote.route("**/*",async route=>{const u=new URL(route.request().url());if(u.hostname!=="gavinolearygh.github.io"||!u.pathname.startsWith("/TIPStudio/"))return route.abort();const res=await remote.request.get(base+u.pathname.slice("/TIPStudio/".length)+u.search,{failOnStatusCode:false});await route.fulfill({response:res})});
 const rp=await remote.newPage();await rp.goto("https://gavinolearygh.github.io/TIPStudio/");await rp.getByRole("button",{name:"Explore TIP products"}).click();assert.equal(await rp.getByRole("link",{name:/TIPDaily/}).getAttribute("href"),"https://gavinolearygh.github.io/TIPOS_V3.0/daily-challenge/");assert.match(await rp.getByRole("link",{name:/TIPDaily/}).textContent(),/Playable Preview/);await remote.close();console.log("PASS exact Pages host uses TIPDaily preview only");
}finally{await browser?.close();server.kill()}
