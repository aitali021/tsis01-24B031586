// Static checks for the TSIS #01 checker rules. Usage: node tools/check_site.mjs
// No dependencies. Prints PASS/FAIL per check and exits 1 on any failure.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));
const html = readFileSync(join(SRC, "index.html"), "utf8");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(SRC, "js/i18n.js"), "utf8"), ctx);
const T = ctx.window.TEXTS;
let failed = 0;
const check = (name, ok, info = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${info ? "  — " + info : ""}`);
  if (!ok) failed++;
};

check("meta charset utf-8", /<meta charset="utf-8">/i.test(html));
check("viewport meta", /<meta name="viewport"[^>]*width=device-width/i.test(html));
check("meaningful <title>", /<title>[^<]{10,}<\/title>/.test(html));
for (const l of ["kk", "ru", "en"]) check(`button data-testid=lang-${l}`, html.includes(`data-testid="lang-${l}"`));
check("menu button data-testid=menu", html.includes('data-testid="menu"'));
for (const s of ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"])
  check(`data-section=${s}`, html.includes(`data-section="${s}"`));

const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
check("every <img> has alt", imgs.every((i) => /\salt="/.test(i)), `${imgs.length} images`);

const files = ["index.html", "404.html", "css/style.css", "js/app.js", "js/i18n.js"];
const insecure = files.filter((f) => /(src|href|url\()\s*=?\s*["']?http:\/\//i.test(readFileSync(join(SRC, f), "utf8")));
check("no insecure http:// assets or links", insecure.length === 0, insecure.join(", "));

const local = [...html.matchAll(/(?:src|href)="([^"#:?]+)"/g)].map((m) => m[1]).filter((p) => !p.startsWith("//"));
const missing = local.filter((p) => !existsSync(join(SRC, p)));
check("all local files referenced by index.html exist", missing.length === 0, missing.join(", ") || `${local.length} files`);

const keys = Object.keys(T.en);
for (const l of ["kk", "ru"]) {
  const miss = keys.filter((k) => !(k in T[l]));
  const extra = Object.keys(T[l]).filter((k) => !(k in T.en));
  check(`${l} has every key of en`, miss.length === 0 && extra.length === 0, [...miss, ...extra].join(", "));
  const same = keys.filter((k) => T[l][k] === T.en[k] && /[a-z]{4}/i.test(T.en[k]));
  check(`${l} has no untranslated (identical to en) strings`, same.length === 0, same.join(", "));
}
const used = [...html.matchAll(/data-i18n="([^"]+)"/g), ...html.matchAll(/data-i18n-attr="[^:"]+:([^"]+)"/g)].map((m) => m[1]);
const undef = [...new Set(used)].filter((k) => !(k in T.en));
check("every data-i18n key is defined", undef.length === 0, undef.join(", "));
check("no placeholder text left", !/lorem ipsum|TODO|CONTACT_EMAIL_HERE/i.test(html + readFileSync(join(SRC, "js/app.js"), "utf8")));
check("no secrets (password/token/api key) in src", !/(password|api[_-]?key|secret|token)\s*[:=]/i.test(files.map((f) => readFileSync(join(SRC, f), "utf8")).join("\n")));

const kb = (files.reduce((s, f) => s + readFileSync(join(SRC, f)).length, 0) + local.reduce((s, p) => s + (existsSync(join(SRC, p)) && !files.includes(p) ? readFileSync(join(SRC, p)).length : 0), 0)) / 1024; // text files + images/icons referenced by index.html
check("total page weight < 150 KB", kb < 150, `${kb.toFixed(1)} KB`);

console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
