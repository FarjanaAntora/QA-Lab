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
    value: siteFacts.formulasStat.value,
    label: siteFacts.formulasStat.label,
    tooltip: siteFacts.formulasStat.definition,
  },
  {
    value: siteFacts.erpClientsStat.value,
    label: siteFacts.erpClientsStat.label,
    tooltip: siteFacts.erpClientsStat.definition,
  },
] as const;

export default function Me() {
  return (
    <section id="me" className={`section ${styles.me}`}>
      <ScrollReveal className="container">
        <SectionLabel number="01" title="ME" />

        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.identity}>
              {siteFacts.title} | Manual testing, automation, API and data
            </p>
            <h2 className={`text-h2 ${styles.heading}`}>
              Quality is not a phase.
            </h2>
            <div className={styles.body}>
              <p>
                I&apos;m a {siteFacts.title} with{" "}
                {siteFacts.yearsStat.value} years in software and QA, from
                manual testing fundamentals through{" "}
                <span className={styles.tech}>automation</span>,{" "}
                <span className={styles.tech}>CI/CD</span>,{" "}
                <span className={styles.tech}>AI system validation</span> and{" "}
                <span className={styles.tech}>healthcare technology</span>.
              </p>
              <p>
                The foundation is manual. I started testing enterprise ERP
                systems from scratch — writing test cases, managing defect
                lifecycles, learning to find the bugs that automated tools miss
                because nobody has told them what to look for yet.
              </p>
              <p>
                From that base, the automation and AI work followed naturally.
                My day job now involves testing AI agents for healthcare
                platforms — LLM output validation and prompt-response
                consistency using{" "}
                <span className={styles.tech}>DeepEval</span> and{" "}
                <span className={styles.tech}>LangSmith</span>. Before that
                became a job title anyone recognised, I was already doing it.
              </p>
              <p>
                I&apos;m moving toward{" "}
                <span className={styles.tech}>AI evaluation engineering</span>{" "}
                more deliberately —{" "}
                <span className={styles.tech}>deep learning</span> foundations,{" "}
                <span className={styles.tech}>agentic AI</span> architectures,
                and the kind of work that organisations like Anthropic and METR
                are doing around{" "}
                <span className={styles.tech}>model evaluation</span> and AI
                safety.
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
      </ScrollReveal>
    </section>
  );
}
