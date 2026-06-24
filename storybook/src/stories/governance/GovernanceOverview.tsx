import { storybookCopy } from "../_shared/copy";

function GovernancePanel({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="pf-panel">
      <h2 className="pf-panel__heading">{title}</h2>
      <ul className="pf-governance-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function GovernanceOverview() {
  return (
    <main className="pf-story-shell">
      <div className="pf-story-stack">
        <header className="pf-story-header">
          <div className="pf-story-eyebrow">{storybookCopy.governance.eyebrow}</div>
          <h1 className="pf-story-title">{storybookCopy.governance.title}</h1>
          <p className="pf-story-lead">{storybookCopy.governance.lead}</p>
        </header>

        <GovernancePanel
          items={storybookCopy.governance.findings}
          title={storybookCopy.governance.findingsTitle}
        />
        <GovernancePanel
          items={storybookCopy.governance.workflow}
          title={storybookCopy.governance.workflowTitle}
        />
        <GovernancePanel
          items={storybookCopy.governance.folders}
          title={storybookCopy.governance.architectureTitle}
        />
      </div>
    </main>
  );
}
