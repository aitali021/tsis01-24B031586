---
id: 5
date: 2026-12-06
tool: Claude Code (Claude desktop app) – sub-agent launched from the main session
model: Claude Sonnet (sub-agent), orchestrated by Claude Opus 5.5
stage: review
---
## Prompt summary

Agentic code review of the first version against the requirements, security, accessibility, maintainability and possible invented facts. Context given: repository map, constraints, checker rules and the list of facts I actually stated.

## Exact prompt

```
You are reviewing a student's static personal website before release. Do NOT edit any files; only read and report.

Repository: <repository root>

Repository map:
- src/index.html – single page, eight <section data-section="intro|education|subjects|activities|projects|plans|contact|privacy">, texts marked with data-i18n="key", attributes with data-i18n-attr="attr:key"
- src/js/i18n.js – window.TEXTS = { kk, ru, en } dictionaries
- src/js/app.js – language switcher (setLang), mobile menu, contact form validation + mailto, IntersectionObserver reveal/active nav
- src/css/style.css – all styles
- src/404.html, src/.htaccess (HTTPS redirect, CSP and security headers), src/favicon.svg
- docs/requirements.csv – FR-01..FR-10, NFR-01..NFR-07, US/AC acceptance criteria

Constraints: hosted on InfinityFree free plan (static, Apache, HTTPS); no PHP mail; public repo, no secrets; checker requires data-testid="lang-kk|lang-ru|lang-en" on language buttons, data-testid="menu" on the mobile menu button, <html lang> must change to kk/ru/en, meta charset utf-8, viewport, meaningful <title>, alt on every image, no horizontal scroll at 375px, no http:// assets.

Review the code against: (1) the requirements in docs/requirements.csv, (2) security, (3) accessibility (WCAG 2.1 AA), (4) maintainability, (5) factual claims in the texts that may be invented (the student only stated: KBTU SITE 3rd year, S. Seifullin school graduated 2024, subjects C++, Python, ADS, Databases, Web development, OOP, hobbies football watching/playing, listening to and writing music, design in Figma, GitHub repos web-dev and my_labs_PP2, plan to work in his field).

Return a numbered list of at most 10 concrete findings, most important first. For each: file and line, the problem, why it matters, and a concrete suggested fix. Be specific and keep the whole answer under 700 words.
```

## Complete response

