"use client";

import Image from "next/image";
import { useTheme } from "@/components/theme/ThemeProvider";
import { THEMES, THEME_MODE_LABELS } from "@/lib/theme";
import styles from "./PortraitCard.module.css";

const PORTRAIT_SRC = "/portrait/antora-cutout.webp";
const PORTRAIT_WIDTH = 1086;
const PORTRAIT_HEIGHT = 1448;

export default function PortraitCard() {
  const { theme } = useTheme();
  const modeLabel = THEME_MODE_LABELS[theme];

  return (
    <figure
      className={styles.card}
      data-testid="portrait-card"
      aria-label="Portrait card"
    >
      <div className={styles.frame}>
        <div className={styles.stages} aria-hidden="true">
          {THEMES.map((stageTheme) => (
            <div
              key={stageTheme}
              className={styles.stage}
              data-portrait-theme={stageTheme}
              data-testid={`portrait-stage-${stageTheme}`}
              data-active={theme === stageTheme ? "true" : "false"}
            >
              <span className={styles.bokehA} />
              <span className={styles.bokehB} />
              <span className={styles.bokehC} />
            </div>
          ))}
        </div>

        <div className={styles.subject} data-testid="portrait-subject">
          <Image
            src={PORTRAIT_SRC}
            alt="Portrait of Aktia Farjana Antora"
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            sizes="(max-width: 767px) 70vw, min(360px, 32vw)"
            className={styles.photo}
            style={{ width: "100%", height: "100%" }}
            priority={false}
          />
        </div>

        <div className={styles.overlay} aria-hidden="true" />
      </div>

      <figcaption className={styles.caption}>
        <span
          className={`text-mono ${styles.subjectId}`}
          data-testid="portrait-subject-id"
        >
          SUBJECT 001
        </span>
        <span
          className={`text-mono ${styles.modeChip}`}
          data-testid="portrait-mode-chip"
          aria-live="polite"
        >
          {modeLabel}
        </span>
      </figcaption>
    </figure>
  );
}
