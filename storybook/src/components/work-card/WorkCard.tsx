import "./WorkCard.css";

export type WorkCardProps = {
  /** Two-digit ordinal shown in the media panel, e.g. "01". */
  index: string;
  /** Eyebrow tag line, e.g. "AI · Product · Solo". */
  tag: string;
  /** Project title (rendered in the display serif). */
  title: string;
  /** One- or two-line project summary. */
  description: string;
  /** Destination for the card link. */
  href?: string;
  /** Call-to-action label shown under the description. */
  ctaLabel?: string;
};

/**
 * Project card used in the portfolio works grid: a media panel with an ordinal,
 * an eyebrow tag, a serif title, a summary, and a call to action.
 */
export function WorkCard({
  index,
  tag,
  title,
  description,
  href = "#",
  ctaLabel = "Read case study →",
}: WorkCardProps) {
  return (
    <a
      className="pf-portfolio-work-card"
      href={href}
      data-component="portfolio-work-card"
    >
      <div className="pf-portfolio-work-card__media">
        <span className="pf-portfolio-work-card__num">{index}</span>
      </div>
      <div className="pf-portfolio-work-card__body">
        <span className="pf-portfolio-work-card__tag">{tag}</span>
        <h3 className="pf-portfolio-work-card__title">{title}</h3>
        <p className="pf-portfolio-work-card__desc">{description}</p>
        <span className="pf-portfolio-work-card__more">{ctaLabel}</span>
      </div>
    </a>
  );
}
