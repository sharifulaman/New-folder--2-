import type { AboutContent, NavItem, Profile, Skill, SocialLink } from "../types";

// Grades (CGPA / GPA) are intentionally not shown anywhere on the site.

export const profile: Profile = {
  name: "Md Shariful Aman",
  firstName: "Shariful",
  displayName: "Shariful Aman",
  title: "Software Developer",
  tagline: "A software developer building mobile, web and backend products from Dhaka, Bangladesh.",
  location: "Dhaka, Bangladesh",
  email: "sharifulamann@gmail.com",
  // phone: "+880 1XXX-XXXXXX",
  resume: "/resume/shariful-aman-resume.pdf",
  portrait: "/images/profile/shariful.svg",
  /** 3D character in the home hero. Save a transparent PNG here. */
  heroImage: "/images/hero/mascot.png",
};

export const about: AboutContent = {
  heading: ["I ", "design & develop", " clean, useful software"],
  paragraphs: [
    "I’m a Software Developer at Software Lighthouse, building and maintaining applications for inventory, manufacturing, supply-chain and care-management systems with Flutter, React, Go and PostgreSQL.",
    "I build features end to end: user interfaces, backend APIs and database-driven workflows. I integrate frontend and backend services, debug production issues and improve existing systems based on business requirements.",
    "I studied Computer Science & Engineering at American International University-Bangladesh (AIUB), where my research compared transformer-based and classical machine learning models for predicting thyroid disorders.",
  ],
  facts: [
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Role", value: "Junior Software Developer" },
    { label: "Degree", value: "BSc CSE, AIUB" },
    { label: "Languages", value: "Bengali, English" },
  ],
};

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/sharifulamann", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/sharifulaman", icon: "github" },
  { label: "Email", href: "mailto:sharifulamann@gmail.com", icon: "mail" },
];

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About me", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Featured works", href: "/#works" },
  { label: "All projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Get a quote", href: "/#contact" },
];

/** `icon` keys map to react-icons/si in components/home/Skills.tsx. Shown grouped, in this order. */
export const skills: { label: string; items: Skill[] }[] = [
  { label: "Languages", items: [
    { label: "Dart", icon: "dart" },
    { label: "JavaScript", icon: "js" },
    { label: "TypeScript", icon: "ts" },
    { label: "Go", icon: "go" },
    { label: "Python", icon: "python" },
    { label: "Java", icon: "java" },
    { label: "C", icon: "c" },
    { label: "C++", icon: "cpp" },
    { label: "C# / ASP.NET", icon: "dotnet" },
    { label: "PHP", icon: "php" },
  ] },
  { label: "Mobile & Frontend", items: [
    { label: "Flutter", icon: "flutter" },
    { label: "React", icon: "react" },
    { label: "Next.js", icon: "next" },
    { label: "Vue", icon: "vue" },
    { label: "Vite", icon: "vite" },
    { label: "HTML5", icon: "html" },
    { label: "CSS3", icon: "css" },
  ] },
  { label: "Backend & Databases", items: [
    { label: "NestJS", icon: "nest" },
    { label: "PostgreSQL", icon: "postgres" },
    { label: "MySQL", icon: "mysql" },
  ] },
  { label: "Tools & Platforms", items: [
    { label: "Git", icon: "git" },
    { label: "GitHub", icon: "github" },
    { label: "GitLab", icon: "gitlab" },
    { label: "Bitbucket", icon: "bitbucket" },
    { label: "Postman", icon: "postman" },
    { label: "Figma", icon: "figma" },
    { label: "Linux", icon: "linux" },
    { label: "MikroTik", icon: "mikrotik" },
  ] },
];

/** Skills without a logo, grouped as on the CV */
export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Backend & APIs", items: ["REST APIs", "WebSocket", "API Integration"] },
  { label: "Databases", items: ["SQL", "PL/SQL", "Database Design"] },
  { label: "Networking", items: ["VLANs", "Static / Dynamic Routing", "Bandwidth Management", "Network Troubleshooting"] },
  { label: "Machine Learning", items: ["FT-Transformer", "SVM", "Random Forest", "SMOTE", "Data Preprocessing", "Model Evaluation"] },
  { label: "Computer Science", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Problem Solving"] },
];

/** Shown in the Education card */
export const certifications: { title: string; issuer: string }[] = [
  { title: "IT Essentials: PC Hardware and Software", issuer: "Cisco Networking Academy" },
  { title: "Industrial Training on Advanced Network Device Configuration and Management", issuer: "Cisco, Juniper and MikroTik platforms" },
  { title: "Python Certification", issuer: "DataCamp" },
  { title: "SQL Advanced", issuer: "HackerRank" },
];

export const volunteering = { role: "Organizer", org: "AIUB Environment Club" };
