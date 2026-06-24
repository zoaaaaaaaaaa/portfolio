import type { Meta, StoryObj } from "@storybook/react-vite";

import "./TemplateFoundation.css";

function TemplateFoundation() {
  const swatches = [
    {
      label: "Primary",
      token: "--pf-sys-color-primary",
    },
    {
      label: "Surface",
      token: "--pf-sys-color-surface",
    },
    {
      label: "Outline",
      token: "--pf-sys-color-outline",
    },
  ];

  return (
    <section className="pf-foundation">
      <header className="pf-foundation__header">
        <p>Foundation</p>
        <h2>Template Tokens</h2>
      </header>
      <div className="pf-foundation__grid">
        {swatches.map((swatch) => (
          <article className="pf-foundation__swatch" key={swatch.token}>
            <span
              className="pf-foundation__color"
              style={{ background: `var(${swatch.token})` }}
            />
            <div>
              <strong>{swatch.label}</strong>
              <code>{swatch.token}</code>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const meta = {
  title: "Foundations/Template Tokens",
  component: TemplateFoundation,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof TemplateFoundation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
