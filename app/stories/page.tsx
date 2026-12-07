import type { Metadata } from "next";
import Link from "next/link";
import { projectStories } from "@/content/stories";
import { absoluteUrl } from "@/lib/site";
import styles from "@/components/stories/stories.module.css";

export const metadata: Metadata = {
  title: "THE STORIES BEHIND THE SYSTEMS | Aktia Farjana Antora",
  description:
    "Temporary preview: immersive chapter-based storytelling for Memorial Houston Medical, Enterprise ERP QA, and Hppy AI.",
  alternates: { canonical: absoluteUrl("/stories") },
  robots: { index: false, follow: false },
};

export default function StoriesHubPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hub}>
        <p className={`text-label ${styles.hubLabel}`}>TEMPORARY PREVIEW</p>
        <h1 className={`text-h1 ${styles.hubTitle}`}>
          THE STORIES BEHIND THE SYSTEMS
        </h1>
        <p className={styles.hubLead}>
          Scroll through each system as a sequence of chapters: context,
          challenge, investigation, evidence, and takeaway. This preview lives
          under <code>/stories</code> and does not replace the live case-study
          pages.
        </p>

        <div className={styles.hubGrid}>
          {projectStories.map((story) => (
            <Link
              key={story.slug}
              href={`/stories/${story.slug}`}
              className={styles.hubCard}
            >
              <span className={`text-label ${styles.hubCardOrder}`}>
                Story 0{story.order}
              </span>
              <h2 className={`text-h3 ${styles.hubCardTitle}`}>
                {story.shortTitle}
              </h2>
              <p className={styles.hubCardMeta}>
                {story.industry} · {story.role}
              </p>
              <span className={`text-label ${styles.hubCardCta}`}>
                ENTER THE STORY →
              </span>
            </Link>
          ))}
        </div>

        <p className={styles.hubNote}>
          Classic case studies remain at{" "}
          <Link href="/#projects" className={styles.navLink}>
            /#projects
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
