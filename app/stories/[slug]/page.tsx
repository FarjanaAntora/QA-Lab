import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StoryExperience from "@/components/stories/StoryExperience";
import styles from "@/components/stories/stories.module.css";
import {
  getAdjacentStories,
  getProjectStory,
  projectStories,
} from "@/content/stories";
import { getCaseStudyFacts } from "@/content/facts";
import { absoluteUrl } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectStories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getProjectStory(slug);
  const facts = getCaseStudyFacts(slug);

  if (!story) {
    return { title: "Story | Aktia Farjana Antora", robots: { index: false } };
  }

  return {
    title: `${story.shortTitle} · Stories | Aktia Farjana Antora`,
    description:
      facts?.ogDescription ??
      `Temporary storytelling preview for ${story.shortTitle}.`,
    alternates: { canonical: absoluteUrl(`/stories/${slug}`) },
    robots: { index: false, follow: false },
  };
}

export default async function StoryPage({ params }: PageProps) {
  const { slug } = await params;
  const story = getProjectStory(slug);

  if (!story) {
    notFound();
  }

  const { previous, next } = getAdjacentStories(slug);

  return (
    <main className={styles.page}>
      <div className={styles.topNav}>
        <Link href="/stories" className={`text-label ${styles.navLink}`}>
          ← ALL STORIES
        </Link>
        <Link
          href={`/projects/${story.projectSlug}`}
          className={`text-label ${styles.navLink}`}
        >
          CLASSIC CASE STUDY →
        </Link>
      </div>

      <header className={styles.storyHeader}>
        <p className={`text-label ${styles.hubLabel}`}>
          TEMPORARY PREVIEW · STORY 0{story.order}
        </p>
        <h1 className={`text-h1 ${styles.hubTitle}`}>{story.shortTitle}</h1>
        <p className={styles.hubLead}>
          {story.industry} · {story.role}
          {story.status ? ` · ${story.status}` : ""}
        </p>
      </header>

      <StoryExperience story={story} />

      <div className={styles.bottomNav}>
        <Link
          href={`/stories/${previous.slug}`}
          className={`text-label ${styles.navLink}`}
        >
          ← {previous.shortTitle}
        </Link>
        <Link href="/stories" className={`text-label ${styles.navLink}`}>
          ALL STORIES
        </Link>
        <Link
          href={`/stories/${next.slug}`}
          className={`text-label ${styles.navLink}`}
        >
          {next.shortTitle} →
        </Link>
      </div>
    </main>
  );
}
