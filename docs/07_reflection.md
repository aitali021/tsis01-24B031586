# Reflection (400-600 words)

## From first prompt to launch

My first prompt was not a request for code. I gave the assistant the assignment slides, the submission guide and the template, and asked it to read everything and ask me questions first. That turned out to be the most useful decision of the project: the twelve questions became my content brief, and the requirements, privacy classification and UML diagrams were written before a single line of HTML. When the first version appeared, it already had the eight `data-section` blocks, the language buttons and the contact form that the requirements described.

The first version was clean but not mine. It was a light, editorial layout with a sidebar, and it contained sentences I had never said: that I like "solving algorithm problems", that the layout of the site "started in Figma", that I "completed the full series" of labs. I removed them before the first commit, and the agentic review later found more of the same kind ("with friends", "every day", "internships"). The biggest lesson for me is that an AI writes confident, pleasant text that is easy to accept without reading. On a personal site, every invented sentence is a false claim about me.

In the second iteration I asked for a completely different visual style, inspired by a dark portfolio I liked. The assistant explained that it would take the layout idea, not copy the site, because copying is both a copyright problem and a risk under the course rule about similar websites. The result – a sticky top bar, label/content rows and large project panels – feels much closer to what I wanted.

## What I verified

- Every acceptance criterion has at least one executed test (32 tests in tests.csv, 10 of them on the deployed site), run in a real browser with JavaScript: `<html lang>`, title and headings in kk, ru and en; no horizontal scroll at 320, 375, 768, 1280 and 1920 px; menu and focus behaviour; form errors in the current language; remembered language; blocked storage.
- An automated script checks the checker markers, translation completeness, missing files, insecure URLs, placeholders and secrets. It caught the placeholder e-mail, which is exactly what it was built for.
- Colour contrast was calculated, not guessed, for both themes.
- I checked each review finding against the code. I rejected two: the reviewer thought my KBTU start year was wrong and that TypeScript was invented, but my student ID and the GitHub API prove both.
- The deployed site was tested over HTTPS in all three languages at desktop size and at 375 px with device emulation. It was not tested on a real phone or by another person; I report that as a gap, not as done.

## Remaining limitations

- The contact form relies on the visitor's mail app (InfinityFree's free plan has no server-side mail), so the e-mail address is visible.
- Without JavaScript only the English version is shown, and search engines will mainly index English.
- Browser testing was done in Chromium-based browsers; Safari and Firefox were not tested on my machine.
- The free hosting may be slow or temporarily unavailable, and it adds its own anti-bot script on the first visit.
- The Kazakh texts were reviewed by me, but not by a professional editor.

## Next improvement

First, I would ask a classmate to use the live site on their own phone and note what confuses them. I would add a projects page with short case studies and screenshots of my web-dev work, a real photo once I decide what I am comfortable publishing, and separate pre-rendered pages per language (for example `/kk/`, `/ru/`, `/en/`) so that every language is indexable and works without JavaScript. I would also add automated browser tests (Playwright) to run the language and layout checks on every commit.
