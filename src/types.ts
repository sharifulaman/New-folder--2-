export type SocialIconKey = "linkedin" | "github" | "mail";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconKey;
}

export interface NavItem {
  label: string;
  /** "/#section" for home sections, "/path" for pages */
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  /** Name shown big in the hero */
  displayName: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone?: string;
  resume: string;
  portrait: string;
  heroImage: string;
}

export interface AboutContent {
  heading: [before: string, highlight: string, after: string];
  paragraphs: string[];
  facts: { label: string; value: string }[];
}

export type ProjectGroup = "Mobile" | "Web" | "Data & ML" | "Desktop";

export interface ProjectLinks {
  live?: string;
  github?: string;
  paper?: string;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  group: ProjectGroup;
  category: string;
  /** One line, shown on cards */
  summary: string;
  /** Longer copy for the detail page */
  overview: string;
  role: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  /** "contain" for logos, "cover" for screenshots/photos */
  imageFit?: "contain" | "cover";
  featured: boolean;
  links: ProjectLinks;
  metrics?: { value: string; label: string }[];
}

export interface ExperienceItem {
  id: string;
  kind: "work" | "education";
  role: string;
  company: string;
  period: string;
  description: string;
  /** Optional bullet points under the description */
  points?: string[];
  technologies: string[];
}

export interface Skill {
  label: string;
  icon: string;
}

export type PostCoverKind = "code" | "mug" | "desk";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; text: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  status: "Draft" | "Published";
  date?: string;
  readTime: string;
  tags: string[];
  cover: PostCoverKind;
  body: PostBlock[];
}
