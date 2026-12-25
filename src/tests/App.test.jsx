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

describe("101 Cafe × atCOURT V2.1 Experience", () => {
  it.each([
    [
      "/",
      "Come for the coffee. Stay for the play.",
      "One O 1 Coffee & atCOURT",
    ],
    ["/coffee", "Pick your glass.", "One O 1 Coffee"],
    ["/courts", "MAKE YOUR NEXT MOVE.", "atCOURT Badminton"],
  ])(
    "renders %s with exact heading, metadata and focused main content",
    (path, heading, title) => {
      renderPage(path);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        heading,
      );
      expect(document.title).toContain(title);
      expect(
        document.querySelector('meta[name="description"]').content,
      ).not.toBe("");
      expect(screen.getByRole("main")).toHaveFocus();
    },
  );

  it("switches hero flavour environments via pagination, arrows and keyboard while keeping the exact H1", async () => {
    const user = userEvent.setup();
    renderPage("/");
    const hero = screen.getByRole("region", {
      name: "Featured One O 1 Coffee beverages",
    });
    expect(within(hero).getByText("Iced Vanilla Latte")).toBeInTheDocument();

    await user.click(
      screen.getByRole("tab", { name: /Orange Coco Coffee/i }),
    );
    expect(within(hero).getByText("Orange Coco Coffee")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Come for the coffee. Stay for the play.",
    );

    await user.click(screen.getByRole("button", { name: "Next flavour" }));
    expect(within(hero).getByText("Banoffee Pie Coffee")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Previous flavour" }));
    expect(within(hero).getByText("Orange Coco Coffee")).toBeInTheDocument();

    hero.focus();
    await user.keyboard("{ArrowLeft}");
    expect(within(hero).getByText("Iced Vanilla Latte")).toBeInTheDocument();
  });

  it("renders the One destination, two rhythms editorial story on Home", () => {
    renderPage("/");
    const story = screen.getByRole("region", {
      name: "One destination, two rhythms",
    });
    expect(within(story).getByText("PAUSE")).toBeInTheDocument();
    expect(within(story).getByText("PLAY")).toBeInTheDocument();
    expect(within(story).getByText("ONE ADDRESS")).toBeInTheDocument();
    expect(
      within(story).getByRole("link", { name: /Explore Café/i }),
    ).toHaveAttribute("href", "/coffee");
    expect(
      within(story).getByRole("link", { name: /Explore Courts/i }),
    ).toHaveAttribute("href", "/courts");
  });

  it("supports adding hero drinks and menu items to the prototype bag drawer", async () => {
    const user = userEvent.setup();
    renderPage("/");

    const hero = screen.getByRole("region", {
      name: "Featured One O 1 Coffee beverages",
    });
    await user.click(within(hero).getByRole("button", { name: /Add to bag/i }));
    expect(
      screen.getByRole("button", { name: "Open order preview bag (1 items)" }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: "Add Chicken Pesto Sourdough to bag",
      }),
    );
    await user.click(
      screen.getByRole("button", { name: "Open order preview bag (2 items)" }),
    );

    const dialog = screen.getByRole("dialog", { name: "Order preview bag" });
    expect(within(dialog).getByText("₹610")).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Prototype order list only/i),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", { name: "Order preview bag" }),
    ).not.toBeInTheDocument();
  });

  it("renders Café Philosophy, Jump to Menu link and all 25 real Hyderabad menu items on /coffee", async () => {
    const user = userEvent.setup();
    renderPage("/coffee");
    expect(
      screen.getByRole("link", { name: /Jump to Menu/i }),
    ).toHaveAttribute("href", "#menu");
    const phil = screen.getByRole("region", { name: "Café philosophy" });
    expect(within(phil).getByText("THE BAR")).toBeInTheDocument();
    expect(within(phil).getByText("THE KITCHEN")).toBeInTheDocument();
    expect(within(phil).getByText("THE PACE")).toBeInTheDocument();

    expect(
      screen.getByText(
        "Sample menu & pricing sourced from public listing — confirm latest in-store.",
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(25);

    await user.click(screen.getByRole("tab", { name: /Hot Coffee/i }));
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByText("Honey Cinnamon Latte")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /All \(25\)/i }));
    expect(screen.getAllByRole("listitem")).toHaveLength(25);
  });

  it("opens the /coffee lookbook lightbox and closes on Escape", async () => {
    const user = userEvent.setup();
    renderPage("/coffee");
    const trigger = screen.getByRole("button", {
      name: /Inspect reference photo 1/i,
    });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByText("REFERENCE PHOTO · NOT OUR VENUE"),
    ).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("renders expanded atCOURT club narrative, honest specs and disabled booking", () => {
    renderPage("/courts");
    const narrative = screen.getByRole("region", { name: "Club narrative" });
    expect(within(narrative).getByText("THE COURTS")).toBeInTheDocument();
    expect(within(narrative).getByText("THE COACHING")).toBeInTheDocument();
    expect(within(narrative).getByText("THE COMMUNITY")).toBeInTheDocument();
    expect(
      within(narrative).getByText("Court count & surface: TBD"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Booking link coming soon/i }),
    ).toBeDisabled();
    expect(screen.getByText("CONCEPT PASS · 00")).toBeInTheDocument();
    expect(screen.getByText("TBD")).toBeInTheDocument();
    expect(screen.getByText("PENDING")).toBeInTheDocument();
    expect(
      screen.getByText("Area map only — venue pin pending."),
    ).toBeInTheDocument();
  });

  it("renders Stay for a second glass atmosphere section with safe official Instagram links", () => {
    renderPage("/");
    expect(
      screen.getByRole("heading", { name: /Stay for a second glass/i }),
    ).toBeInTheDocument();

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

  it("opens the mobile menu, closes with Escape and restores focus", async () => {
    const user = userEvent.setup();
    renderPage("/");
    const toggle = screen.getByRole("button", { name: "Menu", exact: true });
    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("offers recovery link for unknown routes", async () => {
    const user = userEvent.setup();
    renderPage("/missing");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Page not found.",
    );
    await user.click(screen.getByRole("link", { name: /Back to our place/i }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Come for the coffee. Stay for the play.",
    );
  });
});
