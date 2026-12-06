import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path";
const CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", port=9334;
const c=spawn(CH,["--headless=new","--disable-gpu",`--remote-debugging-port=${port}`,`--user-data-dir=${mkdtempSync(join(tmpdir(),"cdp-"))}`,"about:blank"],{stdio:"ignore"});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let t;
for(let i=0;i<50&&!t;i++){try{t=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==="page")}catch{await sleep(200)}}
const ws=new WebSocket(t.webSocketDebuggerUrl); await new Promise(r=>ws.addEventListener("open",r));
let id=0;const p=new Map();ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(p.has(m.id)){p.get(m.id)(m);p.delete(m.id)}});
const send=(method,params={})=>new Promise(r=>{const i=++id;p.set(i,r);ws.send(JSON.stringify({id:i,method,params}))});
const ev=async x=>(await send("Runtime.evaluate",{expression:x,returnByValue:true})).result?.result?.value;
await send("Network.enable"); await send("Network.setCacheDisabled",{cacheDisabled:true});
for(const lang of ["kk","ru","en"]){
 await send("Page.navigate",{url:`https://aitali24b031586.free.nf/?lang=${lang}`});
 for(let i=0;i<40;i++){await sleep(500);if(await ev("!!document.querySelector('[data-section=privacy]')"))break}
 await ev("[...document.images].forEach(i=>i.loading=\"eager\")"); await sleep(2500);
 console.log(lang, await ev("JSON.stringify({lang:document.documentElement.lang,sw:document.documentElement.scrollWidth,imgs:[...document.images].map(i=>i.src.split(\"/\").pop()+\":\"+i.complete+\":\"+i.naturalWidth),music:document.querySelector(\"[data-i18n=\\\"act.music\\\"]\")?.textContent.slice(0,60),privacy:document.querySelector('[data-section=privacy] [data-i18n=\"privacy.text\"]')?.textContent.slice(0,140),gh:[...document.querySelectorAll('a[href*=github]')].map(a=>a.href)})"));
}
ws.close(); c.kill();
