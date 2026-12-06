# AI workflow and agentic review

## Context given to the agent

Context engineering, not a vague prompt (full prompt in [../ai/exchange-05.md](../ai/exchange-05.md)):
- repository map (every file in `src/` and what it does);
- requirements file `docs/requirements.csv` (FR, NFR, US, AC);
- constraints: InfinityFree free plan, static only, public repository, HTTPS;
- the automated checker rules (`data-testid`, `data-section`, `<html lang>`, 375 px);
- the exact list of facts I gave, so the agent could detect invented claims;
- review dimensions: requirements, security, WCAG 2.1 AA, maintainability, factual accuracy.

Tool: Claude Code sub-agent (Claude Sonnet), started from the main Claude Opus 5.5 session. Read-only. I verified every important finding myself before deciding.

## AI workflow summary

| # | Stage | Exchange |
| --- | --- | --- |
| 1 | Planning | [exchange-01](../ai/exchange-01.md) – read assignment, plan, questions |
| 2 | Implementation | [exchange-02](../ai/exchange-02.md) – first version from my answers |
| 3 | Testing | [exchange-03](../ai/exchange-03.md) – test plan for AC-01..AC-10 |
| 4 | Debugging | [exchange-04](../ai/exchange-04.md) – faded content in screenshots |
| 5 | Review | [exchange-05](../ai/exchange-05.md) – agentic code review |
| 6 | Refactoring | [exchange-06](../ai/exchange-06.md) – redesign to dark layout |

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Sections stay invisible without JS and on the 404 page; only hide content under a `.js` class | accepted | Verified: `.reveal{opacity:0}` applied without JS. Content must always be readable | c42074b, src/css/style.css, src/404.html; later reinforced by exchange-04 (slide-only animation) |
| R-02 | Remove invented claims ("weekly labs", "with friends… teamwork", "every day", internships, padded achievement) | accepted | I never said these things; FR-04 requires accurate descriptions | c42074b, src/js/i18n.js, src/index.html |
| R-03 | Do not `form.reset()` after submit; show the plain address as fallback | accepted | Desktop users without a mail app would lose the message | c42074b, src/js/app.js, #mail-link; T-07 |
| R-04 | Escape should return focus to the menu button; close menu when resizing to desktop | accepted | Verified focus was lost (keyboard users) | c42074b, src/js/app.js; T-08 (focus returns) |
| R-05 | Privacy text must say that e-mail addresses become visible when writing; add HSTS header | accepted | True; transparency for visitors | c42074b, src/js/i18n.js privacy.text, src/.htaccess |
| R-06 | Default language: static HTML is English but fallback was Kazakh → flash of wrong language | corrected | The agent offered "make HTML Kazakh or default to EN". I chose EN as the single default because the static HTML (no-JS fallback) is English and the checker can switch explicitly; Kazakh stays first in the switcher | c42074b, src/js/app.js initialLang(); T-09 (?lang=xx → en) |
| R-07 | Language buttons only 36 px high, below the 44 px touch target | corrected | Raised to 44 px in c42074b, but after the redesign a 44 px pill no longer fitted beside the theme and menu buttons at 320–375 px. Final: 40 × 36 px buttons with padding inside a 42 px pill – above the WCAG 2.2 minimum of 24 px (2.1 AA has no target-size rule) and no horizontal scroll | src/css/style.css `.lang button`; T-08, T-11 |
| R-08 | "KBTU 2024 — now" is probably wrong (3rd-year students usually started in 2023); remove "TypeScript" and "Programming Principles 2" as unverified | rejected | My student ID 24B… means admitted in 2024 and I graduated school in 2024; GitHub API shows `web-dev` is TypeScript; PP2 is the official KBTU course name of my lab repository | GitHub API output (exchange-02), student ID prefix, src/js/i18n.js unchanged |
| R-09 | Use a fixed hostname instead of `%{HTTP_HOST}` in the HTTPS redirect | rejected | The InfinityFree subdomain is not final when writing; `%{HTTP_HOST}` with the `X-Forwarded-Proto` condition is the pattern InfinityFree documents, and Apache only serves my configured host | src/.htaccess; deployed-site check in 06_deployment.md |

Not acted on: Cross-Origin-Opener-Policy (no pop-ups or cross-origin windows on this site); duplicate English text in HTML kept on purpose as no-JS fallback (the automated check verifies every `data-i18n` key exists).
