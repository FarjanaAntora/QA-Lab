"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { experience, type ExperienceItem } from "@/content/experience";
import { fieldReports } from "@/content/field-reports";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import TechTag from "@/components/ui/TechTag";
import { MOTION_EASE } from "@/lib/motion";
import styles from "./Experience.module.css";

function TimelineItem({ item }: { item: ExperienceItem }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <article className={styles.item}>
      <span className={styles.dot} aria-hidden="true" />

      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className={`text-label ${styles.period}`}>{item.period}</span>
        <span className={`text-h3 ${styles.role}`}>{item.role}</span>
        <span className={styles.company}>
          {item.company}
          {item.companyShort !== item.company
            ? ` (${item.companyShort})`
            : ""}
        </span>
        <span className={styles.summary}>{item.summary}</span>
        <span className={`text-label ${styles.details}`}>
          {open ? "- DETAILS" : "+ DETAILS"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            className={styles.panel}
            key="details"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.3,
              ease: MOTION_EASE,
            }}
          >
            <div className={styles.panelInner}>
              {item.groups?.map((group) => (
                <div key={group.heading} className={styles.group}>
                  <h4 className={styles.groupHeading}>{group.heading}</h4>
                  <ul className={styles.responsibilities}>
                    {group.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}

              {item.responsibilities?.length ? (
                <ul className={styles.responsibilities}>
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              ) : null}

              <div className={styles.tags}>
                {item.technologies.map((tech) => (
                  <TechTag key={tech} label={tech} />
                ))}
              </div>

              {item.highlight ? (
                <blockquote className={styles.highlight}>
                  {item.highlight}
                </blockquote>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <ScrollReveal>
          <SectionLabel number="02" title="EXPERIENCE" />
        </ScrollReveal>

        <StaggerGroup className={styles.timeline}>
          {experience.map((item) => (
            <StaggerItem key={item.id}>
              <TimelineItem item={item} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <ScrollReveal>
          <div
            className={styles.fieldReports}
            data-testid="field-reports"
            aria-label="Field reports"
          >
            <p className={`text-label ${styles.fieldReportsLabel}`}>
              FIELD REPORTS
            </p>
            <div className={styles.fieldReportsGrid}>
              {fieldReports.map((report) => {
                const body = (
                  <>
                    <div className={styles.fieldReportHead}>
                      <h3 className={styles.fieldReportTitle}>{report.title}</h3>
                      <TechTag label={report.platform} size="compact" />
                    </div>
                    <dl className={styles.fieldReportRows}>
                      {report.rows.map((row) => (
                        <div key={row.label} className={styles.fieldReportRow}>
                          <dt className={`text-mono ${styles.fieldReportKey}`}>
                            {row.label}
                          </dt>
                          <dd className={styles.fieldReportValue}>{row.body}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                );

                if (report.href) {
                  return (
                    <Link
                      key={report.id}
                      href={report.href}
                      className={styles.fieldReportCard}
                      data-testid={`field-report-${report.id}`}
                    >
                      {body}
                    </Link>
                  );
                }

                return (
                  <article
                    key={report.id}
                    className={`${styles.fieldReportCard} ${styles.fieldReportCardStatic}`}
                    data-testid={`field-report-${report.id}`}
                  >
                    {body}
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
