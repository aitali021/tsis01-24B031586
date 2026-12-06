# Testing, security and quality

All executed tests with actual results are in [tests.csv](tests.csv) (T-01..T-18 local, T-19..T-27 and T-32 on the deployed site, T-28..T-31 local checks of the changes after launch, summarised in 06_deployment.md).
The test plan was drafted with an AI agent ([exchange-03](../ai/exchange-03.md)) and executed by me in the browser.

## Requirements traceability

| AC | Requirement / story | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 / US-01 Kazakh | T-01 | PASS |
| AC-02 | FR-01 / US-02 Russian | T-02 | PASS |
| AC-03 | FR-01 / US-03 English | T-03 | PASS |
| AC-04 | FR-03 / US-04 Education | T-04 | PASS |
| AC-05 | FR-04, FR-06 / US-05 Subjects, projects | T-05 | PASS |
| AC-06 | FR-08 / US-06 Form errors | T-06 | PASS |
| AC-07 | FR-08 / US-06 Form send | T-07 (FAIL), retest T-17 | PASS after fix D-01 |
| AC-08 | NFR-01, NFR-02 / US-07 Mobile | T-08, T-11 | PASS |
| AC-09 | FR-10 / US-08 Remember language | T-09 | PASS |
| AC-10 | FR-09 / US-09 Privacy | T-10 | PASS |
| – | NFR-03 Accessibility | T-12, T-13 | PASS |
| – | Browser compatibility | T-14 | PASS (Chromium only) |
| – | Error handling | T-15 | PASS |
| – | NFR-05/06/07 automated checks | T-16 (FAIL), retest T-18 | PASS after fix D-01 |

## Automated checks

`node tools/check_site.mjs` (no dependencies) checks: `meta charset`, viewport, meaningful title, `data-testid` buttons, all eight `data-section` blocks, `alt` on every image, no `http://` assets, all local files exist, every translation key exists in kk/ru/en and none is left untranslated, every `data-i18n` key is defined, no placeholder text, no secrets, page weight. Output: [evidence/check_site-output.txt](evidence/check_site-output.txt).

Browser checks run in the built-in Chromium browser with JavaScript (language switching, `<html lang>`, `scrollWidth` at 320/375/768/1280/1920 px, menu, form, localStorage blocked) and headless Google Chrome screenshots (docs/evidence/local-*.png).

WCAG 2.1 contrast (computed with the relative-luminance formula):

| Pair | Dark theme | Light theme |
| --- | --- | --- |
| Body text / background | 17.66 : 1 | 17.14 : 1 |
| Muted text / background | 7.01 : 1 | 5.82 : 1 |
| Chip text / chip | 5.84 : 1 | 5.33 : 1 |
| Error text / background | 8.64 : 1 | 5.97 : 1 |

## Manual user testing

Not done: no other person tested the site before submission (see 06_deployment.md). This is a known gap.

## Defects and corrections

| ID | Found by | Defect | Correction | Commit |
| --- | --- | --- | --- | --- |
| D-01 | T-07, T-16 | Contact e-mail was a placeholder | Replaced with the real public address | T-17, T-18 PASS |
| D-02 | Agentic review R-01 | All sections invisible without JavaScript | Hide only under `.js` class | c42074b |
| D-03 | Evidence screenshots / exchange-04 | Sections captured at low opacity in headless screenshots | Animation uses transform only, never opacity 0 | (testing commit) |
| D-04 | Agentic review R-04 | Escape closed menu but focus was lost | `btn.focus()` on Escape | c42074b |
| D-05 | Agentic review R-03 | Form cleared the message even if no mail app opened | Keep values, show plain address | c42074b |
| D-06 | Self-review before first commit | AI-invented claims in texts | Removed | 04dacad |
| D-07 | Browser check after redesign | Brand name wrapped, crowded nav at 1280 px | `nowrap`, menu below 1140 px | eb6f641 |
| D-08 | tools/check_site.mjs first run | Script failed on paths with spaces (`%20`) | `fileURLToPath` | c42074b |
| D-09 | Deployed-site check (T-20) | Privacy text said "no cookies" and "only language is saved", but InfinityFree sets an anti-bot cookie and the theme is saved too | Privacy text corrected in kk/ru/en; retest T-27 PASS | ac0d6db |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** `.htaccess` redirects HTTP → HTTPS (301) using the InfinityFree `X-Forwarded-Proto` pattern, plus HSTS. No `http://` asset (automated check). On the live site an `http://` address ended on `https://` and the CSP header was confirmed (T-21, T-22); the 301 itself was not observed because the browser upgraded the request first.
- **Security headers:** CSP `default-src 'self'` (no inline scripts or styles, no third-party code), `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`; `Options -Indexes`.
- **Input validation:** client-side only – name ≥ 2, e-mail regex, message ≥ 10 characters, `maxlength` on every field; values are only URL-encoded into a `mailto:` link, never inserted into the page as HTML (`textContent` only), so no XSS path. No server receives the data.
- **Secrets:** none exist (no API, no database). Check script scans for passwords/tokens. Hosting and GitHub passwords are never in the repository or submission files.
- **Authentication:** not implemented (`has_auth: false`), so no private area and no private files.
- **Failure handling:** blocked localStorage is caught (T-15); unknown `?lang=` falls back to English (T-09); custom 404 page; content readable without JavaScript.
- **Backup:** full source in the public GitHub repository (and tag `v1.0`); the site can be redeployed from `src/` in minutes.
