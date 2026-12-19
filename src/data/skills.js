/**
 * level: "established" = used in professional work
 *        "learning"    = currently learning or exploring
 */
const est = (name) => ({ name, level: "established" });
const learn = (name) => ({ name, level: "learning" });

export const skillCategories = [
  {
    id: "languages",
    label: "Languages",
    blurb: "Languages used to build tests, tooling and small applications.",
    items: [est("Java"), est("JavaScript"), est("TypeScript"), est("C#"), est("SQL"), learn("Rust")],
  },
  {
    id: "testing",
    label: "Automation & Testing",
    blurb: "From exploratory sessions to automated UI and API checks.",
    items: [
      est("Playwright"),
      est("Selenium WebDriver"),
      est("TestNG"),
      est("BDD"),
      est("API Testing"),
      est("Integration Testing"),
      est("Regression Testing"),
      est("Exploratory Testing"),
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Building interactive interfaces, including this site.",
    items: [est("React"), est("HTML"), est("CSS"), est("JavaScript"), est("TypeScript")],
  },
  {
    id: "cloud",
    label: "Cloud & Observability",
    blurb: "Understanding how applications behave in the real world.",
    items: [
      est("AWS CloudWatch"),
      est("Application Logs"),
      est("Telemetry"),
      est("Performance Monitoring"),
    ],
  },
  {
    id: "tools",
    label: "Dev Tools",
    blurb: "Day-to-day tooling for development, tracking and test management.",
    items: [est("Git"), est("GitHub"), est("VS Code"), est("Jira"), est("Qase"), est("Azure DevOps")],
  },
  {
    id: "practices",
    label: "Engineering Practices",
    blurb: "How work is planned, shipped and improved.",
    items: [
      est("Agile"),
      est("CI/CD"),
      est("Test Strategy"),
      est("Quality Engineering"),
      est("Test Design"),
      est("Defect Investigation"),
    ],
  },
  {
    id: "emerging",
    label: "Emerging Interests",
    blurb: "Areas I'm actively exploring, not yet claimed as core expertise.",
    items: [
      learn("AI-Assisted Development"),
      learn("AI in Software Testing"),
      learn("Connected TV Engineering"),
      learn("Software Development"),
      learn("Rust"),
    ],
  },
];
