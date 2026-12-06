# Design

## Sitemap and wireframes

- Sitemap: [diagrams/sitemap.mmd](diagrams/sitemap.mmd) – one page (`index.html`) with eight anchored sections plus `404.html`.
- Wireframes (desktop and mobile): [diagrams/wireframes.md](diagrams/wireframes.md).

## UML diagrams

| Diagram | File | Format |
| --- | --- | --- |
| Use-case diagram | [diagrams/use-case.puml](diagrams/use-case.puml) | PlantUML |
| Sequence diagram: language switching | [diagrams/sequence-language.mmd](diagrams/sequence-language.mmd) | Mermaid |
| Component diagram | [diagrams/component.puml](diagrams/component.puml) | PlantUML |
| Sitemap | [diagrams/sitemap.mmd](diagrams/sitemap.mmd) | Mermaid |

## Architecture and page structure

Static client-side site, no build step, no dependencies:

```
src/
  index.html      semantic structure; every text node has data-i18n="key"
  404.html        friendly not-found page in three languages
  .htaccess       HTTPS redirect, security headers, custom 404, caching
  css/style.css   design tokens (CSS custom properties), layout, components
  js/i18n.js      TEXTS = { kk: {...}, ru: {...}, en: {...} }  (all content)
  js/app.js       language switcher, mobile menu, contact form, reveal animation
  favicon.svg
```

`index.html` contains a sticky top `<header>` (logo mark, `<nav>`, language switch, theme toggle,
mobile menu button) and `<main>` with eight `<section data-section="…">` blocks laid out as rows:
a small label column on the left and the content on the right: intro, education, subjects,
activities, projects, plans, contact, privacy; then a `<footer>`.

## Navigation

- One navigation list with anchor links to the eight sections; active section highlighted while scrolling.
- Desktop (> 1140 px): links in the sticky top bar. Smaller screens: a menu button
  (`data-testid="menu"`, `aria-expanded`) that opens the list; choosing a link closes it.
- Language buttons stay visible in the top bar on mobile, so switching never needs the menu.
- Skip link "Skip to content" as the first focusable element.

## Language switching

1. Each translatable element carries `data-i18n="key"` (or `data-i18n-attr` for placeholders, alt text, aria-labels).
2. Buttons `data-testid="lang-kk|lang-ru|lang-en"` call `setLang(code)`.
3. `setLang` replaces texts from `TEXTS[code]`, updates `document.title`, `<meta name="description">`,
   sets `<html lang>` to `kk`, `ru` or `en`, marks the active button with `aria-pressed="true"`,
   updates `?lang=` in the URL with `history.replaceState` and saves the choice.
4. Start-up order: `?lang=` parameter → saved choice → browser language → Kazakh.
5. The HTML ships with English text as a no-JavaScript fallback.

See the sequence diagram [diagrams/sequence-language.mmd](diagrams/sequence-language.mmd).

## Storage

- Only `localStorage["lang"]` (two letters) and `localStorage["theme"]` (`dark` / `light`). No cookies, no analytics, no database in my code. InfinityFree adds its own anti-bot cookie on the first visit (found after deployment, D-09); the privacy statement says so.
- The contact form does not store anything: after validation it builds a `mailto:` link and the visitor's
  own mail program sends the message.
- Source of truth: the GitHub repository (backup); deployment copy: InfinityFree `htdocs`.

## Design decisions and trade-offs

| # | Decision | Alternatives | Trade-off |
| --- | --- | --- | --- |
| D-1 | One page + client-side JS dictionary for three languages | Three separate HTML files per language; PHP includes | + one structure, no duplicated markup, instant switch, easy consistency check. − Without JavaScript only English is visible; search engines index mainly one language. Acceptable for a personal portfolio. |
| D-2 | Contact form uses `mailto:` after client validation | PHP `mail()` (blocked on InfinityFree free plan); third-party form service (Formspree) | + no server code, no secrets, no third-party data processor. − Requires a mail app on the visitor's device; the e-mail address becomes visible when the mail app opens. |
| D-3 | No CSS framework and no web fonts, plain CSS with custom properties | Tailwind / Bootstrap from CDN | + tiny page, no external requests, no licence or CDN risk, fully original look. − More hand-written CSS to maintain. |
| D-5 | Dark theme by default with a light-theme toggle; visual style inspired by the minimal dark portfolio nickclement.com (layout idea only, no code, text or images copied) | Light-only editorial layout with sidebar (iteration 1) | + modern, calm look that the student asked for; project panels give visual weight without photos. − Two colour sets must both meet contrast; extra JS for the toggle. |
| D-4 | No profile photo, CSS monogram instead | Personal photo | + privacy, no image weight. − Less personal. Can be added later. |

## Reused components

No third-party code, frameworks, fonts or images are reused. The visual direction (dark background, label/content rows, large rounded project panels) was inspired by https://nickclement.com, chosen by the student; nothing was copied from it. Icons are simple inline SVGs
drawn for this site. The course template (folder structure) was provided by the teacher.
See [../LICENSES.md](../LICENSES.md).
