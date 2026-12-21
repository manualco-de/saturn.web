import { ThemeToggle } from "@saturn/ui";
import { Link } from "react-router-dom";
import { useTheme } from "./useTheme";

export function SiteFooter() {
  const { theme, chooseTheme } = useTheme();

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="flex flex-col gap-1">
        <nav aria-label="Legal" className="flex gap-4">
          <Link to="/terms">Terms</Link>
          <Link to="/abuse">Report abuse</Link>
        </nav>
        <p>Saturn is an automated scanner, not a penetration test.</p>
      </div>
      <ThemeToggle value={theme} onChange={chooseTheme} />
    </div>
  );
}
