import { cn } from "../../lib/cn";

export type NavItemClassOptions = {
  current?: boolean;
};

const base =
  "flex h-8 items-center rounded-md px-2 text-base text-content " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

// ui cannot import the router, so the site applies these classes to its own links.
export function navItemClasses({
  current = false,
}: NavItemClassOptions = {}): string {
  return cn(
    base,
    current ? "bg-primary-subtle font-medium" : "hover:bg-surface-subtle",
  );
}
