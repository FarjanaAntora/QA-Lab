import type { ProjectStory, StoryChapter, StoryVisualKind } from "@/content/stories";
import styles from "./stories.module.css";

const MHM_MODULES = ["PIS", "EHR", "BMS", "Appointments"] as const;
const ERP_MODULES = ["Module A", "Module B", "Module C", "Module D", "Module E"] as const;

function IdentityFlow() {
  return (
    <div className={styles.flowMap} aria-label="Conceptual identity flow">
      <p className={styles.visualCaption}>Conceptual system map</p>
      <div className={styles.flowHub}>
        <span className={`text-label ${styles.flowName}`}>UIS</span>
        <span className={styles.flowHint}>Patient identity</span>
      </div>
      <div className={styles.flowBridge} aria-hidden="true">
        <span className={`text-label ${styles.flowHint}`}>External ID</span>
      </div>
      <div className={styles.modules}>
        {MHM_MODULES.map((name) => (
          <div key={name} className={styles.flowNode}>
            <span className={`text-label ${styles.flowName}`}>{name}</span>
          </div>
        ))}
      </div>
      <p className={styles.visualBody}>
        Identity stays in UIS. Other modules reference an External ID. They do
        not copy the record.
      </p>
    </div>
  );
}

function ModuleMap({ story }: { story: ProjectStory }) {
  if (story.slug === "mhm-ehr-qa") return <IdentityFlow />;

  if (story.slug === "enterprise-erp-qa") {
    return (
      <div className={styles.flowMap} aria-label="Conceptual ERP module map">
        <p className={styles.visualCaption}>Conceptual system map</p>
        <p className={styles.visualTitle}>Five modules. Many clients.</p>
        <div className={styles.modules}>
          {ERP_MODULES.map((name, index) => (
            <div key={name} className={styles.flowNode}>
              <span className={`text-label ${styles.flowName}`}>
                {`0${index + 1}`}
              </span>
              <span className={styles.flowHint}>ERP module</span>
            </div>
          ))}
        </div>
        <p className={styles.visualBody}>
          A shared enterprise ERP serving UK and EU clients. Module names are
          withheld; the map is conceptual.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.flowMap} aria-label="Hppy product map">
      <p className={styles.visualCaption}>Product scope</p>
      <p className={styles.visualTitle}>Three AI products. One test plan.</p>
      <div className={styles.modules}>
        {["ClaimReady AI", "Hppy RX", "HppyFx", "Document intelligence"].map(
          (name) => (
            <div key={name} className={styles.flowNode}>
              <span className={`text-label ${styles.flowName}`}>{name}</span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function panelContent(
  kind: StoryVisualKind,
  story: ProjectStory,
  chapter: StoryChapter,
) {
  switch (kind) {
    case "hero-type":
      return (
        <>
          <p className={styles.visualCaption}>{story.industry}</p>
          <p className={styles.visualTitle}>{story.shortTitle}</p>
          <p className={styles.visualBody}>{chapter.body[0]}</p>
        </>
      );
    case "identity-flow":
      return <IdentityFlow />;
    case "module-map":
      return <ModuleMap story={story} />;
    case "approach-list":
      return (
        <>
          <p className={styles.visualCaption}>Investigation</p>
          <p className={styles.visualTitle}>How coverage was designed</p>
          <ul className={styles.approachList}>
            {(chapter.bullets ?? []).slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      );
    case "metrics":
      return (
        <>
          <p className={styles.visualCaption}>Documented outcomes</p>
          <div className={styles.statGrid}>
            {(chapter.stats ?? []).map((stat) => (
              <div key={`${stat.value}-${stat.note}`}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statNote}>{stat.note}</span>
              </div>
            ))}
          </div>
        </>
      );
    case "field-note":
      return (
        <>
          <p className={styles.visualCaption}>Field report</p>
          <p className={styles.visualTitle}>Timezone booking failure</p>
          <p className={styles.visualBody}>
            A VPN alone could not reproduce a US scheduling failure. Root cause:
            Texas vs Bangladesh time-zone handling.
          </p>
        </>
      );
    case "decision":
      return (
        <>
          <p className={styles.visualCaption}>Decision frame</p>
          <p className={styles.visualTitle}>What correct means</p>
          <p className={styles.visualBody}>
            Formulas are computed ground truth. Semantic AI checks need a
            different gate. Human verification stays in the loop.
          </p>
        </>
      );
    case "stack":
      return (
        <>
          <p className={styles.visualCaption}>Supported stack</p>
          <p className={styles.visualTitle}>What the work used</p>
          <ul className={styles.stackList}>
            {story.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </>
      );
    case "takeaway":
      return (
        <>
          <p className={styles.visualCaption}>Takeaway</p>
          <p className={styles.visualTitle}>{chapter.body[0]}</p>
          {chapter.body[1] ? (
            <p className={styles.visualBody}>{chapter.body[1]}</p>
          ) : null}
        </>
      );
    default:
      return null;
  }
}

export default function StoryVisual({
  story,
  chapter,
  active,
  variant = "stage",
}: {
  story: ProjectStory;
  chapter: StoryChapter;
  active: boolean;
  variant?: "stage" | "inline";
}) {
  const content = panelContent(chapter.visual, story, chapter);

  if (variant === "inline") {
    return <div className={styles.mobileVisual}>{content}</div>;
  }

  return (
    <div
      className={`${styles.visualPanel} ${active ? styles.visualPanelActive : ""}`}
      aria-hidden={!active}
    >
      {content}
    </div>
  );
}
