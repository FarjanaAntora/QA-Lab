import type { StoryChapter } from "@/content/stories";
import styles from "./stories.module.css";

export default function ChapterRail({
  chapters,
  activeId,
}: {
  chapters: StoryChapter[];
  activeId: string;
}) {
  return (
    <nav className={styles.rail} aria-label="Story chapters">
      {chapters.map((chapter) => {
        const active = chapter.id === activeId;
        return (
          <a
            key={chapter.id}
            href={`#chapter-${chapter.number}`}
            className={`${styles.railLink} ${active ? styles.railLinkActive : ""}`}
            aria-current={active ? "true" : undefined}
          >
            <span>{chapter.number}</span>
            <span>{chapter.title.replace(/^The /, "")}</span>
          </a>
        );
      })}
    </nav>
  );
}
