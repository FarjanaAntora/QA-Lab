"use client";

import { useEffect, useState } from "react";
import ChapterRail from "@/components/stories/ChapterRail";
import StoryChapterBlock from "@/components/stories/StoryChapter";
import StoryVisual from "@/components/stories/StoryVisual";
import type { ProjectStory } from "@/content/stories";
import styles from "./stories.module.css";

export default function StoryExperience({ story }: { story: ProjectStory }) {
  const [activeId, setActiveId] = useState(story.chapters[0]?.id ?? "intro");

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-chapter]"),
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );
        const next = visible[0]?.target.getAttribute("data-chapter");
        if (next) setActiveId(next);
      },
      {
        root: null,
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [story.slug]);

  const activeChapter =
    story.chapters.find((chapter) => chapter.id === activeId) ??
    story.chapters[0]!;

  return (
    <div className={styles.experience} data-testid="story-experience">
      <div className={styles.layout}>
        <aside className={styles.visualColumn}>
          <ChapterRail chapters={story.chapters} activeId={activeId} />
          <div className={styles.visualStage} aria-hidden="true">
            {story.chapters.map((chapter) => (
              <StoryVisual
                key={chapter.id}
                story={story}
                chapter={chapter}
                active={chapter.id === activeChapter.id}
              />
            ))}
          </div>
        </aside>
        <div className={styles.chapters}>
          <div className={styles.mobileRail}>
            <ChapterRail chapters={story.chapters} activeId={activeId} />
          </div>
          {story.chapters.map((chapter) => (
            <StoryChapterBlock
              key={chapter.id}
              story={story}
              chapter={chapter}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
