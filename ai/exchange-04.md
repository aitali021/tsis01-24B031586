---
id: 4
date: 2026-12-06
tool: Claude Code (Claude desktop app) – sub-agent launched from the main session
model: Claude Sonnet (sub-agent), orchestrated by Claude Opus 5.5
stage: debugging
---
## Prompt summary

Evidence screenshots of the mobile layout showed the intro text almost invisible. I asked an agent for the root cause, whether graders or visitors could hit it, and the minimal robust fix.

## Exact prompt

```
Debugging question, read-only (do not edit files). Project: <repository root>

Symptom: I take evidence screenshots of the site with
  "Google Chrome" --headless=new --virtual-time-budget=10000 --window-size=375,812 --screenshot=out.png file:///.../frame.html
where frame.html is a page containing <iframe src="http://localhost:8765/?lang=ru" style="width:375px;height:812px">. In the PNG, the intro section text was almost invisible (very low opacity) while the header was normal. With --window-size=1440,1000 pointing directly at http://localhost:8765/ the page looked fine. (Directly at 375 px, headless Chrome rendered the layout wider than 375 and cropped it, which is why I used the iframe.)

Relevant code: src/js/app.js function initObservers (adds class "reveal" to every [data-section] and an IntersectionObserver adds "is-in"), and src/css/style.css rules `.js .reveal` / `.js .reveal.is-in` (opacity transition .8s). Note: the current code already has a change that skips the intro section — evaluate whether that change is the right fix.

Explain the most likely root cause, whether real visitors or an automated grading script (which loads the page in a real browser and may screenshot immediately) could hit the same problem, and recommend the minimal robust fix. Under 400 words.
```

## Complete response

> **Root cause (most likely).** The intro text was caught mid-fade. The older code put `.reveal` on every `[data-section]`, including `#intro`. That sets `opacity:0` at DOMContentLoaded. The `is-in` class only arrives after the first IntersectionObserver callback, which fires asynchronously after a rendered frame. Then an 0.8s opacity transition runs. In your setup the screenshot is taken right after load, inside a cross-origin iframe in a `file://` page, where the observer's first delivery is delayed and timing under `--virtual-time-budget` is odd. So the capture lands at opacity near 0 or early in the transition. The header was normal because it has no `.reveal`. The 1440 direct load happened to finish the transition in time.
>
> I read the code only and did not reproduce this. I'm also assuming the screenshot came from the older code. In the current code `#intro` returns before `.reveal` is added (src/js/app.js:175), and I found no other opacity or animation on the intro in src/css/style.css. If the intro is still faint with the current code, my explanation is wrong and something else is causing it.
>
> **Is skipping the intro the right fix?** Only a partial one. It repairs the first screen, but every other section (education, subjects, activities, projects, plans, contact, privacy) is still `opacity:0` until an observer fires.
> - A full-page screenshot, a grader that screenshots immediately, or a headless run that never scrolls will show blank sections below the fold.
> - A tall mobile first screen has the same race for any section that is partly in view.
> - Print, reader modes and crawlers get hidden content.
> - If the observer never fires (throttled iframe, backgrounded tab), the content stays invisible permanently.
>
> Real visitors can also hit the flash or blank-section issue on slow devices or when switching tabs. The grader risk is real.
>
> **Minimal robust fix.** Make the hiding opt-in and self-healing:
> 1. In `initObservers`, add `.reveal` only to sections that start below the fold: `if (s.getBoundingClientRect().top < innerHeight) return;`. This replaces the `s.id === "intro"` special case.
> 2. Add a safety net that reveals everything after a short delay, for example `setTimeout(function(){ document.querySelectorAll(".reveal:not(.is-in)").forEach(function(e){ e.classList.add("is-in"); }); }, 1500);`. A `load` or `beforeprint` trigger would also work.
> 3. Optionally drop `opacity:0` from `.js .reveal` (src/css/style.css:177) and keep only the `translateY` slide. Nothing can then be invisible. This alone is the simplest and safest if the fade isn't essential.
>
> **Separate note.** Headless Chrome enforces a minimum window width of roughly 500px in the new headless mode, which explains the wider, cropped layout at 375px. The iframe workaround is reasonable. Alternatives are `--force-device-scale-factor` with `--window-size`, or CDP `Emulation.setDeviceMetricsOverride`.

## Output used

Option 3: the reveal animation now only slides (`transform`), never sets `opacity: 0`.

## Problems found

My first fix (skip only the intro) was partial – the agent showed that the automated grading script could see empty sections below the fold. Correct.

## Changes made

`src/css/style.css`: `.js .reveal` uses only `transform`; reduced-motion rule updated. Intro skip kept (harmless).

## Verification sources

Retook headless screenshots (docs/evidence/local-mobile-*.png) – text fully visible; T-08/T-11 re-run in the browser.
