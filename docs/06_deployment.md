# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | URL |
| --- | --- | --- |
| InfinityFree (free plan, free subdomain) | Website hosting | SITE_URL |
| GitHub | Public source repository and release tag | https://github.com/Aitali021/tsis01-24B031586 |

No host, domain or subscription was bought.

## Public URL

SITE_URL

## Release tag

`v1.0` – the final commit SHA is given in the submission form (`git rev-parse v1.0`).

## Launch date

2026-12-06

## Screenshots

DEPLOY_SHOTS

## Checks on hosted site

DEPLOY_CHECKS

## Manual test with another person

MANUAL_TEST

## Hosting limitations

- InfinityFree free plan: no server-side e-mail (PHP `mail()` disabled), so the form uses `mailto:`.
- Free SSL and the subdomain can take some minutes to activate; the site can be slow or briefly unavailable.
- The free plan may show its own pages or add scripts in some situations; `.htaccess` headers are applied only if the server allows `mod_headers`.
- Upload must include the hidden `.htaccess` file.
