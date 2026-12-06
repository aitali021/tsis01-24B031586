# Requirements baseline

Project: personal website of Aitali Abdurazzakov (KBTU, SITE, 3rd year).
The full machine-readable list is in [requirements.csv](requirements.csv).

## Target audience

- Teacher and classmates of the Software Engineering course (primary, grading).
- Future employers, internship recruiters and team-mates looking at the student's profile.
- Kazakh-, Russian- and English-speaking visitors on desktop and mobile.

## User goals

| Visitor | Goal |
| --- | --- |
| Teacher | Check education, subjects, projects and that the site meets the TSIS rules |
| Recruiter | Understand skills and projects in under a minute and find a way to make contact |
| Any visitor | Read the site in their own language on any device |

## Scope

In scope: one static, trilingual (kk / ru / en) page with eight sections – intro, education,
subjects, activities, projects, plans, contact, privacy – a client-side contact form,
a language switcher, responsive layout and deployment on InfinityFree over HTTPS.

## Constraints

- Free hosting only: InfinityFree free subdomain, no paid domain or subscription.
- Static files only (HTML, CSS, JS). InfinityFree free plan blocks PHP `mail()`, so the form cannot send mail from the server.
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Public repository: no secrets and no private data in any commit.
- Automated checker markers: `data-testid="lang-kk|lang-ru|lang-en|menu"`, `data-section="…"`.

## Functional requirements

| ID | Requirement | Priority | Iteration |
| --- | --- | --- | --- |
| FR-01 | Switch kk / ru / en on every main page; `<html lang>` follows | high | 1 |
| FR-02 | Home: name, role, short introduction | high | 1 |
| FR-03 | Education: KBTU, SITE, year of study, previous school | high | 1 |
| FR-04 | Completed subjects with accurate descriptions | high | 1 |
| FR-05 | Hobbies, achievements, extracurricular activities | medium | 1 |
| FR-06 | Projects linking to safe public GitHub repositories | medium | 1 |
| FR-07 | Future study and career plans | medium | 1 |
| FR-08 | Contact links and a validated contact form (3 languages) | high | 2 |
| FR-09 | Short privacy statement | high | 1 |
| FR-10 | Remember language; `?lang=` URL parameter | medium | 2 |

## Non-functional requirements

| ID | Quality | Requirement | Iteration |
| --- | --- | --- | --- |
| NFR-01 | Responsiveness | 320–1920 px; no horizontal scroll at 375 px | 1 |
| NFR-02 | Usability | Every section one click away on desktop and mobile | 1 |
| NFR-03 | Accessibility | Landmarks, skip link, focus outline, alt text, AA contrast | 2 |
| NFR-04 | Privacy | No phone, address, grades, documents or private photos | 1 |
| NFR-05 | Security | HTTPS only, no http assets, no secrets, no third-party scripts | 2 |
| NFR-06 | Performance | No frameworks / web fonts; page < 150 KB; first paint < 2 s | 2 |
| NFR-07 | Maintainability | All texts in one translation file; CSS custom properties | 1 |

## User stories and acceptance criteria

| Story | Acceptance criterion (Given / When / Then) |
| --- | --- |
| US-01 Kazakh visitor reads the site in Kazakh | AC-01 Given any page, When I press KZ, Then all text and the title are Kazakh and `<html lang="kk">` |
| US-02 Russian visitor reads the site in Russian | AC-02 Given any page, When I press RU, Then all text and the title are Russian and `<html lang="ru">` |
| US-03 English visitor reads the site in English | AC-03 Given any page, When I press EN, Then all text and the title are English and `<html lang="en">` |
| US-04 Teacher finds university, major, school | AC-04 Given the home page, When I click Education, Then I see KBTU, SITE, year and previous school |
| US-05 Recruiter sees subjects and projects | AC-05 Given the home page, When I open Subjects and Projects, Then every subject has a description and every project link opens GitHub over HTTPS |
| US-06 Visitor sends a message safely | AC-06 Given the form, When a field is empty/invalid and I submit, Then an error in the current language is shown and nothing is sent |
| | AC-07 Given the form, When all fields are valid and I press Send, Then my mail app opens prefilled and a confirmation is shown |
| US-07 Mobile visitor uses the site | AC-08 Given a 375 px screen, When I open the site and the menu, Then no horizontal scroll and all links work |
| US-08 Returning visitor keeps language | AC-09 Given I chose RU earlier, When I reload, Then the site opens in Russian |
| US-09 Visitor understands data handling | AC-10 Given any language, When I open Privacy, Then a privacy statement in that language is shown |

## Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Poor machine translation into Kazakh | Requirement counts as incomplete | Student reviews every Kazakh and Russian string himself |
| Oversharing personal data | Privacy harm | Public / private / omitted classification in 02_content_privacy.md |
| AI invents achievements or claims | False claims | Only facts given by the student; agentic review checks for fabricated text |
| InfinityFree downtime or slow SSL activation | Site not reachable at grading | Deploy early; source backed up in GitHub; static files redeploy in minutes |
| Very short time before deadline | Incomplete work | Small static scope, two short iterations, prioritised backlog |

## Exclusions

- No login / authentication (has_auth = false), so no private area and no private photos.
- No server-side form processing, database, CMS, blog or analytics.
- No custom paid domain.

## Backlog and iterations

| # | Item | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| 1 | Page skeleton with eight `data-section` blocks | high | 1 | done |
| 2 | Translation file kk / ru / en and language buttons | high | 1 | done |
| 3 | Real content: education, subjects, hobbies, projects, plans | high | 1 | done |
| 4 | Responsive layout + mobile menu | high | 1 | done |
| 5 | Privacy statement | high | 1 | done |
| 6 | Contact form with trilingual validation | high | 2 | done |
| 7 | Remember language (localStorage) and `?lang=` | medium | 2 | done |
| 8 | Accessibility pass: skip link, focus, contrast, reduced motion | high | 2 | done |
| 9 | Security headers in `.htaccess`, custom 404 page | medium | 2 | done |
| 10 | Subtle reveal animations | low | 2 | done |
| 11 | Profile photo | low | later | not done (student decided not to publish a photo for now) |
| 12 | Football history with two club photos and Apple Music year in Hobbies (student request after launch) | low | after launch | done; photos are unlicensed press photos kept by the student's decision (see LICENSES.md), music as text |
| 13 | Screenshot of own Figma files in Hobbies → Design (student request after launch) | low | after launch | done; cropped to files without people, 16 KB WebP |

| 14 | FL Studio screenshot and large-image layout for Hobbies, inspired by nickclement.com (student request after launch) | low | after launch | done; photos from the internet not added (licences, time) |
Iteration 1 = items 1–5 (first AI-generated version, reviewed at the prototype checkpoint).
Iteration 2 = items 6–10 (after testing and agentic review).
