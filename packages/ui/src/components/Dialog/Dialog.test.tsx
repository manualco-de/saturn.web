import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Dialog } from "./Dialog";

describe("Dialog", () => {
  it("is named by its title when open", () => {
    render(
      <Dialog open onClose={() => {}} title="Delete this site?">
        Body
      </Dialog>,
    );
    expect(
      screen.getByRole("dialog", { name: "Delete this site?" }),
    ).toBeInTheDocument();
  });

  it("is absent when not open", () => {
    render(
      <Dialog open={false} onClose={() => {}} title="Delete this site?">
        Body
      </Dialog>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("calls onClose when Escape cancels the dialog", () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Delete this site?">
        Body
      </Dialog>,
    );
    // The browser turns Escape into a cancel event; jsdom has no key handling for it.
    fireEvent(screen.getByRole("dialog"), new Event("cancel"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("calls onClose when the backdrop is clicked", () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Delete this site?">
        Body
      </Dialog>,
    );
    fireEvent.click(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("renders its actions", () => {
    render(
      <Dialog
        open
        onClose={() => {}}
        title="Delete this site?"
        actions={<button>Delete</button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });
});
