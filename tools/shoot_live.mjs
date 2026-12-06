// Screenshots of the deployed site through the Chrome DevTools Protocol.
// Usage: node tools/shoot_live.mjs <site-url> <out-dir>
// Needs Google Chrome. Mobile shots use device emulation (375x812),
// because the site forbids framing (frame-ancestors 'none').
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [site, outDir] = process.argv.slice(2);
if (!site || !outDir) { console.error("usage: shoot_live.mjs <url> <out-dir>"); process.exit(1); }
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9333;
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`,
  "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); }
  catch { await sleep(200); }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true })).result?.result?.value;

await send("Page.enable");
for (const [kind, w, h, mobile] of [["desktop", 1440, 1000, false], ["mobile", 375, 812, true]]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
  for (const lang of ["kk", "ru", "en"]) {
    await send("Page.navigate", { url: `${site}/?lang=${lang}` });
    // InfinityFree first answers with a JS challenge page that reloads itself.
    for (let i = 0; i < 40; i++) { await sleep(500); if (await evalJs("!!document.querySelector('[data-section=intro]')")) break; }
    await sleep(1200);
    const info = await evalJs("JSON.stringify({lang:document.documentElement.lang,sw:document.documentElement.scrollWidth,iw:innerWidth,url:location.href})");
    const shot = await send("Page.captureScreenshot", { format: "png" });
    const file = join(outDir, `deployed-${kind}-${lang}.png`);
    writeFileSync(file, Buffer.from(shot.result.data, "base64"));
    console.log(kind, lang, info, "->", file);
  }
}
ws.close(); chrome.kill();
