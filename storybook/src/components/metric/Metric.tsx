import "./Metric.css";

export type MetricProps = {
  /** Headline value, e.g. "~80%" or "Every team". */
  value: string;
  /** Supporting label, e.g. "Write-up time cut". */
  label: string;
};

/**
 * Compact stat card used in case-study headers to surface an outcome at a glance.
 * Display-only: no interactive states.
 */
export function Metric({ value, label }: MetricProps) {
  return (
    <div className="pf-portfolio-metric" data-component="portfolio-metric">
      <span className="pf-portfolio-metric__num">{value}</span>
      <span className="pf-portfolio-metric__label">{label}</span>
    </div>
  );
}
