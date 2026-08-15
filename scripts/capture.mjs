import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';

await fs.mkdir('proof',{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,800));
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir:'proof/video-tmp',size:{width:1280,height:720}}});
const page=await ctx.newPage();
await page.goto('http://127.0.0.1:4173',{waitUntil:'networkidle'});
await page.screenshot({path:'proof/title.png'});

await page.evaluate(()=>{__carom.reset({seed:42});__carom.startMatch('versus');__carom.serve();__carom.setPaddle('left',{cy:360,vy:0});__carom.setPaddle('right',{cy:360,vy:0});__carom.setBall(0,{x:350,y:430,vx:720,vy:-105,spin:380});__carom.step(36)});
await page.screenshot({path:'proof/gameplay.png'});

await page.evaluate(()=>{__carom.setScore(10,2);__carom.setBall(0,{x:1278,y:350,vx:700,vy:0,spin:0});__carom.step(2)});
const over=await page.evaluate(()=>__carom.snapshot());
if(over.screen!=='matchover'||over.winner!=='left')throw new Error('match-over transition failed: '+JSON.stringify(over));
await page.screenshot({path:'proof/game-over.png'});

await page.evaluate(()=>{__carom.startMatch('versus');__carom.serve();__carom.setPaddle('left',{cy:360,vy:140});__carom.setPaddle('right',{cy:360,vy:-120});__carom.setBall(0,{x:90,y:360,vx:-650,vy:0,spin:0});__carom.setAutoStep(true)});
await page.waitForTimeout(4500);
const video=await page.video();
await page.close();await ctx.close();
await fs.rename(await video.path(),'proof/rally.webm');
await browser.close();server.kill();
