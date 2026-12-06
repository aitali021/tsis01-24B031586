---
id: 3
date: 2026-12-06
tool: Claude Code (Claude desktop app) – sub-agent launched from the main session
model: Claude Sonnet (sub-agent), orchestrated by Claude Opus 5.5
stage: testing
---
## Prompt summary

Asked an agent to design a test plan (16–18 tests) that covers every acceptance criterion AC-01..AC-10 and all categories required by the course, using real selectors from the code.

## Exact prompt

```
Read-only task, do not edit files. Project: <repository root>

Context: static trilingual (kk/ru/en) personal site in src/ (index.html, js/app.js, js/i18n.js, css/style.css, 404.html, .htaccess). Requirements and acceptance criteria AC-01..AC-10 are in docs/requirements.csv. It will be hosted on InfinityFree over HTTPS. The course requires at least 12 executed tests covering: navigation, three-language switching, responsive layouts, links, forms, accessibility, browser compatibility, error handling and deployed-site checks; every AC must be covered at least once.

Produce a test plan as CSV rows with exactly these columns: test_id,ac_id,category,steps,expected
- 16 to 18 rows, test_id T-01..T-NN; ac_id may be empty for extra checks (security, deployment).
- steps must be concrete and executable by a person or a browser console in under 2 minutes each; mention real selectors from the code (e.g. data-testid values, element ids).
- Quote fields containing commas.
After the CSV, list in at most 5 bullets which tests can only be run after deployment. Keep the answer under 600 words.
```

## Complete response

