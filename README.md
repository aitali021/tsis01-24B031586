# TSIS #01 personal website

## Student

Aitali Abdurazzakov — KBTU, School of Information Technology and Engineering (SITE), 3rd year.
Software Engineering, TSIS #01, group Tue, 16 - 19.

## Links

- Website (HTTPS): see `submission.json` → `site_url`
- Repository: https://github.com/aitali021/tsis01-24B031586
- Release tag: `v1.0`
- Vibe-coding platform: Claude (Claude Code in the Claude desktop app)

## Scope

A static, trilingual (Kazakh / Russian / English) personal website: introduction, education (KBTU, SITE, school),
completed subjects, hobbies and activities, projects, future plans, contact form and privacy statement.
Dark/light theme, responsive from 320 px to 1920 px. No login, no database, no cookies.
Full requirements: [docs/01_requirements.md](docs/01_requirements.md), [docs/requirements.csv](docs/requirements.csv).

## How to run

```bash
python3 -m http.server 8765 -d src      # then open http://localhost:8765/?lang=kk
node tools/check_site.mjs               # automated checks (Node 18+, no dependencies)
```

Deploy: upload the contents of `src/` (including the hidden `.htaccess`) to `htdocs/` on InfinityFree
with the File Manager or FTP. See [docs/06_deployment.md](docs/06_deployment.md).

## Repository map

```
src/                 website files exactly as uploaded to htdocs
  index.html         page structure, data-section / data-testid markers, data-i18n keys
  js/i18n.js         all texts in kk, ru, en
  js/app.js          language switch, theme, menu, contact form, animations
  css/style.css      design tokens and layout
  404.html, .htaccess, favicon.svg
tools/check_site.mjs automated checks
docs/                T1–T8 documents, requirements.csv, tests.csv, diagrams/, evidence/
ai/                  six AI exchanges (planning … review)
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
