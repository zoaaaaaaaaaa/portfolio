import type { Meta, StoryObj } from "@storybook/react-vite";

import { getComponentStoryParameters } from "../../storybook/componentCatalog";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/Data Display/Work Card",
  component: WorkCard,
  parameters: { ...getComponentStoryParameters("work-card"), layout: "centered" },
  args: {
    index: "01",
    tag: "AI · Product · Solo",
    title: "AI Interview Workbench",
    description:
      "Recording in, structured evaluation out. Designed, built, and shipped solo — now used by every team.",
    href: "#",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Craft: Story = {
  args: {
    index: "04",
    tag: "Craft · iOS · Solo · ~1 day",
    title: "Spellbook",
    description:
      "A pocket spellbook that carried my nephews through their first day in the Wizarding World — in three languages, shipped in a day.",
  },
};