> Review of tsis01-24B031586 (read-only; line numbers refer to src/ files)
>
> 1. src/js/app.js:4 and :129 — CONTACT_EMAIL = "CONTACT_EMAIL_HERE" is a placeholder.
>    - The form opens mailto:CONTACT_EMAIL_HERE, so FR-08 and AC-07 fail in production, and the page shows a "mail app opened" confirmation anyway.
>    - Fix: set a real, deliberately public address (a dedicated mailbox, not the private one). Add a test that fails while the placeholder remains.
>    - Note that the address in JS is scrapable. The CSP allows it, but the page then needs a privacy line about it.
>
> 2. src/js/app.js:15 and :50-52 — language fallback and FR-10.
>    - An unknown lang silently becomes "kk", and an unsupported browser language also defaults to kk, while index.html is lang="en" with English text. First paint is English, then it flips (a flash of the wrong language).
>    - Fix: pick one default (kk) and make the static HTML match it, or keep EN as the default consistently. The fallback is also arguably wrong for e.g. German visitors.
>    - Positive: ?lang= and localStorage work (FR-10).
>    - Gap: setLang(...,false) at line 167 does not sync the URL or storage on first load. Harmless, but note it.
>
> 3. src/index.html:81-86 and src/js/i18n.js:32-41 (and the ru/en equivalents) — invented factual claims.
>    The student only gave course names. These are invented:
>    - course contents ("memory, pointers", "trees, graphs, hashing", "normalisation", "encapsulation... design patterns");
>    - "TypeScript" in the Web course (also i18n.js:39, 52 and the index.html:106 tags);
>    - "weekly labs" (:33);
>    - "Programming Principles 2" expansion of PP2 (i18n.js:53, index.html:110);
>    - "UML, tests" in proj.site;
>    - "2024 — now" as the KBTU start date (inferred; a Kazakh bachelor's in its 3rd year would normally start around 2023, so it may be wrong);
>    - "I play football with friends... teaches teamwork" (the student said watching and playing football, no friends or teamwork);
>    - "listen every day" and "write my own tracks" (daily is invented; "write music" is stated);
>    - "Achievements" (act.ach) is padding, not an achievement;
>    - the plans text adds "internships", "deepen web and databases" and "own projects";
>    - the intro says he likes "building things for the web".
>    The "SOFTWARE development" claim goes beyond "work in his field".
>    FR-04 asks for "accurate" descriptions, so this is a requirement breach.
>    Fix: shorten each description to what is known (e.g. "Course in C++ at KBTU"), or have the student confirm each line. Remove the Achievements card, the internships clause and the TypeScript and PP2 expansions. Verify the date range.
>
> 4. src/index.html:104-117 — project links.
>    - The GitHub username Aitali021 and the third repo tsis01-24B031586 are not in the student's statement (only web-dev and my_labs_PP2 were given). Confirm the username.
>    - Confirm the repos are public and contain no secrets or grades (FR-06, NFR-04). The tsis01 repo contains the ai/ and submission/ folders. Check that docs/ai transcripts leak nothing.
>    - The sr-only span inside the link and the ↗ pseudo-element (style.css:133) are read as "↗" by some screen readers. Add aria-hidden via CSS content alt text: `content: "↗ " / ""`.
>
> 5. src/index.html:126-131, 155 and the footer — contact section and privacy accuracy.
>    - The privacy text says "Only your language choice is saved", but ?lang= is also written to the URL (history.replaceState), which is fine. It omits that the mailto reveals the visitor's email to the owner's mail provider, and that the owner's email is public. Add both.
>    - Missing professional links (FR-08 says "professional links"): only GitHub is offered. Add LinkedIn only if the student has one.
>    - The real name appears everywhere (title, footer). Fine for a personal site, but confirm consent (NFR-04).
>
> 6. src/js/app.js:19-26 and src/index.html:15-160 — i18n and a11y of the swap.
>    - setLang resets textContent on everything, including inside links that also contain the sr-only span (the span is itself translated, so it works, but the pattern is fragile).
>    - The "brand" link's aria-label is replaced by the name, which matches the visible text, so it is redundant but OK.
>    - 404.html has no language switcher or JS: hard-coded trilingual copy, and the header lang="kk" mislabels the ru/en paragraphs. This is mostly handled with lang attributes, but the page title mixes languages. Acceptable; low priority.
>    - The 404 page uses absolute paths (/css/style.css), which breaks if the site is served from a subfolder, and the `.notfound` rules are not in style.css (not verified). The reveal-opacity CSS (style.css:162) hides `[data-section]` content until JS runs. The 404 has data-section but no JS, so the 404 content stays at opacity 0.
>    - Fix: remove data-section from 404.html, or make .reveal apply only under a `.js` class on <html>. Do the same for index.html, since without JS all sections are invisible.
>
> 7. src/js/app.js:60-67 — mobile menu accessibility.
>    - Escape closes the menu but focus is not returned to the button.
>    - There is no focus trap, which is acceptable for a disclosure pattern.
>    - aria-label="Menu" is set in the HTML and then updated by i18n. Good.
>    - Fix: on Escape, call btn.focus(). Also close the menu on resize above 900px (the nav is hidden via display:none only in the mobile media query, so state could go stale).
>
> 8. src/js/app.js:93-104 and src/index.html:136,141,146 — form a11y.
>    - Error paragraphs have aria-live="polite" and are referenced by aria-describedby. That is good.
>    - But the status line (role="status") and the per-field live regions announce together. On invalid submit, focus jumps to the first field and the status "form.fail" is also read, so users hear duplicates. Consider dropping aria-live from the field errors, since focus plus describedby already announces.
>    - The email regex is lenient (accepts a@b.cc). Also no type="email" validation message (novalidate is on). Fine.
>    - After a successful submit, form.reset() immediately clears the data. If the mail client does not open (common on desktop without a handler), the user loses their message. Fix: keep the values, and add a visible fallback "copy e-mail" or the plain address.
>
> 9. src/.htaccess:16 — CSP and headers.
>    - Good baseline. style-src 'self' blocks inline styles. This is OK if there are none, and none were found in the HTML.
>    - form-action 'self' mailto: is fine.
>    - Missing: HSTS (add "Strict-Transport-Security: max-age=31536000" once HTTPS is confirmed), `Cross-Origin-Opener-Policy`, and cache headers.
>    - The HTTPS redirect uses `%{HTTP_HOST}` unvalidated. Prefer a fixed hostname. The 301 redirect itself is correct.
>    - InfinityFree injects an analytics/ad script on some free-plan pages, so the "no third-party scripts" claim (NFR-05, privacy text) and the CSP (script-src 'self') may be broken or violated in production. Test on the live host and adjust the privacy text.
>    - ErrorDocument 404 /404.html is fine.
>
> 10. src/css and repo hygiene (NFR-06/07/03).
>    - Contrast: --muted (#55585d on #f6f5f1) is about 6.9:1 (OK). The dark --muted is fine. The accent #1d6b57 on white is about 6.2:1 (OK). Not measured exactly, so verify with a tool.
>    - .lang buttons have min-height 36px (style.css:80), below the 44px target-size recommendation (only WCAG 2.2 AA at 24px, so acceptable for 2.1, but touch-unfriendly).
>    - NFR-07 says all texts live in the translation file, but the index.html still carries English defaults for every key (duplicate sources of truth) plus the hard-coded "C++", "Python" and tag strings (`TypeScript · HTML · CSS`).
>    - Fix: keep fallback text in the HTML only for no-JS users, and add a test to check that the HTML defaults equal TEXTS.en.
>    - The page weight and no-web-fonts requirements look met.
>    - Repo top level has AGENTS.md, ai/ and submission/. Check these contain no secrets or private transcripts before the public push.
>
> Not verified: the live host and page weight, and the exact contrast ratios.

## Output used

Every finding was checked against the code; the decisions are in docs/05_ai_review.md (R-01..R-09).

## Problems found

Some findings were wrong or based on missing context (KBTU start year, TypeScript, PP2 and the GitHub username are verifiable facts). See the rejected rows in 05_ai_review.md.

## Changes made

Commit `c42074b` (review fixes) and later contrast calculation.

## Verification sources

GitHub API (repository languages), my student ID prefix 24B (admitted 2024), browser tests T-06/T-08/T-12, computed contrast ratios.
