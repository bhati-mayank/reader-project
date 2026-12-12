import json
import sys
import unicodedata
from collections import defaultdict
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "pdfdeps"))

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, KeepTogether

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "tmp" / "quote-gaps.json"
OUTPUT = ROOT / "catalog-quote-gaps.pdf"
FONT = Path(r"C:\Windows\Fonts\arial.ttf")
FONT_BOLD = Path(r"C:\Windows\Fonts\arialbd.ttf")

data = json.loads(DATA.read_text(encoding="utf-8"))
entries = data["entries"]
if len(entries) != data["uniqueTitleAuthorPairs"]:
    raise ValueError("The quote-gap entry count does not match the inventory metadata.")

pdfmetrics.registerFont(TTFont("ReaderArial", str(FONT)))
pdfmetrics.registerFont(TTFont("ReaderArial-Bold", str(FONT_BOLD)))

styles = getSampleStyleSheet()
title_style = ParagraphStyle(
    "DocTitle", parent=styles["Title"], fontName="ReaderArial-Bold",
    fontSize=18, leading=22, textColor=colors.HexColor("#193b46"),
    alignment=TA_LEFT, spaceAfter=8,
)
intro_style = ParagraphStyle(
    "Intro", parent=styles["BodyText"], fontName="ReaderArial",
    fontSize=9.5, leading=13, textColor=colors.HexColor("#37474f"),
    spaceAfter=4,
)
group_style = ParagraphStyle(
    "Letter", parent=styles["Heading2"], fontName="ReaderArial-Bold",
    fontSize=10, leading=12, textColor=colors.HexColor("#176b72"),
    spaceBefore=7, spaceAfter=3, keepWithNext=True,
)
item_style = ParagraphStyle(
    "CatalogEntry", parent=styles["BodyText"], fontName="ReaderArial",
    fontSize=8.6, leading=11.2, leftIndent=12, firstLineIndent=-12,
    textColor=colors.HexColor("#1e2930"), spaceAfter=2,
    allowWidows=0, allowOrphans=0,
)

doc = SimpleDocTemplate(
    str(OUTPUT), pagesize=letter,
    leftMargin=54, rightMargin=54, topMargin=58, bottomMargin=45,
    title="Reader Catalog - Quotations Still Needed",
    author="Reader Project",
)

story = [
    Paragraph("Reader Catalog: Quotations Still Needed", title_style),
    Paragraph(
        f"{data['missingCatalogEntries']} catalog entries currently lack a sourced quotation. "
        "Use this checklist to identify the title and author when adding a verified excerpt.",
        intro_style,
    ),
    Paragraph("Entries are ordered alphabetically by author. [ ] marks each outstanding item.", intro_style),
    Spacer(1, 7),
]

groups = defaultdict(list)
for entry in entries:
    normalized = unicodedata.normalize("NFKD", entry["author"])
    initial = next((char.upper() for char in normalized if char.isascii() and char.isalpha()), "#")
    groups[initial].append(entry)

for initial in sorted(groups):
    group_items = [Paragraph(escape(initial), group_style)]
    for entry in groups[initial]:
        title = entry["title"]
        author = entry["author"]
        for dash in ("\u2010", "\u2011", "\u2012", "\u2013", "\u2014", "\u2212"):
            title = title.replace(dash, "-")
            author = author.replace(dash, "-")
        line = f"[ ] <b>{escape(title)}</b> - {escape(author)}"
        group_items.append(Paragraph(line, item_style))
    story.append(KeepTogether(group_items[:2]))
    story.extend(group_items[2:])

def page_chrome(canvas, document):
    canvas.saveState()
    width, height = letter
    canvas.setStrokeColor(colors.HexColor("#d8e1e5"))
    canvas.setLineWidth(0.5)
    canvas.line(54, height - 39, width - 54, height - 39)
    canvas.setFont("ReaderArial", 8)
    canvas.setFillColor(colors.HexColor("#60717a"))
    canvas.drawString(54, height - 30, "READER CATALOG  |  QUOTATION CHECKLIST")
    canvas.drawRightString(width - 54, 27, f"Page {document.page}")
    canvas.restoreState()

doc.build(story, onFirstPage=page_chrome, onLaterPages=page_chrome)
print(json.dumps({"output": str(OUTPUT), "entries": len(entries), "bytes": OUTPUT.stat().st_size}))
