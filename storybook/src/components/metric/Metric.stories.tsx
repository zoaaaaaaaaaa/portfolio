import type { Meta, StoryObj } from "@storybook/react-vite";

import { getComponentStoryParameters } from "../../storybook/componentCatalog";
import { Metric } from "./Metric";

const meta = {
  title: "Components/Data Display/Metric",
  component: Metric,
  parameters: { ...getComponentStoryParameters("metric"), layout: "centered" },
  args: {
    value: "~80%",
    label: "Write-up time cut",
  },
} satisfies Meta<typeof Metric>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Textual: Story = {
  args: { value: "Every team", label: "Adoption" },
};
