import type { Meta, StoryObj } from "@storybook/react-vite";

const colours = [
  "bg-canvas",
  "bg-surface",
  "bg-surface-subtle",
  "bg-surface-strong",
  "bg-border",
  "bg-border-strong",
  "bg-content",
  "bg-content-muted",
  "bg-primary",
  "bg-primary-hover",
  "bg-primary-subtle",
  "bg-backdrop",
  "bg-link",
  "bg-focus-ring",
  "bg-success",
  "bg-warning",
  "bg-danger",
  "bg-info",
  "bg-success-subtle",
  "bg-warning-subtle",
  "bg-danger-subtle",
  "bg-info-subtle",
  "bg-severity-critical",
  "bg-severity-high",
  "bg-severity-medium",
  "bg-severity-low",
  "bg-severity-info",
  "bg-grade-a",
  "bg-grade-b",
  "bg-grade-c",
  "bg-grade-d",
  "bg-grade-e",
  "bg-grade-f",
];

const spacing = ["w-1", "w-2", "w-4", "w-6", "w-8", "w-12", "w-16"];

const radii = ["rounded-sm", "rounded-md", "rounded-lg", "rounded-full"];

const shadows = ["shadow-overlay"];

const textSizes = [
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
];

function ThemePanel({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      data-theme={theme}
      className="bg-canvas text-content font-sans flex flex-col gap-8 p-6"
    >
      <section className="flex flex-col gap-3">
        <h2 className="text-xl">Colours ({theme})</h2>
        <ul className="grid grid-cols-4 gap-3">
          {colours.map((colour) => (
            <li key={colour} className="flex items-center gap-2 text-sm">
              <span
                className={`${colour} border-border h-8 w-8 rounded-md border`}
              />
              {colour.replace("bg-", "")}
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl">Spacing</h2>
        {spacing.map((width) => (
          <div key={width} className="flex items-center gap-2 text-sm">
            <span className={`${width} bg-primary h-3`} />
            {width.replace("w-", "")}
          </div>
        ))}
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl">Radius</h2>
        <div className="flex gap-3">
          {radii.map((radius) => (
            <span
              key={radius}
              className={`${radius} bg-primary text-primary-content p-3 text-sm`}
            >
              {radius.replace("rounded-", "")}
            </span>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl">Shadow</h2>
        <div className="flex gap-3">
          {shadows.map((shadow) => (
            <span
              key={shadow}
              className={`${shadow} bg-surface rounded-md p-3 text-sm`}
            >
              {shadow.replace("shadow-", "")}
            </span>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl">Type</h2>
        {textSizes.map((size) => (
          <p key={size} className={size}>
            {size.replace("text-", "")} The quick brown fox
          </p>
        ))}
        <p className="font-mono text-sm">Monospace: npm run build</p>
      </section>
    </div>
  );
}

function Tokens() {
  return (
    <>
      <ThemePanel theme="light" />
      <ThemePanel theme="dark" />
    </>
  );
}

const meta: Meta<typeof Tokens> = {
  title: "Design system/Tokens",
  component: Tokens,
};
export default meta;

export const Overview: StoryObj<typeof Tokens> = {};
