"""Build submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown/CSV sources.

Usage:  pip install markdown   then   python3 tools/build_submission.py
Needs Google Chrome (headless print-to-PDF).
"""
import csv, html, json, pathlib, re, subprocess, sys, tempfile
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CSS = """
@page { size: A4; margin: 16mm 15mm; }
body { font: 10.5pt/1.5 -apple-system, "Helvetica Neue", Arial, sans-serif; color: #111; }
h1 { font-size: 20pt; margin: 0 0 6pt; page-break-before: always; } h1.first { page-break-before: avoid; }
h2 { font-size: 13pt; margin: 14pt 0 4pt; border-bottom: 1px solid #ccc; padding-bottom: 2pt; }
h3 { font-size: 11pt; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 8.6pt; page-break-inside: auto; }
th, td { border: 1px solid #bbb; padding: 3pt 4pt; vertical-align: top; text-align: left; }
th { background: #eee; } tr { page-break-inside: avoid; }
pre { background: #f4f4f4; padding: 6pt; font-size: 8pt; white-space: pre-wrap; word-break: break-word; border-radius: 4px; }
code { font-size: 8.6pt; } blockquote { margin: 0 0 0 8pt; padding-left: 8pt; border-left: 3px solid #ccc; color: #222; }
img { max-width: 100%; border: 1px solid #ccc; } .shots img { width: 48%; margin: 1%; } .mob img { width: 23%; }
.cover { text-align: center; padding-top: 70mm; } .cover h1 { page-break-before: avoid; font-size: 26pt; }
"""

def md(path):
    text = (ROOT / path).read_text(encoding="utf-8")
    text = re.sub(r"^---\n.*?\n---\n", lambda m: "```\n" + m.group(0).strip("-\n") + "\n```\n", text, flags=re.S)
    return markdown.markdown(text, extensions=["tables", "fenced_code"])

def csv_table(path):
    rows = list(csv.reader(open(ROOT / path, encoding="utf-8")))
    head = "".join(f"<th>{html.escape(c)}</th>" for c in rows[0])
    body = "".join("<tr>" + "".join(f"<td>{html.escape(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
    return f"<table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table>"

def code_file(path):
    return f"<h3>{path}</h3><pre>{html.escape((ROOT / path).read_text(encoding='utf-8'))}</pre>"

def pdf(body, out):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, dir=ROOT / "docs", encoding="utf-8") as f:
        f.write(f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{body}</body></html>")
        tmp = pathlib.Path(f.name)
    try:
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={ROOT / out}", tmp.as_uri()], check=True, capture_output=True)
    finally:
        tmp.unlink()
    print("wrote", out)

def main():
    sub = json.loads((ROOT / "submission.json").read_text(encoding="utf-8"))
    cover = (f"<div class='cover'><h1 class='first'>TSIS #01 – Vibe-coded personal website</h1>"
             f"<p>{html.escape(sub['full_name'])} · {html.escape(sub['student_id'])} · Group {html.escape(sub['group'])}</p>"
             f"<p>Software Engineering, KBTU · December 2026</p>"
             f"<p>Website: {html.escape(sub['site_url'])}<br>Repository: {html.escape(sub['repo_url'])} (tag {sub['release_tag']})</p></div>")
    shots = "".join(f"<img src='evidence/{p.name}' alt='{p.stem}'>" for p in sorted((ROOT / "docs/evidence").glob("*desktop*.png")))
    mobs = "".join(f"<img src='evidence/{p.name}' alt='{p.stem}'>" for p in sorted((ROOT / "docs/evidence").glob("*mobile*.png")))
    report = cover
    report += md("docs/01_requirements.md") + "<h2>requirements.csv</h2>" + csv_table("docs/requirements.csv")
    report += md("docs/02_content_privacy.md")
    report += md("docs/03_design.md") + "<h1>Diagrams (editable sources)</h1>"
    for d in ["sitemap.mmd", "use-case.puml", "sequence-language.mmd", "component.puml"]:
        report += code_file(f"docs/diagrams/{d}")
    report += md("docs/diagrams/wireframes.md")
    report += md("docs/04_testing.md") + "<h2>tests.csv</h2>" + csv_table("docs/tests.csv")
    report += f"<h2>Screenshots</h2><div class='shots'>{shots}</div><div class='shots mob'>{mobs}</div>"
    report += md("docs/05_ai_review.md") + md("docs/06_deployment.md") + md("docs/07_reflection.md") + md("docs/08_checkpoints.md")
    pdf(report, "submission/01_Report.pdf")

    ai = cover.replace("Vibe-coded personal website", "AI evidence")
    ai += "<h1>AI-use record</h1><p>Tool: Claude Code in the Claude desktop app (Claude Opus 5.5 main session; review, testing and debugging by Claude Sonnet sub-agents). Each exchange: date, stage, exact prompt, complete response, output used, problems, changes, verification.</p>"
    for p in sorted((ROOT / "ai").glob("exchange-*.md")):
        ai += md(f"ai/{p.name}").replace("<h2>Prompt summary</h2>", f"<h1>{p.stem}</h1><h2>Prompt summary</h2>", 1)
    ai += md("docs/05_ai_review.md") + "<h1>Initial prompt and first output</h1>" + md("docs/evidence/initial-prompt.md")
    pdf(ai, "submission/03_AI_Evidence.pdf")

if __name__ == "__main__":
    main()
