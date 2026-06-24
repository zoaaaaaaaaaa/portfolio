import type { Meta, StoryObj } from "@storybook/react-vite";

import { getComponentStoryParameters } from "../../storybook/componentCatalog";
import { Button } from "./Button";

const meta = {
  title: "Components/Actions/Button",
  component: Button,
  parameters: { ...getComponentStoryParameters("button"), layout: "centered" },
  args: {
    children: "View work",
    variant: "primary",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "ghost"],
    },
    href: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Ghost: Story = {
  args: { children: "Get in touch", variant: "ghost" },
};

export const AsLink: Story = {
  args: { children: "Read case study", variant: "ghost", href: "#" },
};

export const Disabled: Story = {
  args: { children: "Unavailable", disabled: true },
};
