import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// jsdom has no layout/scroll engine. Supply only the browser APIs the app needs.
Object.defineProperty(window, "matchMedia", {
  value: vi.fn((query) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })),
});
window.scrollTo = vi.fn();
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);
beforeEach(() => {
  document.head.innerHTML = '<meta name="description" content="">';
});
afterEach(cleanup);
