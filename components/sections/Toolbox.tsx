import { toolboxCategories } from "@/content/toolbox";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TechTag from "@/components/ui/TechTag";
import styles from "./Toolbox.module.css";

export default function Toolbox() {
  return (
    <section id="toolbox" className={`section ${styles.toolbox}`}>
      <ScrollReveal className="container">
        <SectionLabel number="03" title="TOOLBOX" />

        <h2 className={`text-h2 ${styles.heading}`}>
          The tools are not the skill.
        </h2>
        <p className={`text-body ${styles.subcopy}`}>
          These are the instruments. The skill is knowing when and when not to
          use them.
        </p>

        <div className={styles.tiers}>
          <div className={styles.tier}>
            <p className={`text-label ${styles.tierLabel}`}>Core</p>
            <p className={styles.tierNote}>
              What the case studies are built with.
            </p>
          </div>

          <div className={`${styles.tier} ${styles.tierSupporting}`}>
            <p className={`text-label ${styles.tierLabel}`}>Also used</p>
            <p className={styles.tierNote}>Familiarity, not the main stack.</p>
          </div>
        </div>

        <div className={styles.grid} data-testid="toolbox-grid">
          {toolboxCategories.map((group) => (
            <article key={group.category} className={styles.card}>
              <h3 className={`text-label ${styles.cardLabel}`}>
                {group.category}
              </h3>
              <div className={styles.tags}>
                {group.items.map((item) => (
                  <TechTag
                    key={item.label}
                    label={item.label}
                    size={item.tier === "supporting" ? "compact" : "default"}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
