import { useEffect, useMemo, useState, type CSSProperties } from "react";

import { storybookCopy } from "../_shared/copy";
import { tokenCatalog } from "../_shared/tokenData";

type ResolvedTokenMap = Record<string, string>;

type SpacingRole = {
  label: string;
  token: string;
  guidance: string;
};

type SpacingSection = {
  title: string;
  summary: string;
  roles: SpacingRole[];
};

const spacingGuides = storybookCopy.spacingGuides;
const tokenByName = new Map(tokenCatalog.map((token) => [token.name, token]));

const sections = spacingGuides.sections as SpacingSection[];
const allSpacingTokenNames = Array.from(
  new Set(sections.flatMap((section) => section.roles.map((role) => role.token))),
);

function useResolvedTokens(tokens: string[]): ResolvedTokenMap {
  const [resolvedTokens, setResolvedTokens] = useState<ResolvedTokenMap>({});

  useEffect(() => {
    const styles = window.getComputedStyle(document.documentElement);
    const nextResolvedTokens = Object.fromEntries(
      tokens.map((token) => [token, styles.getPropertyValue(token).trim()]),
    );
    setResolvedTokens(nextResolvedTokens);
  }, [tokens]);

  return resolvedTokens;
}

function getAuthoredValue(tokenName: string): string {
  return tokenByName.get(tokenName)?.value ?? spacingGuides.unknownValue;
}

function SpacingTokenMeta({
  token,
  resolvedTokens,
}: {
  token: string;
  resolvedTokens: ResolvedTokenMap;
}) {
  return (
    <dl className="pf-spacing-token-meta">
      <div>
        <dt>{spacingGuides.tokenLabel}</dt>
        <dd>
          <code>{token}</code>
        </dd>
      </div>
      <div>
        <dt>{spacingGuides.valueLabel}</dt>
        <dd>
          <code>{getAuthoredValue(token)}</code>
        </dd>
      </div>
      <div>
        <dt>{spacingGuides.resolvedLabel}</dt>
        <dd>
          <code>{resolvedTokens[token]}</code>
        </dd>
      </div>
    </dl>
  );
}

function SpacingCard({
  role,
  resolvedTokens,
}: {
  role: SpacingRole;
  resolvedTokens: ResolvedTokenMap;
}) {
  const spacingStyle = {
    "--pf-space-guide-size": `var(${role.token})`,
  } as CSSProperties;

  return (
    <article className="pf-spacing-card">
      <div className="pf-spacing-card__visual" style={spacingStyle}>
        <div className="pf-spacing-card__track">
          <span
            aria-label={role.label}
            className="pf-spacing-card__bar"
            data-zero={role.token === "--pf-sys-spacing-none" ? "true" : undefined}
          />
        </div>
        <code>{resolvedTokens[role.token]}</code>
      </div>

      <div className="pf-spacing-card__content">
        <h3 className="pf-spacing-card__title">{role.label}</h3>
        <div className="pf-guide-usage">
          <span>{spacingGuides.usageLabel}</span>
          <p>{role.guidance}</p>
        </div>
        <SpacingTokenMeta resolvedTokens={resolvedTokens} token={role.token} />
      </div>
    </article>
  );
}

export function SpacingGuides() {
  const resolvedTokens = useResolvedTokens(allSpacingTokenNames);
  const tokenCounts = useMemo(
    () => ({
      roles: sections.reduce((count, section) => count + section.roles.length, 0),
      groups: sections.length,
      rules: spacingGuides.rules.length,
    }),
    [],
  );

  return (
    <main className="pf-story-shell">
      <div className="pf-story-stack">
        <header className="pf-story-header">
          <div className="pf-story-eyebrow">{spacingGuides.eyebrow}</div>
          <h1 className="pf-story-title">{spacingGuides.title}</h1>
          <p className="pf-story-lead">{spacingGuides.lead}</p>
        </header>

        <section aria-label={spacingGuides.rulesTitle} className="pf-meta-grid">
          <div className="pf-meta-card">
            <span className="pf-meta-card__label">{spacingGuides.spacingTitle}</span>
            <strong className="pf-meta-card__value">{tokenCounts.roles}</strong>
          </div>
          <div className="pf-meta-card">
            <span className="pf-meta-card__label">{spacingGuides.groupTitle}</span>
            <strong className="pf-meta-card__value">{tokenCounts.groups}</strong>
          </div>
          <div className="pf-meta-card">
            <span className="pf-meta-card__label">{spacingGuides.rulesTitle}</span>
            <strong className="pf-meta-card__value">{tokenCounts.rules}</strong>
          </div>
        </section>

        <section className="pf-panel">
          <h2 className="pf-panel__heading">{spacingGuides.rulesTitle}</h2>
          <ul className="pf-governance-list">
            {spacingGuides.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>

        <section className="pf-token-section">
          <header>
            <h2 className="pf-token-section__title">{spacingGuides.spacingTitle}</h2>
          </header>

          {sections.map((section) => (
            <section className="pf-panel" key={section.title}>
              <div>
                <h3 className="pf-panel__heading">{section.title}</h3>
                <p className="pf-panel__body">{section.summary}</p>
              </div>

              <div className="pf-spacing-grid">
                {section.roles.map((role) => (
                  <SpacingCard key={role.token} resolvedTokens={resolvedTokens} role={role} />
                ))}
              </div>
            </section>
          ))}
        </section>
      </div>
    </main>
  );
}
