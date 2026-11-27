export type Project = {
  number: string;
  name: string;
  context: string;
  text: string;
  stack: string[];
  mark: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  intro: string;
  points: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Checkout modernization",
    context: "Snapp! Pay · Online & in-store",
    text: "Moved a legacy checkout codebase from JavaScript and Webpack to TypeScript and Vite, improving type safety, build performance, and day-to-day development flow.",
    stack: ["TypeScript", "Vite", "Frontend architecture"],
    mark: "↗",
  },
  {
    number: "02",
    name: "E-Office & Scheduler",
    context: "Rayvarz · Enterprise workflows",
    text: "Led frontend delivery for office automation and administration, then shaped the infrastructure for scheduling and resource management.",
    stack: ["Team leadership", "Scheduling", "Enterprise UI"],
    mark: "◷",
  },
  {
    number: "03",
    name: "Pars Center marketplace",
    context: "Rayvarz · B2B commerce",
    text: "Directed frontend work for a marketplace connecting customers and suppliers, including the business panel for product listings, inventory, and catalogs.",
    stack: ["B2B", "Marketplace", "Business tools"],
    mark: "⌘",
  },
  {
    number: "04",
    name: "Pricing & resource calculator",
    context: "Saiwa AI · Subscription experience",
    text: "Designed a dynamic pricing experience that helped users estimate costs from their expected resource consumption before subscribing.",
    stack: ["Dynamic pricing", "PayPal", "Product UX"],
    mark: "＋",
  },
];

export const experiences: Experience[] = [
  {
    company: "Snapp! Pay",
    role: "Senior Front End Engineer",
    period: "Apr 2024 — Present",
    location: "Tehran, Iran",
    intro:
      "Building dependable commerce and payment experiences across high-traffic products.",
    points: [
      "Led frontend delivery across Shopping, Wallet, and Checkout for online and in-store experiences.",
      "Migrated Checkout from JavaScript and legacy Webpack to TypeScript and Vite.",
      "Maintain internal developer tools and shared libraries; built a URL shortener for cross-team documentation.",
    ],
    tags: ["Fintech", "TypeScript", "Vite", "Technical leadership"],
  },
  {
    company: "Rayvarz Software Engineering Company",
    role: "Senior Front End Engineer",
    period: "Mar 2021 — Mar 2024",
    location: "Mashhad, Iran",
    intro:
      "Led frontend work on enterprise workflow and B2B commerce products.",
    points: [
      "Worked as Team Lead and Technical Lead for the E-Office automation dashboard and administration panel.",
      "Designed frontend infrastructure for scheduling and resource management in E-Office Scheduler.",
      "Directed frontend delivery for Pars Center marketplace and supplier business panel; built Sale-Rator sales evaluation interfaces.",
    ],
    tags: ["Enterprise", "B2B", "Team leadership", "Architecture"],
  },
  {
    company: "Saiwa AI",
    role: "Senior Front End Engineer · Part time",
    period: "Sep 2022 — Dec 2022",
    location: "Mashhad, Iran",
    intro:
      "Made AI service costs and subscriptions easier to understand and complete.",
    points: [
      "Designed a dynamic pricing page and resource calculator for subscription cost estimates.",
      "Integrated PayPal into a multi-step service registration flow.",
      "Improved application performance, stability, and maintainability through refactoring.",
    ],
    tags: ["AI", "Pricing", "PayPal", "Performance"],
  },
  {
    company: "Khorasan Mahak Charity",
    role: "Front End Engineer",
    period: "Jan 2019 — Jan 2021",
    location: "Mashhad, Iran",
    intro:
      "Built software to support care coordination and fundraising for children with cancer.",
    points: [
      "Developed Social Working Support (SWS) for patient records, case management, and reporting.",
      "Created a fundraising campaign management application.",
    ],
    tags: ["Healthcare", "Social impact", "Web applications"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js"],
  },
  {
    title: "Engineering",
    skills: [
      "Frontend architecture",
      "Code quality",
      "Performance",
      "Developer tooling",
    ],
  },
  {
    title: "Leadership",
    skills: ["Technical leadership", "Teamwork", "Collaboration", "Hiring"],
  },
];
