"use client";

import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import { siteFacts } from "@/content/facts";
import styles from "./Me.module.css";

const stats = [
  {
    value: siteFacts.yearsStat.value,
    label: siteFacts.yearsStat.label,
    tooltip: siteFacts.yearsStat.definition,
  },
  {
    value: siteFacts.erpDefectsStat.value,
    label: siteFacts.erpDefectsStat.label,
    tooltip: siteFacts.erpDefectsStat.definition,
  },
  {
    value: siteFacts.erpClientsStat.value,
    label: siteFacts.erpClientsStat.label,
    tooltip: siteFacts.erpClientsStat.definition,
  },
  {
    value: siteFacts.formulasStat.value,
    label: siteFacts.formulasStat.label,
    tooltip: siteFacts.formulasStat.definition,
  },
] as const;

export default function Me() {
  return (
    <section id="me" className={`section ${styles.me}`}>
      <ScrollReveal className="container">
        <SectionLabel number="01" title="ME" />
        <h2 className={`text-h2 ${styles.sectionTitle}`}>THE TESTER</h2>

        {/* Portrait temporarily hidden — restore PortraitCard in portraitCol when ready. */}
        <div className={styles.layout}>
          <div className={styles.contentCol}>
            <div className={styles.copy}>
              <p className={styles.identity}>{siteFacts.headline}</p>
              <h3 className={`text-h2 ${styles.heading}`}>
                Quality is not a phase.
              </h3>
              <div className={styles.body}>
                <p>
                  I&apos;m a {siteFacts.title} with{" "}
                  {siteFacts.yearsStat.value} years in software and QA -
                  grounded in{" "}
                  <span className={styles.tech}>test strategy</span>,{" "}
                  <span className={styles.tech}>UAT</span>,{" "}
                  <span className={styles.tech}>release validation</span>,{" "}
                  <span className={styles.tech}>API and data testing</span>, and{" "}
                  <span className={styles.tech}>automation</span>, with{" "}
                  <span className={styles.tech}>AI-assisted QA</span> as a
                  supporting extension across healthcare and enterprise work.
                </p>
                <p>
                  The foundation is manual. I started testing enterprise ERP
                  systems from scratch - writing test cases, managing defect
                  lifecycles, learning to find the bugs that automated tools miss
                  because nobody has told them what to look for yet.
                </p>
                <p>
                  From that base, automation followed naturally, and AI-assisted
                  checks came later as another layer on the same discipline. On
                  healthcare platforms that use AI agents, I still start with
                  coverage and risk - then use{" "}
                  <span className={styles.tech}>DeepEval</span> and{" "}
                  <span className={styles.tech}>LangSmith</span> to score LLM
                  output for faithfulness and prompt-response consistency when
                  the product needs that gate.
                </p>
                <p>
                  I keep deepening core QA while adding selective skill in{" "}
                  <span className={styles.tech}>model evaluation</span> and{" "}
                  <span className={styles.tech}>agentic</span> systems - useful
                  where the product demands it, never as a replacement for test
                  strategy, UAT, or release judgment.
                </p>
              </div>
              <aside className={styles.leadership}>
                <p>
                  I train junior QA engineers and set the workflow for test
                  design, defect reporting, and release review. That management
                  seat was earlier: Business Analyst and QA Manager at
                  Quantanite, with QA oversight for international clients.
                </p>
              </aside>
            </div>

            <StaggerGroup className={styles.stats}>
              {stats.map((stat) => (
                <StaggerItem key={stat.label} className={styles.stat}>
                  <span className={`text-h1 ${styles.statValue}`}>
                    {stat.value}
                  </span>
                  <span className={`text-label ${styles.statLabel}`}>
                    {stat.label}
                  </span>
                  {"tooltip" in stat && stat.tooltip ? (
                    <span className={styles.tooltip} role="tooltip">
                      {stat.tooltip}
                    </span>
                  ) : null}
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
