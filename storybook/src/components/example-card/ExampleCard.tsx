import "./ExampleCard.css";

export type ExampleCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  status: "Ready" | "Draft" | "Review";
};

export function ExampleCard({
  eyebrow,
  title,
  description,
  status,
}: ExampleCardProps) {
  return (
    <article className="pf-example-card">
      <div className="pf-example-card__header">
        <p className="pf-example-card__eyebrow">{eyebrow}</p>
        <span className="pf-example-card__status">{status}</span>
      </div>
      <h3 className="pf-example-card__title">{title}</h3>
      <p className="pf-example-card__description">{description}</p>
    </article>
  );
}
