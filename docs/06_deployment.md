# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | URL |
| --- | --- | --- |
| InfinityFree (free plan, free subdomain) | Website hosting | https://aitali24b031586.free.nf |
| GitHub | Public source repository and release tag | https://github.com/aitali021/tsis01-24B031586 |

No host, domain or subscription was bought.

## Public URL

https://aitali24b031586.free.nf

## Release tag

`v1.0` – the final commit SHA is given in the submission form (`git rev-parse v1.0`).

## Launch date

2026-12-06

## Screenshots

Taken from the live site with headless Google Chrome via the DevTools Protocol
([tools/shoot_live.mjs](../tools/shoot_live.mjs)); mobile = device emulation 375×812.

| Language | Desktop 1440 px | Mobile 375 px |
| --- | --- | --- |
| kk | ![](evidence/deployed-desktop-kk.png) | ![](evidence/deployed-mobile-kk.png) |
| ru | ![](evidence/deployed-desktop-ru.png) | ![](evidence/deployed-mobile-ru.png) |
| en | ![](evidence/deployed-desktop-en.png) | ![](evidence/deployed-mobile-en.png) |

## Checks on hosted site

Tests T-19..T-27 and T-32 (final upload) in [tests.csv](tests.csv), all on 2026-12-06 in the built-in Chromium browser:

- HTTPS with a valid certificate; every request is `https://`; no mixed content.
- Language switch kk/ru/en changes all text, `<title>`, `<html lang>` and `?lang=` (T-19).
- `http://` address ends on `https://` (T-21). The browser upgraded it itself, so the server-side 301 was not seen directly.
- The Content-Security-Policy from `.htaccess` is really sent: an injected `<style>` was blocked (T-22).
- 375 px: no horizontal scroll, menu works (T-23); form errors appear in the chosen language (T-24).
- Custom 404 page; `/.htaccess` is not readable (T-25). Theme switch works (T-26).
- Finding: InfinityFree adds its own anti-bot page (`aes.js`) on the first visit and appends `&i=1` to the URL.
  It sets a cookie and reloads; it is not part of my code. Command-line tools such as `curl` only receive that page.

## Manual test with another person

**Not done.** By the time of submission no other person had tested the deployed site, so there are no
findings to report. All tests above were run by me (with the AI tool). Testing with a classmate is listed
as the first next step in [07_reflection.md](07_reflection.md).

## Hosting limitations

- InfinityFree free plan: no server-side e-mail (PHP `mail()` disabled), so the form uses `mailto:`.
- Free SSL and the subdomain can take some minutes to activate; the site can be slow or briefly unavailable.
- The free plan adds its own anti-bot challenge script (`aes.js`) and sets a cookie on the first visit (see Checks). `mod_headers` is available: the CSP header was confirmed on the live site.
- Upload must include the hidden `.htaccess` file.
