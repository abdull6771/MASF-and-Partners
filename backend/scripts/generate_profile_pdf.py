"""Generate the public company profile from the documented services and project record.

From backend/ run: .venv/Scripts/python.exe scripts/generate_profile_pdf.py
The public download URL and the corresponding website data live in frontend/.
"""
from __future__ import annotations

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

PUBLIC = Path(__file__).resolve().parents[2] / "frontend" / "public"
OUT_PATH = PUBLIC / "downloads" / "MASF-Partners-Company-Profile.pdf"
NAVY = colors.HexColor("#102e50")
BLUE = colors.HexColor("#225986")
SLATE = colors.HexColor("#324658")
MUTED = colors.HexColor("#546a7c")
LINE = colors.HexColor("#d4e0e8")
PALE = colors.HexColor("#edf4f8")
LIME = colors.HexColor("#b5ce47")
MARGIN = 19 * mm
# SimpleDocTemplate's frame has a 6 pt inset on each side.
CONTENT = A4[0] - 2 * MARGIN - 12

TITLE = ParagraphStyle("Title", fontName="Helvetica-Bold", fontSize=29, leading=33, textColor=NAVY)
HEADING = ParagraphStyle("Heading", fontName="Helvetica-Bold", fontSize=15, leading=18,
                         textColor=NAVY, spaceBefore=15, spaceAfter=5)
BODY = ParagraphStyle("Body", fontName="Helvetica", fontSize=10.5, leading=15, textColor=SLATE)
LABEL = ParagraphStyle("Label", parent=BODY, fontName="Helvetica-Bold", textColor=BLUE)
NOTE = ParagraphStyle("Note", parent=BODY, fontSize=9, leading=12, textColor=MUTED)
WHITE = ParagraphStyle("White", parent=BODY, textColor=colors.white)
FEATURE = ParagraphStyle("Feature", parent=WHITE, fontName="Helvetica-Bold", fontSize=14, leading=18)

SERVICES = [
    ("Environmental consultancy", "Environmental impact assessments, environmental and energy audits, ecological investigations, waste management and water treatment plant design and maintenance."),
    ("Electrical and mechanical engineering", "Power and distribution transformers, switchgear, 33 kV overhead lines, building wiring, equipment maintenance and power system reliability studies."),
    ("ICT and telecommunications", "Computer networks, wireless broadband, VSAT satellite links, radio communications and telephone or intercom systems."),
    ("Safety and security", "CCTV installation and operator training, fire and safety equipment installation, and project management."),
]

INSTRUMENTS = [
    ("Air and particulates", "GrayWolf AdvancedSense meter with interchangeable probes and a six-channel handheld particle counter for fractions including PM2.5 and PM10."),
    ("Water and effluent", "A mobile kit for on-site drinking-water and effluent measurements, plus equipment for biochemical oxygen demand (BOD) tests."),
    ("Site measurements", "A survey drone, a multifunction meter for sound, light, humidity and temperature, and a radio-frequency spectrum and electromagnetic-field analyser."),
]

COMPANY_PROJECTS = [
    ("January 2015", "Safara Motel, Niger State", "Installed a 40-extension intercom."),
    ("November 2014", "Niger State", "Installed wireless CCTV and trained security personnel."),
    ("October 2014", "Hamdala Plaza, Asokoro, Abuja", "Provided an underground electrical supply to the plaza."),
    ("July 2014", "Jaji and Kontagora", "Provided wireless broadband for US Army personnel on internship training."),
    ("February 2014", "Kontagora Barracks, Niger State", "Provided wireless broadband for Nigerian Army Training Centre staff."),
]

CREDENTIALS = [
    ("Corporate Affairs Commission", "Certificate of incorporation issued 23 December 2013. Company registration RC 1161410."),
    ("NEMSA", "Corporate electrical installation contracting certificate renewed 26 August 2025. The certificate gives an expiry date of 25 August 2027."),
    ("Nigeria Revenue Service", "Tax clearance certificate expires 31 December 2026."),
    ("NSITF and PenCom", "The Employees' Compensation Scheme clearance and pension clearance certificates each expire 31 December 2026."),
    ("Industrial Training Fund", "Certificate of compliance for the 2025 contribution year expires 31 December 2026."),
    ("Bureau of Public Procurement", "The interim registration report in the company records expired on 30 June 2026."),
]


def section(title):
    return Paragraph(title, HEADING)


def entries(rows, label_width=39 * mm):
    cells = [[Paragraph(label, LABEL), Paragraph(description, BODY)] for label, description in rows]
    table = Table(cells, colWidths=[label_width, CONTENT - label_width], hAlign="LEFT")
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 11),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE),
    ]))
    return table


def inset(rows, background, padding=12):
    table = Table([[p] for p in rows], colWidths=[CONTENT], hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), background),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("TOPPADDING", (0, 0), (0, 0), padding),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, -1), (0, -1), padding),
        ("LEFTPADDING", (0, 0), (-1, -1), padding),
        ("RIGHTPADDING", (0, 0), (-1, -1), padding),
    ]))
    return table


