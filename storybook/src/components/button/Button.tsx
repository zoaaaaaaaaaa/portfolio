import "./Button.css";
import type { MouseEventHandler, ReactNode } from "react";

export type ButtonVariant = "primary" | "ghost";

export type ButtonProps = {
  /** Button label content. */
  children: ReactNode;
  /** Visual style. `primary` is the solid inverse fill; `ghost` is the hairline outline. */
  variant?: ButtonVariant;
  /** When set, the button renders as an anchor for navigation. */
  href?: string;
  /** Click handler for the button form of the control. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Disables the button form of the control. */
  disabled?: boolean;
};

/**
 * Pill action used across the portfolio for primary and secondary calls to action.
 * Renders an `<a>` when `href` is provided, otherwise a `<button>`.
 */
export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  disabled,
}: ButtonProps) {
  const className = `pf-portfolio-button pf-portfolio-button--${variant}`;

  if (href) {
    return (
      <a
        className={className}
        href={href}
        data-component="portfolio-button"
        data-variant={variant}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={className}
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-component="portfolio-button"
      data-variant={variant}
    >
      {children}
    </button>
  );
}
