# Agent instructions

## Scope

Static personal website of Aitali Abdurazzakov in `src/` (HTML, CSS, vanilla JS – no frameworks, no build step,
no external requests). Three languages: kk, ru, en. Hosted on InfinityFree over HTTPS. Documentation in `docs/`,
AI exchanges in `ai/`. Do not add features outside docs/01_requirements.md without updating requirements.csv.

## Commands

```bash
python3 -m http.server 8765 -d src     # local preview
node tools/check_site.mjs              # must print "All checks passed" before any commit to main
```

## Conventions

- Every visible text lives in `src/js/i18n.js` under the same key in `kk`, `ru` and `en`; HTML uses `data-i18n="key"`
  (or `data-i18n-attr="attribute:key"`). English text in HTML is only the no-JS fallback.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`,
  `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- `setLang()` must update `<html lang>`, `document.title` and `<meta name="description">`.
- CSS: use the custom properties in `:root` / `[data-theme="light"]`; no inline styles (CSP blocks them).
- No `http://` URLs, no third-party scripts or fonts, no secrets, no personal data beyond docs/02_content_privacy.md.
- Never invent facts about the student – only use content confirmed in docs/02_content_privacy.md.
- Commit messages: imperative, describe why; one logical change per commit.

## Acceptance criteria

AC-01..AC-10 in [docs/requirements.csv](docs/requirements.csv). In short: language switch on every page changes all text,
title and `<html lang>`; education/subjects/projects visible and accurate; form shows errors in the current language and
opens a prefilled mail; no horizontal scroll at 375 px; language remembered; privacy statement in every language.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
