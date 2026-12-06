# Low-fidelity wireframes

## Desktop (≥ 900 px)

```
+-------------------------------------------------------------------------+
| [skip to content]                                                       |
| +----------------------+  +-------------------------------------------+ |
| |  (AA) monogram       |  |  INTRO                                    | |
| |  Aitali Abdurazzakov |  |  Hello, I'm Aitali. Short introduction.   | |
| |  KBTU · SITE student |  |  [See projects ->]  [Contact]             | |
| |                      |  |-------------------------------------------| |
| |  Intro               |  |  EDUCATION   timeline: 2024 school        | |
| |  Education           |  |              2024–now KBTU, SITE, year 3  | |
| |  Subjects            |  |-------------------------------------------| |
| |  Activities          |  |  SUBJECTS    [card][card][card]           | |
| |  Projects            |  |              [card][card][card]           | |
| |  Plans               |  |-------------------------------------------| |
| |  Contact             |  |  ACTIVITIES  list with small icons        | |
| |  Privacy             |  |  PROJECTS    [repo card ->] [repo card ->]| |
| |                      |  |  PLANS       paragraph                    | |
| |  [KZ] [RU] [EN]      |  |  CONTACT     links | form (name,email,msg)| |
| |  (sticky sidebar)    |  |  PRIVACY     short statement              | |
| +----------------------+  +-------------------------------------------+ |
| footer: © 2026 · built with AI assistance · source on GitHub            |
+-------------------------------------------------------------------------+
```

## Mobile (375 px)

```
+-----------------------------+
| (AA) Aitali   [KZ][RU][EN] ≡|  <- sticky header, ≡ = data-testid="menu"
+-----------------------------+
| ≡ opened: full-width list   |
|   Intro / Education / ...   |
+-----------------------------+
| INTRO                       |
| text, buttons stacked       |
|-----------------------------|
| EDUCATION timeline          |
|-----------------------------|
| SUBJECTS cards (1 column)   |
|-----------------------------|
| ... activities, projects,   |
| plans                       |
|-----------------------------|
| CONTACT form (full width)   |
|-----------------------------|
| PRIVACY                     |
| footer                      |
+-----------------------------+
```

## Iteration 2 redesign (dark, top navigation)

```
Desktop
+---------------------------------------------------------------------+
| A* Aitali Abdurazzakov   Education Subjects ... Privacy [KZ|RU|EN] ◐ |
+---------------------------------------------------------------------+
|  Aitali Abdurazzakov  | Learning to build software that makes sense |
|  (label column)       | lead text, short intro, [skill chips]       |
|-----------------------+---------------------------------------------|
|  Education            | 2024 — now   KBTU, SITE, 3rd year           |
|  Subjects             | [grid of 6 subject cells]                   |
|  Hobbies              | Football | Music | Design | Achievements     |
|  Projects             | [ big rounded visual panel ]  ↗ web-dev     |
|  Plans / Contact /    | text, form, privacy statement               |
|  Privacy              |                                             |
+---------------------------------------------------------------------+

Mobile 375 px
+-------------------------------+
| A*        [KZ|RU|EN]  ◐   ☰   |
+-------------------------------+
| label                         |
| big heading, text, chips      |
| label                         |
| content (one column)          |
+-------------------------------+
```