```
test_id,ac_id,category,steps,expected
T-01,AC-01,i18n,"Open index.html?lang=en, click [data-testid=lang-kk]. Check document.documentElement.lang and document.title, scan headings #intro-h #education-h #subjects-h #projects-h #contact-h #privacy-h.","html lang is kk; title and all visible text are Kazakh; lang-kk has aria-pressed=true; no English leftovers."
T-02,AC-02,i18n,"Click [data-testid=lang-ru]. Read document.documentElement.lang and document.title; scan every section heading and the form labels.","html lang is ru; title and all text are Russian; lang-ru aria-pressed=true."
T-03,AC-03,i18n,"Click [data-testid=lang-en]. Read document.documentElement.lang and document.title; scan every section.","html lang is en; title and all text are English; lang-en aria-pressed=true."
T-04,AC-04,navigation,"On desktop (1280 px) click the nav link to #education inside #nav. Check scroll position and content of #education.","Page scrolls to #education; it shows KBTU, SITE, year of study and the previous school; the link gets aria-current=true."
T-05,AC-05,links,"Open #subjects and #projects. Run in console: [...document.querySelectorAll('#projects a')].map(a=>a.href+' '+a.target+' '+a.rel). Count the items in #subjects and check each has a description. Click one link.","Every subject has a description; every project href starts with https://github.com/; external links have rel containing noopener; the repo page opens."
T-06,AC-06,forms,"In #contact-form submit it empty. Then enter an invalid email in #f-email and a 1-character #f-msg. Repeat in RU. Check #e-name #e-email #e-msg and #form-status.","An error shows in #e-name, #e-email and #e-msg next to each field in the current language; fields get aria-invalid=true; no mail app opens."
T-07,AC-07,forms,"Fill #f-name with a valid name, #f-email with test@example.com and #f-msg with a 20+ character message. Press Send. Check #form-status and #mail-link.","The mail client opens with prefilled mailto subject and body (or #mail-link is shown); #form-status shows a confirmation in the current language; no network request is sent (DevTools Network)."
T-08,AC-08,responsive,"Set the viewport to 375x812 in DevTools. Run: document.documentElement.scrollWidth<=innerWidth. Press [data-testid=menu]. Click each link in #nav. Press Escape.","scrollWidth <= 375, so no horizontal scroll; menu aria-expanded toggles and #nav gets .is-open; every link scrolls to its section; Escape closes the menu and focus returns to the button."
T-09,AC-09,persistence,"Click lang-ru, reload with plain index.html (no ?lang=). Then open index.html?lang=kk. Then with localStorage lang=ru open the URL with ?lang=xx.","After the first reload the site is in Russian (localStorage lang=ru); ?lang=kk overrides and switches to kk; an invalid code falls back to a valid language without errors."
T-10,AC-10,content,"For each of EN, RU and KK scroll to #privacy and read #privacy-h and its text.","A short statement appears in the chosen language. It says what data is shown and that the form stores nothing on the server."
T-11,,responsive,"Test widths 320, 768 and 1920 px. At each, check scrollWidth<=innerWidth and take a screenshot. Check that #nav shows inline at 1920 and as a menu at 320.","No horizontal scroll at any width from 320 to 1920; no overlapping or clipped text; the layout adapts."
T-12,,accessibility,"Press Tab from page load. Check the first focus stop is a skip link to #main and that focus outlines are visible. Run: [...document.images].filter(i=>!i.alt) . Check the landmarks header, nav, main, footer. Run Lighthouse Accessibility.","The skip link is visible on focus and moves focus to #main; every focusable element has a visible outline; no image lacks alt; landmarks exist; Lighthouse accessibility score >= 90 with no contrast failures."
T-13,,accessibility,"Click #theme-btn. Check aria-pressed and localStorage.theme, reload, then check contrast of text in dark and light themes with DevTools.","Theme toggles and persists after reload; aria-pressed is correct; contrast meets WCAG AA (4.5:1) in both themes."
T-14,,browser compatibility,"Open the local site in Chrome, Firefox and Safari or Edge. In each, run T-03, T-08 and T-07 quickly. Check the console.","Behaviour is identical in all browsers; no console errors; lang switching, menu and form validation work."
T-15,,error handling,"Open /nonexistent.html locally or deployed. Then in the console run localStorage.setItem=()=>{throw 1}, reload and click lang-ru.","A custom 404.html page is shown in the site language, with a link back home; with storage blocked, the language still switches with no uncaught exception."
T-16,,deployment/security,"Open http://<site>.infinityfreeapp.com. Run in the console: [...document.querySelectorAll('[src],[href]')].filter(e=>/^http:/.test(e.src||e.href)).length. Check the response headers in DevTools Network.","301 redirect to https://; padlock shows a valid certificate; 0 http: assets; no mixed-content warnings; headers present: Content-Security-Policy, X-Content-Type-Options, Strict-Transport-Security; no third-party scripts."
T-17,,deployment/performance,"On the deployed URL run Lighthouse (mobile, 4G throttling). Check the Network tab summary and the font requests.","First contentful paint under 2 s; transfer under 150 KB; no web fonts or frameworks; Lighthouse performance >= 90."
T-18,,deployment/privacy,"On the deployed site view the source of each page. Search for: phone, home address, grades, private photos. Run curl -I https://<site>/.htaccess and /.git/ and /docs/.","No phone number, address or grades are published; .htaccess and .git return 403 or 404; directory listing is off (Options -Indexes); no secrets in the files."

Tests that can only run after deployment:
- T-16: HTTPS redirect, certificate and response headers. InfinityFree may ignore or override .htaccess headers and add its own interstitial or script, so check this on the live site.
- T-17: real 4G performance and page weight. InfinityFree may inject analytics or ad scripts, which would break the "no third-party scripts" criterion.
- T-18: .htaccess and hidden-file access, and the real public content as served.
- T-15: the server's own 404 through ErrorDocument /404.html (locally a dev server may behave differently).
- T-14: the final cross-browser run on the live HTTPS URL. This includes the mailto form-action under the CSP and localStorage persistence on the real origin.
```

## Output used

T-01..T-15 were executed locally almost as written and recorded in docs/tests.csv. The deployment checks (HTTPS redirect, headers, hidden files) went to docs/06_deployment.md.

## Problems found

- Lighthouse is not installed here, so the accessibility test used manual checks plus a computed WCAG contrast table instead of a Lighthouse score.
- T-14 assumes Firefox and Safari; only Chromium-based browsers were available, which is written in the actual result.
- T-15 expects the custom 404 locally, but Python's dev server ignores .htaccess; that part is checked after deployment.
- "Open http://<site>.infinityfreeapp.com" – my subdomain may use another InfinityFree domain, so the URL is adapted.

## Changes made

Added my own automated test T-16 (tools/check_site.mjs). Adjusted the expected values of T-12/T-14 to what could really be measured.

## Verification sources

Executed each step in the built-in browser (results in docs/tests.csv), WCAG 2.1 contrast formula.
