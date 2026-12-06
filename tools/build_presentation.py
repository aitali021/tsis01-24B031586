"""Build submission/05_presentation.pptx.  Usage: pip install python-pptx; python3 tools/build_presentation.py"""
import json, pathlib
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

ROOT = pathlib.Path(__file__).resolve().parent.parent
sub = json.loads((ROOT / "submission.json").read_text(encoding="utf-8"))
BG, INK, MUTED, ACCENT = RGBColor(0x0A, 0x0A, 0x0A), RGBColor(0xF2, 0xF2, 0xF0), RGBColor(0x9A, 0x9A, 0x96), RGBColor(0xC8, 0xFF, 0x5A)

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
blank = prs.slide_layouts[6]

def slide(title, bullets=None, label=None, image=None, image2=None):
    s = prs.slides.add_slide(blank)
    s.background.fill.solid(); s.background.fill.fore_color.rgb = BG
    if label:
        t = s.shapes.add_textbox(Inches(0.7), Inches(0.5), Inches(6), Inches(0.4)).text_frame
        t.text = label; t.paragraphs[0].runs[0].font.size = Pt(14); t.paragraphs[0].runs[0].font.color.rgb = ACCENT
    tf = s.shapes.add_textbox(Inches(0.7), Inches(0.9), Inches(12), Inches(1.2)).text_frame
    tf.word_wrap = True; tf.text = title
    r = tf.paragraphs[0].runs[0]; r.font.size = Pt(34); r.font.color.rgb = INK
    width = Inches(6.3) if image else Inches(11.8)
    if bullets:
        body = s.shapes.add_textbox(Inches(0.7), Inches(2.2), width, Inches(4.9)).text_frame
        body.word_wrap = True
        for i, b in enumerate(bullets):
            p = body.paragraphs[0] if i == 0 else body.add_paragraph()
            p.text = "–  " + b; p.space_after = Pt(9)
            p.runs[0].font.size = Pt(17); p.runs[0].font.color.rgb = INK if i == 0 else MUTED
    if image:
        s.shapes.add_picture(str(ROOT / image), Inches(7.3), Inches(2.1), width=Inches(5.4) if not image2 else Inches(3.6))
    if image2:
        s.shapes.add_picture(str(ROOT / image2), Inches(11.1), Inches(2.1), height=Inches(4.9))
    return s

slide("Vibe-coded personal website", [f"{sub['full_name']} · {sub['student_id']} · {sub['group']}",
      "Software Engineering – TSIS #01, KBTU, December 2026", f"Site: {sub['site_url']}", f"Repo: {sub['repo_url']} (tag v1.0)",
      "Vibe-coding platform: Claude (Claude Code)"], label="TSIS #01", image="docs/evidence/deployed-desktop-en.png")
slide("Development history", ["Planning: AI read the assignment and asked me 12 questions before any code",
      "Requirements → privacy review → design + UML (sitemap, use case, sequence, component)",
      "Iteration 1: first AI-generated version (light sidebar layout), invented claims removed",
      "Agentic review → 7 fixes accepted/corrected, 2 rejected with evidence",
      "Iteration 2: redesign to a dark top-navigation layout, theme toggle",
      "Testing (32 tests, 10 on the live site), deployment on InfinityFree over HTTPS, tag v1.0"], label="History")
slide("Key features", ["Kazakh, Russian and English – every text, title and <html lang>",
      "Language remembered (localStorage) and shareable via ?lang=",
      "Eight sections: intro, education, subjects, activities, projects, plans, contact, privacy",
      "Responsive 320–1920 px, mobile menu, dark/light theme",
      "Contact form with validation messages in three languages",
      "No frameworks, fonts or trackers – ~49 KB in total"], label="Features",
      image="docs/evidence/deployed-mobile-kk.png", image2="docs/evidence/deployed-mobile-ru.png")
slide("Quality attributes", ["Accessibility: skip link, landmarks, focus, aria-pressed/expanded, contrast ≥ 5.3:1",
      "Security: HTTPS redirect + HSTS, CSP default-src 'self', no secrets, no server input",
      "Privacy: no phone, address, grades, photos; no cookies or analytics in my code",
      "Maintainability: all texts in one i18n.js, CSS design tokens, AGENTS.md conventions",
      "Automated check script for the course checker rules"], label="Attributes")
slide("Challenges", ["AI invented facts about me (\"every day\", \"internships\", \"teamwork\") – removed after review",
      "Reveal animation left content invisible for screenshots / graders – made slide-only",
      "InfinityFree blocks server mail – mailto: form with visible fallback address",
      "Host adds an anti-bot cookie – found on the live site, privacy text corrected",
      "Copying a design I liked vs. course rule on similar sites – took the idea, not the code",
      "Very short time to the deadline – small static scope, two short iterations"], label="Challenges")
slide("Report summary", ["T1: 10 FR, 7 NFR, 9 user stories, 10 acceptance criteria, 2 iterations",
      "T2: content inventory, public/private/omitted, risk assessment",
      "T3: 4 diagrams in Mermaid/PlantUML, wireframes, 5 design decisions",
      "T6: traceability AC → test, 32 executed tests, 9 defects with fixes; no test by another person yet",
      "T7: 6 AI exchanges (planning → review), review table R-01..R-09",
      "T8: HTTPS launch on InfinityFree, reflection, known limitations"], label="Summary")
out = ROOT / "submission/05_presentation.pptx"
prs.save(out); print("wrote", out.relative_to(ROOT))
