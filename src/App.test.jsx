import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it } from "vitest";
import App from "./App.jsx";

let container;
let root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  window.localStorage.clear();
});

const render = () => {
  root = createRoot(container);
  act(() => root.render(<App />));
};

// Main renders the whole tree immediately and merely hides it behind the splash
// screen, so everything asserted below is present on the first paint — no
// timers to wait out.

it("mounts the full page without crashing", () => {
  render();

  expect(container.querySelector("header")).toBeTruthy();
  expect(container.textContent).toContain("Hi all, I'm David");
  expect(container.querySelectorAll("h1").length).toBeGreaterThan(0);
});

it("exposes the nav toggle as a collapsed disclosure button", () => {
  render();

  // Regression guard: this was a display:none checkbox, which is neither
  // focusable nor present in the accessibility tree.
  const toggle = container.querySelector(".menu-icon");
  expect(toggle.tagName).toBe("BUTTON");
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(toggle.getAttribute("aria-controls")).toBe("main-menu");
  expect(container.querySelector("#main-menu")).toBeTruthy();
});

it("gives the theme toggle an accessible name", () => {
  render();

  const themeToggle = container.querySelector(".switch input");
  expect(themeToggle.getAttribute("aria-label")).toBeTruthy();
  expect(
    container.querySelector(".switch .emoji").getAttribute("aria-hidden"),
  ).toBe("true");
});

it("has one h1 and never skips a heading level", () => {
  render();

  const levels = [...container.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((el) =>
    Number(el.tagName[1]),
  );
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  levels.forEach((level, i) => {
    if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1);
  });
});

it("offers landmarks and a skip link that reaches the content", () => {
  render();

  expect(container.querySelector("header nav #main-menu")).toBeTruthy();
  expect(container.querySelector("footer")).toBeTruthy();
  const target = container.querySelector(".skip-link").getAttribute("href");
  expect(container.querySelector(target).tagName).toBe("MAIN");
});

it("names every link and button, and points links somewhere real", () => {
  render();

  for (const el of container.querySelectorAll("a, button")) {
    expect(el.getAttribute("aria-label") || el.textContent.trim()).toBeTruthy();
    expect(el.getAttribute("href") ?? "").not.toContain("undefined");
  }
  // "GitHub" or "Certification" alone says nothing in a list of links.
  const cardLinks = [
    ...container.querySelectorAll("a.project-tag, a.certificate-tag"),
  ].map((el) => el.getAttribute("aria-label"));
  expect(cardLinks.length).toBeGreaterThan(0);
  expect(new Set(cardLinks).size).toBe(cardLinks.length);
});

it("pauses every animation from any one control", () => {
  render();

  const labels = () =>
    [...container.querySelectorAll(".lottie-control")].map((el) =>
      el.getAttribute("aria-label"),
    );
  expect(labels().length).toBeGreaterThan(0);
  expect(new Set(labels())).toEqual(new Set(["Pause animations"]));

  act(() => container.querySelector(".lottie-control").click());
  expect(new Set(labels())).toEqual(new Set(["Play animations"]));
});

it("opens every social link safely", () => {
  render();

  const links = [...container.querySelectorAll(".social-media-div a")];
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    // rel is the one that matters: target=_blank without it hands the opened
    // page a window.opener reference back to this one.
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("aria-label")).toBeTruthy();
  }
});
