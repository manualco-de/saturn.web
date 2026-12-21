import { Logo } from "@saturn/ui";
import { Link } from "react-router-dom";

export function BrandLink() {
  return (
    <Link to="/" aria-label="Saturn home">
      <Logo />
    </Link>
  );
}
