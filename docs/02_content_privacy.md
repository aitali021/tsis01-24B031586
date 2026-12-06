# Content, privacy and ethics

## Content inventory (kk, ru, en)

All texts are stored once per language in `src/js/i18n.js`; every key exists in all three languages
(checked automatically, see 04_testing.md).

| Section | Content | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| intro | Name, role, short introduction | ✓ | ✓ | ✓ | Written by the student |
| education | KBTU, SITE, 3rd year; S. Seifullin school, graduated 2024 | ✓ | ✓ | ✓ | Student |
| subjects | C++, Python, Algorithms and Data Structures, Databases, Web Development, OOP | ✓ | ✓ | ✓ | Student (descriptions based on the course content) |
| activities | Football (playing and watching), music (listening and writing), design in Figma | ✓ | ✓ | ✓ | Student |
| projects | GitHub repos `web-dev` and `my_labs_PP2` | ✓ | ✓ | ✓ | Student's public GitHub (Aitali021) |
| plans | Work in the field of IT / software engineering | ✓ | ✓ | ✓ | Student |
| contact | GitHub link, contact form (opens visitor's mail app) | ✓ | ✓ | ✓ | Student |
| privacy | Privacy statement | ✓ | ✓ | ✓ | Student |
| metadata | `<title>`, `<meta name="description">` | ✓ | ✓ | ✓ | Student |

Media and external items:

| Item | Source | Owner | Licence |
| --- | --- | --- | --- |
| Monogram "AA" logo | Plain CSS text, made for this site | Student | Own work |
| Icons (GitHub, mail, arrow) | Inline SVG paths drawn for this site | Student | Own work |
| FL Studio screenshot (`img/fl-studio.webp`) | Screenshot of the student's own beat project; the macOS menu bar (battery, date) was cut off | Student | Own work |
| Figma screenshot (`img/figma-works.webp`) | Cropped screenshot of the student's own Figma files; files with photos of people and the account sidebar were cut out | Student | Own work |
| Football photos (`img/barca.webp`, `img/city.webp`) | Press photos of the Champions League trophy ceremonies (FC Barcelona 2015, Manchester City 2023), sent by the student. Copyright belongs to the photographers/agencies; no licence was obtained. The AI pointed this out; the student decided to keep them. They show professional players at a public event, not private people. Will be removed on request. The Apple Music screenshot (album covers) is not published, only its text | Unknown photographers / agencies | Not licensed – used by the student's decision |
| Certificates | None published | – | – |
| Fonts | System font stack, nothing downloaded | – | – |

## Public / private / omitted

| Personal detail | Classification | Reason |
| --- | --- | --- |
| Full name | Public | Needed to identify the portfolio |
| University, school (SITE), year of study | Public | Required content |
| Previous school name and graduation year | Public | Required content; no class or address |
| Completed subjects | Public | Required content, no grades |
| Hobbies | Public | Chosen by the student |
| Football history: FC Barcelona fan until 2020, then Manchester City; now no strong club, watches top matches | Public | Chosen by the student (added after launch) |
| Makes beats in FL Studio | Public | Chosen by the student (added after launch) |
| Apple Music 2026 summary: minutes, top artists, songs, albums | Public | Chosen by the student; shown as text, not as the screenshot |
| GitHub username | Public | Professional link |
| E-mail address | Public only through the contact form / mailto | Needed for contact; no phone given |
| Student ID | Omitted from the site | Private identifier (appears only in the repository name, required by the course) |
| Grades / GPA, transcripts, documents | Omitted | Forbidden by the brief |
| Phone number, home address, date of birth | Omitted | Forbidden / unnecessary |
| Photos of the student or private people | Omitted | Student chose not to publish photos; only the two football press photos above |

## Permissions

No information or photograph about another person is published, so no permission was needed.
Course and university names are used only factually.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | Assessment | Control |
| --- | --- | --- |
| Oversharing | Medium – personal sites tempt you to publish more | Classification table above; no ID, phone, address, grades |
| Copyright | Low | No stock images or third-party fonts/libraries; all icons and code are original; see LICENSES.md |
| False claims | Medium – AI tends to invent awards and skills | AI only received facts from the student; the review step checked every claim; no invented achievements |
| Bias in generated text | Low–medium – AI text can sound boastful or stereotyped and translations may be uneven | Neutral wording, same meaning in all three languages, student reviews kk/ru text |
| Account security | Medium – GitHub and InfinityFree accounts control the site | Strong unique passwords, 2FA on GitHub, no credentials in the repository or in submission files |

## Contact method

Visitors use the contact form. It validates input in the browser and then opens the visitor's own
mail program with the message prefilled; nothing is stored on the server and no phone number
is shown. A GitHub link is also provided.
