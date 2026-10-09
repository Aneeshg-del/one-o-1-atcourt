import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

function renderPage(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Essential visitor journeys", () => {
  it.each([
    [
      "/",
      "Come for the coffee. Stay for the play.",
      "One O 1 Coffee & atCOURT",
    ],
    ["/coffee", "A slower kind of good.", "One O 1 Coffee"],
    ["/courts", "MAKE YOUR NEXT MOVE.", "atCOURT Badminton"],
  ])(
    "renders %s with its heading, metadata and focused main content",
    (path, heading, title) => {
      renderPage(path);
      expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(
        heading,
      );
      expect(document.title).toContain(title);
      expect(
        document.querySelector('meta[name="description"]').content,
      ).not.toBe("");
      expect(screen.getByRole("main")).toHaveFocus();
    },
  );

  it("offers two prominent hero links and navigates between both brands", async () => {
    const user = userEvent.setup();
    renderPage();
    expect(
      screen.getByRole("link", { name: "Explore Coffee" }),
    ).toHaveAttribute("href", "/coffee");
    expect(
      screen.getByRole("link", { name: "Explore Courts" }),
    ).toHaveAttribute("href", "/courts");
    await user.click(screen.getByRole("link", { name: "Explore Coffee" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "A slower",
    );
    await user.click(
      screen.getByRole("link", { name: "The courts", exact: true }),
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "MAKE YOUR",
    );
    expect(
      screen.getByRole("link", { name: "The courts", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("opens the menu by keyboard, closes with Escape and returns focus", async () => {
    const user = userEvent.setup();
    renderPage();
    const toggle = screen.getByRole("button", { name: "Menu", exact: true });
    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("closes the menu after route navigation or Find us", async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole("button", { name: "Menu", exact: true }));
    await user.click(
      screen.getByRole("link", { name: "The coffee", exact: true }),
    );
    expect(
      screen.getByRole("button", { name: "Menu", exact: true }),
    ).toHaveAttribute("aria-expanded", "false");
    await user.click(screen.getByRole("button", { name: "Menu", exact: true }));
    await user.click(screen.getByRole("link", { name: "Find us" }));
    expect(
      screen.getByRole("button", { name: "Menu", exact: true }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("visit")).toHaveFocus();
  });

  it("keeps booking disabled and identifies the area-only map", () => {
    renderPage("/courts");
    expect(
      screen.getByRole("button", { name: "Booking link coming soon" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("link", { name: "Plan your game" }),
    ).toHaveAttribute("href", "#booking");
    expect(
      screen.getByText("Area map only — venue pin pending."),
    ).toBeInTheDocument();
  });

  it("labels every reference photo and presents unconfirmed menu categories", () => {
    renderPage("/coffee");
    const figures = screen.getAllByRole("figure");
    figures.forEach((figure) =>
      expect(
        within(figure).getByText("REFERENCE PHOTO · NOT OUR VENUE"),
      ).toBeInTheDocument(),
    );
    expect(
      screen.getAllByText("Menu details awaiting confirmation."),
    ).toHaveLength(3);
    expect(
      screen.getByRole("link", { name: "Discover the menu" }),
    ).toHaveAttribute("href", "#menu");
  });

  it("provides named official Instagram links with safe new-tab behavior", () => {
    renderPage();
    const coffee = screen.getByRole("link", {
      name: "One O 1 Coffee on Instagram (opens in a new tab)",
      exact: true,
    });
    const courts = screen.getByRole("link", {
      name: "atCOURT Badminton on Instagram (opens in a new tab)",
      exact: true,
    });
    expect(coffee).toHaveAttribute(
      "href",
      "https://www.instagram.com/oneo1coffee/",
    );
    expect(courts).toHaveAttribute(
      "href",
      "https://www.instagram.com/atcourt.badminton/",
    );
    for (const link of [coffee, courts]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
      expect(link.getAttribute("rel")).toContain("noreferrer");
    }
  });

  it("offers a recovery link for unknown routes", async () => {
    const user = userEvent.setup();
    renderPage("/missing");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Page not found.",
    );
    await user.click(screen.getByRole("link", { name: "Back to our place" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Come for",
    );
  });
});
