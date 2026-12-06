import FocalProjects from "@/components/sections/FocalProjects";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <ScrollReveal>
          <SectionLabel number="04" title="PROJECTS" />

          <h2 className={`text-h2 ${styles.heading}`}>Work worth showing.</h2>
          <p className={`text-body ${styles.subcopy}`}>
            Case studies, not repository lists.
          </p>

          <blockquote className={styles.framing}>
            <p>
              Different systems. Different risks. Different outcomes. I&apos;ve
              found 3 bugs in a test that took 160 hours to build, 60 in one
              that took 2, and 2,000+ across five ERP modules. The numbers
              aren&apos;t contradictory. They&apos;re context. My job is not to
              make the bug count bigger. It&apos;s to make the risk smaller.
            </p>
          </blockquote>
        </ScrollReveal>

        <FocalProjects />
      </div>
    </section>
  );
}
