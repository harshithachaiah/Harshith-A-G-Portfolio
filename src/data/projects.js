/**
 * Featured projects get a large card; the rest appear in the "More on GitHub" grid.
 * Only real, public URLs are listed. No screenshots or demo URLs are invented.
 */
const GH = "https://github.com/harshithachaiah";
const NOT_BBC = "Personal project. Not affiliated with or endorsed by the BBC, and contains no BBC source code.";

export const featuredProjects = [
  {
    id: "tv-games",
    title: "TV Games Experience",
    label: "Hack-work prototype",
    note: "Built during an engineering hack-work initiative. Not a production BBC iPlayer feature. No BBC source code or assets are shown.",
    visual: "tv",
    description:
      "A React-based prototype games section for a BBC iPlayer-inspired connected TV application, designed around a TV remote.",
    features: [
      "TV remote-friendly navigation",
      "Interactive game selection",
      "Focus-based navigation",
      "Responsive TV-oriented UI",
      "Multiple casual games",
    ],
    extra: ["Tic-Tac-Toe", "Higher or Lower", "Memory Match", "Would You Rather", "Snake"],
    extraLabel: "Games explored",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    id: "iplayer-automation",
    title: "iPlayer Web Test Automation",
    label: "Personal project",
    note: NOT_BBC,
    visual: "test",
    checks: ["Account selection", "Authenticated session reuse", "Test / Live environments", "HTML reporting"],
    description:
      "A Playwright end-to-end framework for the public BBC iPlayer website, built to practise maintainable automation design.",
    features: [
      "Page Object Model for reusable interactions and locators",
      "Saved authentication state reused across tests",
      "Environment switching between Test and Live",
      "Headed, UI-mode and HTML report scripts",
    ],
    stack: ["Playwright", "JavaScript", "Node.js", "Page Object Model"],
    github: `${GH}/bbc-iPlayer-Automation`,
  },
  {
    id: "prakrithi",
    title: "Prakrithi Comforts Website",
    label: "Web project",
    visual: "web",
    description:
      "A modern hospitality website for a lodge-style accommodation experience in Coorg, India.",
    features: [
      "Responsive web design",
      "Attractive property presentation",
      "Modern UI/UX",
      "Accommodation information",
      "Mobile-friendly browsing",
    ],
    stack: ["Responsive Web Design", "UI/UX"],
    demo: "https://magenta-twilight-6559a5prakrithicomfy.netlify.app",
    // Repository is not publicly visible yet. Add `github` here once it is public.
  },
];

export const moreProjects = [
  {
    title: "iPlayer BDD Automation",
    text: "Playwright with Cucumber and Page Objects, written to strengthen BDD practice.",
    stack: ["Playwright", "Cucumber", "JavaScript"],
    url: `${GH}/bbc-iplayer-automation-bdd`,
    note: "Personal project",
  },
  {
    title: "Sport Article Comments Suite",
    text: "Gherkin scenarios testing comments on BBC Sport articles, with HTML reports and .env credentials.",
    stack: ["Playwright", "Cucumber", "JavaScript"],
    url: `${GH}/bbc-sport-comments`,
    note: "Technical assessment",
  },
  {
    title: "iGSE Energy Tool",
    text: "Web interface and REST API for paying energy bills and opening up consumption data.",
    stack: ["React", "Node.js", "MongoDB"],
    url: `${GH}/IGSE-`,
    note: "MSc coursework",
  },
  {
    title: "Group Allocation System",
    text: "Web app that allocates students, topics and supervisors into groups.",
    stack: ["JavaScript", "Client / Server"],
    url: `${GH}/Group-Allocation-System`,
    note: "MSc project",
  },
  {
    title: "SafeGuardMe",
    text: "Mobile app built for a technical assessment.",
    stack: ["React Native", "JavaScript"],
    url: `${GH}/SafeGaurdMe`,
    note: "Technical assessment",
  },
  {
    title: "SpatialX REST API",
    text: "A small REST API built with Flask.",
    stack: ["Python", "Flask", "REST API"],
    url: `${GH}/SpatialX-Tech`,
  },
  {
    title: "Calculator Unit Tests",
    text: "Unit tests for a calculator component written with NUnit.",
    stack: ["C#", "NUnit"],
    url: `${GH}/Calculator_Unit_Tests`,
  },
  {
    title: "Cypress Project",
    text: "UI test automation with Cypress.",
    stack: ["Cypress", "JavaScript"],
    url: `${GH}/CypressProject`,
  },
  {
    title: "UK Vehicle Registration Generator",
    text: "Generates UK-format vehicle registration numbers from CSV vehicle data.",
    stack: ["Java"],
    url: `${GH}/DVLA-Vehicle-Registration_UK-`,
  },
  {
    title: "Selenium POM & Data-Driven Frameworks",
    text: "Early Selenium frameworks from 2018 using Page Object Model and data-driven design.",
    stack: ["Java", "Selenium"],
    url: `${GH}/POMframework`,
  },
];
