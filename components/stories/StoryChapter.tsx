import ScrollReveal from "@/components/ui/ScrollReveal";
import StoryVisual from "@/components/stories/StoryVisual";
import type { ProjectStory, StoryChapter as Chapter } from "@/content/stories";
import styles from "./stories.module.css";

export default function StoryChapterBlock({
  story,
  chapter,
}: {
  story: ProjectStory;
  chapter: Chapter;
}) {
  return (
    <article
      id={`chapter-${chapter.number}`}
      className={styles.chapter}
      data-chapter={chapter.id}
      data-testid={`story-chapter-${chapter.number}`}
    >
      <StoryVisual
        story={story}
        chapter={chapter}
        active
        variant="inline"
      />
      <ScrollReveal>
        <p className={`text-label ${styles.chapterKicker}`}>
          Chapter {chapter.number}
          {chapter.kicker ? ` · ${chapter.kicker}` : ""}
        </p>
        <h2 className={`text-h2 ${styles.chapterTitle}`}>{chapter.title}</h2>
        <div className={styles.chapterBody}>
          {chapter.body.filter(Boolean).map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          {chapter.bullets && chapter.bullets.length > 0 ? (
            <ul className={styles.chapterBullets}>
              {chapter.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {chapter.stats && chapter.stats.length > 0 ? (
            <div className={styles.statGrid} aria-label="Chapter metrics">
              {chapter.stats.map((stat) => (
                <div key={`${stat.value}-${stat.note}`}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statNote}>{stat.note}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </ScrollReveal>
    </article>
  );
}
