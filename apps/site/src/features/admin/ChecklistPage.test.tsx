import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { mockUser } from "../../mocks/handlers/auth";
import {
  disabledCheck,
  draftCheck,
  enabledCheck,
  mockChecks,
} from "../../mocks/handlers/admin";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { ChecklistPage } from "./ChecklistPage";
import { RequireAdmin } from "./RequireAdmin";

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route element={<RequireAdmin />}>
        <Route path="/admin/checks" element={<ChecklistPage />} />
      </Route>
    </Routes>,
    { route: "/admin/checks" },
  );

const signInAs = (isAdmin: boolean) =>
  server.use(
    http.get("/api/auth/me", () =>
      HttpResponse.json({ ...mockUser, is_admin: isAdmin }),
    ),
  );

const rowFor = (title: string) =>
  screen.getByRole("row", { name: new RegExp(title) });
const switchFor = (title: string) =>
  within(rowFor(title)).getByRole("switch", { name: title });

describe("ChecklistPage", () => {
  it("shows one row per check with its severity tag and status badge", async () => {
    signInAs(true);
    renderPage();
    await screen.findByText(enabledCheck.title);

    expect(screen.getAllByRole("row")).toHaveLength(mockChecks.length + 1);
    const row = rowFor(disabledCheck.title);
    expect(within(row).getByText("High")).toBeVisible();
    expect(within(row).getByText("disabled")).toBeVisible();
    expect(screen.getByText("1 enabled, 1 disabled, 1 draft")).toBeVisible();
  });

  it("shows the not-found view to a non-admin without requesting checks", async () => {
    signInAs(false);
    const requested = vi.fn();
    server.use(
      http.get("/api/admin/checks", () => {
        requested();
        return HttpResponse.json([]);
      }),
    );
    renderPage();

    expect(
      await screen.findByRole("heading", {
        name: "We could not find that page",
      }),
    ).toBeVisible();
    expect(requested).not.toHaveBeenCalled();
  });

  it("switches a disabled check on immediately and sends enabled", async () => {
    signInAs(true);
    const sent = vi.fn();
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    server.use(
      http.patch("/api/admin/checks/:key", async ({ params, request }) => {
        sent(params.key, await request.json());
        await gate;
        return HttpResponse.json({ ...disabledCheck, status: "enabled" });
      }),
    );
    renderPage();
    await screen.findByText(disabledCheck.title);
    expect(switchFor(disabledCheck.title)).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await userEvent.click(switchFor(disabledCheck.title));

    expect(switchFor(disabledCheck.title)).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await waitFor(() =>
      expect(sent).toHaveBeenCalledWith(disabledCheck.key, {
        status: "enabled",
      }),
    );
    release();
  });

  it("sends disabled when an enabled check is switched off", async () => {
    signInAs(true);
    const sent = vi.fn();
    server.use(
      http.patch("/api/admin/checks/:key", async ({ request }) => {
        sent(await request.json());
        return HttpResponse.json(enabledCheck);
      }),
    );
    renderPage();
    await screen.findByText(enabledCheck.title);

    await userEvent.click(switchFor(enabledCheck.title));

    await waitFor(() =>
      expect(sent).toHaveBeenCalledWith({ status: "disabled" }),
    );
  });

  it("shows a draft check as off and enables it on switch", async () => {
    signInAs(true);
    const sent = vi.fn();
    server.use(
      http.patch("/api/admin/checks/:key", async ({ request }) => {
        sent(await request.json());
        return HttpResponse.json(draftCheck);
      }),
    );
    renderPage();
    await screen.findByText(draftCheck.title);
    expect(switchFor(draftCheck.title)).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await userEvent.click(switchFor(draftCheck.title));

    await waitFor(() =>
      expect(sent).toHaveBeenCalledWith({ status: "enabled" }),
    );
  });

  it("rolls the switch back and names the check when the update fails", async () => {
    signInAs(true);
    server.use(
      http.patch("/api/admin/checks/:key", () =>
        HttpResponse.json(
          { error: { code: "server_error", message: "Boom.", fields: null } },
          { status: 500 },
        ),
      ),
    );
    renderPage();
    await screen.findByText(disabledCheck.title);

    await userEvent.click(switchFor(disabledCheck.title));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      `Could not update ${disabledCheck.title}.`,
    );
    expect(switchFor(disabledCheck.title)).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });
});
