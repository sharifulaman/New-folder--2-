import type { ExperienceItem } from "../types";

// Grades (CGPA / GPA) are intentionally not shown on the site.
export const experience: ExperienceItem[] = [
  {
    id: "software-lighthouse-junior",
    kind: "work",
    role: "Junior Software Developer",
    company: "Software Lighthouse · Full-time",
    period: "Apr 2026 — Present",
    description:
      "Develop and maintain production features across Flutter and React frontends, Go services and PostgreSQL-backed workflows.",
    points: [
      "Implement UI components, forms, validation and business workflows, connecting frontend screens to REST APIs.",
      "Contribute to GreenScan, Texora360 and CareCore by adding features and improving existing modules.",
      "Investigate and fix issues across UI, API integration and database operations, and test changes against project requirements.",
      "Collaborate on implementation, code review, testing, bug fixing and release preparation.",
    ],
    technologies: ["Flutter", "React", "Go", "PostgreSQL", "REST API"],
  },
  {
    id: "software-lighthouse-intern",
    kind: "work",
    role: "Software Developer Intern",
    company: "Software Lighthouse · Internship",
    period: "Feb 2026 — Mar 2026",
    description: "Built Flutter screens and application features for assigned software projects.",
    points: [
      "Connected frontend flows to existing REST APIs and application data.",
      "Implemented UI updates, form behaviour and workflow changes based on requirements.",
      "Supported testing and debugging for GreenScan and other project modules.",
    ],
    technologies: ["Flutter", "Dart", "REST API"],
  },
  {
    id: "infolink",
    kind: "work",
    role: "Intern Junior Network Engineer",
    company: "Infolink Limited · Academic internship",
    period: "Sep 2025 — Nov 2025",
    description: "Troubleshot network issues and supported LAN configuration and maintenance.",
    points: [
      "Configured routers, access points and basic network infrastructure.",
      "Monitored network operations and provided remote and onsite technical support.",
    ],
    technologies: ["MikroTik", "LAN", "Routing"],
  },
  {
    id: "aiub",
    kind: "education",
    role: "BSc in Computer Science & Engineering",
    company: "American International University-Bangladesh",
    period: "Nov 2025",
    description:
      "Research project on multi-model machine learning approaches for predicting thyroid disorders, comparing FT-Transformer with SVM and Random Forest on structured clinical data.",
    technologies: ["Machine Learning", "Research"],
  },
  {
    id: "hsc",
    kind: "education",
    role: "Higher Secondary Certificate (Science)",
    company: "Lions School and College, Rangpur",
    period: "Apr 2019",
    description: "",
    technologies: [],
  },
  {
    id: "ssc",
    kind: "education",
    role: "Secondary School Certificate (Science)",
    company: "Lions School and College, Rangpur",
    period: "Mar 2017",
    description: "",
    technologies: [],
  },
];
