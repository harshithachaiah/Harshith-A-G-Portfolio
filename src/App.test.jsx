import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  document.documentElement.setAttribute("data-theme", "dark");
  localStorage.clear();
});

test("renders the hero with name and role", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Harshith Aiyannira Ganesh");
  expect(screen.getAllByText("Software Development Engineer in Test").length).toBeGreaterThan(0);
});

test("primary navigation links point at existing sections", () => {
  render(<App />);
  const nav = screen.getByRole("navigation", { name: "Primary" });
  within(nav)
    .getAllByRole("link")
    .forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      expect(document.getElementById(id)).not.toBeNull();
    });
});

test("theme toggle switches between dark and light", async () => {
  render(<App />);
  const toggle = screen.getByTestId("theme-toggle");
  await userEvent.click(toggle);
  expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  await userEvent.click(toggle);
  expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
});

test("mobile menu button toggles aria-expanded", async () => {
  render(<App />);
  const button = screen.getByRole("button", { name: /open menu/i });
  expect(button).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(button);
  expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute("aria-expanded", "true");
});

test("project links point at real GitHub repos and the prototype is labelled", () => {
  render(<App />);
  expect(screen.getByText("Hack-work prototype")).toBeInTheDocument();
  const gh = screen.getByRole("link", { name: /view on github/i });
  expect(gh).toHaveAttribute("href", "https://github.com/harshithachaiah/bbc-iPlayer-Automation");
  const repoLinks = screen.getAllByRole("link", { name: /github repository/i });
  expect(repoLinks.length).toBeGreaterThan(0);
  repoLinks.forEach((a) => expect(a.getAttribute("href")).toMatch(/^https:\/\/github\.com\/harshithachaiah\//));
});

test("Prakrithi Comforts has a live demo link", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute(
    "href",
    "https://magenta-twilight-6559a5prakrithicomfy.netlify.app"
  );
});

test("external links open safely in a new tab", () => {
  render(<App />);
  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    expect(a.getAttribute("rel")).toContain("noopener");
  });
});

test("BBC is shown as current employment", () => {
  render(<App />);
  expect(screen.getByText("Current")).toBeInTheDocument();
  expect(screen.getByText("November 2025 – Present", { selector: "time" })).toBeInTheDocument();
});
