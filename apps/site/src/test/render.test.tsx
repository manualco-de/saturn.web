import { screen } from "@testing-library/react";
import { useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "./render";

const CurrentPath = () => <p>{useLocation().pathname}</p>;

describe("renderWithProviders", () => {
  it("renders the UI at the given route", () => {
    renderWithProviders(<CurrentPath />, { route: "/targets" });

    expect(screen.getByText("/targets")).toBeInTheDocument();
  });
});
