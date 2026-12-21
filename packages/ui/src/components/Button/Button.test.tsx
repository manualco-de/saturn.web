import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { buttonClasses } from "./buttonClasses";

describe("Button", () => {
  it("is disabled, busy and shows a status while loading", () => {
    render(<Button loading>Save</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("is not busy and has no status when idle", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-busy");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it.each([{ disabled: true }, { loading: true }])(
    "does not call onClick with %o",
    (props) => {
      const onClick = vi.fn();
      render(
        <Button onClick={onClick} {...props}>
          Save
        </Button>,
      );
      fireEvent.click(screen.getByRole("button"));
      expect(onClick).not.toHaveBeenCalled();
    },
  );

  it("defaults the type to button", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("allows the type to be overridden", () => {
    render(<Button type="submit">Save</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("gives the lg size classes that differ from md", () => {
    expect(buttonClasses({ size: "lg" })).not.toBe(
      buttonClasses({ size: "md" }),
    );
  });

  it.each(["primary", "secondary", "danger", "ghost"] as const)(
    "uses the same classes as buttonClasses for %s at every size",
    (variant) => {
      for (const size of ["sm", "md", "lg"] as const) {
        const { unmount } = render(
          <Button variant={variant} size={size}>
            Go
          </Button>,
        );
        expect(screen.getByRole("button").className).toBe(
          buttonClasses({ variant, size }),
        );
        unmount();
      }
    },
  );
});
