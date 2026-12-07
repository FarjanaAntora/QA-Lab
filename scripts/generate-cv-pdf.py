from pathlib import Path

from fpdf import FPDF


class CVPDF(FPDF):
    def section(self, title: str) -> None:
        self.ln(4)
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "B", 12)
        self.set_text_color(20, 20, 20)
        self.cell(0, 7, title.upper(), new_x="LMARGIN", new_y="NEXT")
        y = self.get_y()
        self.set_draw_color(180, 180, 180)
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.ln(3)

    def muted_line(self, text: str) -> None:
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "", 9)
        self.set_text_color(90, 90, 90)
        self.multi_cell(0, 5, text)
        self.set_text_color(20, 20, 20)

    def body(self, text: str) -> None:
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "", 10)
        self.set_text_color(20, 20, 20)
        self.multi_cell(0, 5, text)

    def bullet(self, text: str) -> None:
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "", 9)
        self.set_text_color(20, 20, 20)
        self.multi_cell(0, 5, f"- {text}")


def build() -> Path:
    pdf = CVPDF()
    pdf.set_auto_page_break(auto=True, margin=18)
    pdf.add_page()
    pdf.set_margins(18, 18, 18)

    pdf.set_font("Helvetica", "B", 18)
    pdf.cell(0, 8, "Aktia Farjana Antora", new_x="LMARGIN", new_y="NEXT")
    pdf.muted_line(
        "Lead SQA Engineer · Manual Testing & Test Design · Automation, API & AI-Assisted QA as Extensions"
    )
    pdf.muted_line(
        "farjana1319ontu@gmail.com | Dhaka, Bangladesh"
    )
    pdf.muted_line(
        "linkedin.com/in/aktia-farjana-antora | github.com/FarjanaAntora"
    )

    pdf.section("Summary")
    pdf.body(
        "Lead SQA Engineer with 8+ years in software and QA "
        "across test strategy, UAT, release validation, API and data testing, and automation. "
        "AI-assisted QA is supporting coverage, not the headline."
    )

    pdf.section("Experience")
    roles = [
        (
            "Lead SQA Engineer",
            "Golden Harvest Infotech Ltd (GHIT)",
            "Oct 2024 - Present",
            [
                "Architected and maintained Playwright automation suites integrated into CI/CD pipelines for 6+ concurrent client projects",
                "Built AI agent checks with DeepEval and LangSmith (hallucination detection, LLM-as-judge, output consistency)",
                "Sole QA for Memorial Houston Medical across 5 modules (UIS, PIS, EHR, BMS, Appointment Management): roughly 150-700 defects found per module; Selenium/Python regression for login, registration and EHR",
                "Delivered QA across Bangladesh government platforms: Satellite Billing Module, BRRI, Conferencing Portal",
                "Trained junior QA engineers and set the workflow for test design, defect reporting, and release review",
            ],
        ),
        (
            "SQA Engineer",
            "Echologyx / Echotex",
            "Dec 2022 - Oct 2024",
            [
                "Echologyx and Echotex are the same company under different management - one continuous ERP engagement.",
                "Sole QA owner of 5 modules of a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years); uncovered 2,000+ defects across the ERP, including its API.",
                "A/B and web analytics checking role: a test that took 160 hours to develop had 3 bugs; a test that took 2 hours had 60 bugs.",
                "API, functional, regression and integration testing; client requirements, SRS/SOP, design approval and QA",
                "Wrote most of the SOPs plus training materials; a client showcased one manual under their own name",
                "Managed full defect lifecycle in Jira across cross-functional international teams",
            ],
        ),
        (
            "Web Developer / QA",
            "Digital Agency Nordic",
            "Nov 2021 - Dec 2022",
            [
                "QA testing across web applications including cross-browser and UI validation",
                "WordPress development and client communication",
            ],
        ),
        (
            "Business Analyst & QA Manager",
            "Quantanite",
            "Jan 2020 - Oct 2021",
            [
                "Team management and QA oversight across international client projects",
                "Requirements analysis and structured quality reporting",
            ],
        ),
        (
            "Business Transformation Analyst",
            "IPDC Finance",
            "Jan 2018 - May 2019",
            [
                "End-to-end development of Collateral Data Management System in C# (.NET)",
                "UAT execution and test environment creation",
            ],
        ),
    ]

    for title, company, period, items in roles:
        pdf.set_x(pdf.l_margin)
        pdf.set_font("Helvetica", "B", 10)
        pdf.cell(0, 5, title, new_x="LMARGIN", new_y="NEXT")
        pdf.muted_line(f"{company} | {period}")
        for item in items:
            pdf.bullet(item)
        pdf.ln(2)

    pdf.section("Education")
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Helvetica", "B", 10)
    pdf.cell(
        0,
        5,
        "BSc in Computer Science & Engineering",
        new_x="LMARGIN",
        new_y="NEXT",
    )
    pdf.muted_line(
        "American International University Bangladesh | 2014 - 2018 | CGPA 3.65"
    )

    pdf.section("Technical Skills")
    for skill in [
        "Manual Testing: Functional · regression · exploratory · UAT · end-to-end · cross-browser · multi-tenant isolation and RBAC testing",
        "Mobile Testing: iOS and Android on real devices · BrowserStack · browser DevTools device emulation",
        "Test Design: Requirements analysis · test plans, scenarios and cases · boundary value analysis · equivalence partitioning · risk-based testing",
        "Defect Management: Jira · ClickUp · Notion · severity and priority triage · root-cause discussion · retesting and closure",
        "API & Data: Postman · Swagger · REST API validation · SQL data integrity checks",
        "Automation (extension): Selenium (Python) · Playwright · Pytest · GitHub Actions · GitLab CI",
        "AI-Assisted QA: Claude for drafting test cases, data and reports (human-verified) · DeepEval · LangSmith · LLM-as-judge · agent-based validation design (in progress)",
        "Performance: JMeter (working knowledge)",
        "Languages & Process: Python · JavaScript · C# (development background) · Agile/Scrum · SDLC · STLC",
    ]:
        pdf.bullet(skill)

    out = Path("public") / "cv-antora.pdf"
    out.parent.mkdir(exist_ok=True)
    pdf.output(str(out))
    return out


if __name__ == "__main__":
    path = build()
    print(f"wrote {path} ({path.stat().st_size} bytes)")