def decorate(canvas, doc):
    canvas.saveState()
    width, height = A4
    left = MARGIN + 6
    right = width - left
    canvas.drawImage(str(PUBLIC / "logo.png"), left, height - 26 * mm,
                     width=38 * mm, height=20 * mm, preserveAspectRatio=True, anchor="w", mask="auto")
    canvas.setFillColor(NAVY)
    canvas.setFont("Helvetica-Bold", 10)
    canvas.drawRightString(right, height - 14 * mm, "MASF & PARTNERS LIMITED")
    canvas.setFont("Helvetica", 8.5)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(right, height - 19 * mm, "Company profile  /  December 2026")
    canvas.setStrokeColor(LINE)
    canvas.line(left, height - 28 * mm, right, height - 28 * mm)
    canvas.setStrokeColor(LIME)
    canvas.setLineWidth(2.2)
    canvas.line(left, height - 28 * mm, left + 22 * mm, height - 28 * mm)
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.5)
    canvas.line(left, 17 * mm, right, 17 * mm)
    canvas.setFont("Helvetica", 8.5)
    canvas.drawString(left, 11 * mm, "MASF & Partners Limited  /  Abuja, Nigeria")
    canvas.drawRightString(right, 11 * mm, f"Page {doc.page}")
    canvas.restoreState()


def build() -> None:
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(str(OUT_PATH), pagesize=A4, leftMargin=MARGIN, rightMargin=MARGIN,
                            topMargin=34 * mm, bottomMargin=22 * mm, title="MASF & Partners Limited | Company Profile",
                            author="MASF & Partners Limited", subject="Environmental and engineering consultancy")
    projects = [(date, f"<b>{site}.</b> {scope}") for date, site, scope in COMPANY_PROJECTS]

    story = [
        Paragraph("Environmental and<br/>engineering consultancy", TITLE),
        Spacer(1, 9),
        Paragraph("MASF &amp; Partners Limited is based in Wuse II, Abuja. Incorporated in 2013, "
                  "the firm works with government agencies, industrial and commercial clients, "
                  "hotels, hospitals and offices in Nigeria.", BODY),
        section("Services"),
        entries(SERVICES, label_width=47 * mm),
        section("Field equipment"),
        entries(INSTRUMENTS, label_width=47 * mm),
        PageBreak(),
        Paragraph("Selected project experience", TITLE),
        Spacer(1, 12),
        inset([
            Paragraph("Hotel power installation in Lugbe, Abuja", FEATURE),
            Paragraph("An inspection certificate dated 11 October 2026 records that the Nigerian "
                      "Electricity Management Services Agency (NEMSA) found the installation satisfactory "
                      "and safe for operation at the time of inspection. It names MASF as contractor for "
                      "one 100 kVA, 11/0.400 kV pole-mounted transformer and one 200 A feeder pillar.", WHITE),
        ], NAVY),
        section("Company projects"),
        entries(projects, label_width=35 * mm),
        Spacer(1, 8),
        Paragraph("The company record lists a separate motel VSAT and Wi-Fi deployment as "
                  "proposed or ongoing at the time of reporting.", NOTE),
        section("Provisional project approvals"),
        Paragraph("Abuja Electricity Distribution Company (AEDC) granted provisional approval for "
                  "an overhead line diversion in Abuja in September 2026 and an industrial transformer "
                  "installation in Nasarawa State in September 2025. The letters cover the proposals. "
                  "Subsequent installation or commissioning is unconfirmed.", BODY),
        section("Experience before incorporation"),
        Paragraph("The principals' earlier work includes a 500 kVA estate transformer in Lugbe "
                  "(January 2005) and a 33 kV line and 500 kVA substation at the Oando Aviation "
                  "Depot, Abuja airport (August 2006).", BODY),
        Spacer(1, 5),
        Paragraph("At Capital Science Academy in Kuje, the team relocated and converted 500 kVA "
                  "and 300 kVA transformers (November 2006) and built a 7.4 km, 33 kV overhead "
                  "line (December 2006). The record also lists the Wuse Oando station and "
                  "Chicken Republic upgrade (November 2008) and LNG equipment at Oando stations "
                  "in Wuse and Kubwa (April 2009).", BODY),
        PageBreak(),
        Paragraph("Registration and clearances", TITLE),
        Spacer(1, 8),
        Paragraph("The following issue and expiry dates appear on the company's documents.", BODY),
        Spacer(1, 7),
        entries(CREDENTIALS, label_width=47 * mm),
        section("Engineering team"),
        Paragraph("The company's professional records include individual registration with the "
                  "Council for the Regulation of Engineering in Nigeria (COREN). Its project "
                  "teams draw on electrical and mechanical engineering, telecommunications and "
                  "environmental specialists.", BODY),
        section("Contact"),
        inset([
            Paragraph("<b>MASF &amp; Partners Limited</b>", LABEL),
            Paragraph("Suite B21, Business Plaza (formerly Fanaha Plaza), behind AP Plaza,<br/>"
                      "Wuse II, Abuja, Nigeria", BODY),
            Paragraph('<link href="mailto:masfpartnerslimited@gmail.com" color="#225986">'
                      'masfpartnerslimited@gmail.com</link>', BODY),
            Paragraph('<link href="tel:+2349038187814" color="#225986">+234 903 818 7814</link>'
                      ' &nbsp; / &nbsp; <link href="tel:+2348059405483" color="#225986">+234 805 940 5483</link>'
                      ' &nbsp; / &nbsp; <link href="tel:+2348187189622" color="#225986">+234 818 718 9622</link>', BODY),
        ], PALE),
    ]
    doc.build(story, onFirstPage=decorate, onLaterPages=decorate)
    print(f"Wrote {OUT_PATH}")


if __name__ == "__main__":
    build()
