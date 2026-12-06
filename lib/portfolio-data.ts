import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Server,
} from "lucide-react";

export const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const interests = [
  "Building intelligent applications",
  "Solving real-world problems",
  "Developing backend systems",
  "Learning new technologies",
  "Writing clean, maintainable code",
  "Exploring AI and automation",
];

export const skillGroups: {
  title: string;
  icon: LucideIcon;
  skills: string[];
}[] = [
  { title: "Programming Languages", icon: Code2, skills: ["Python", "Go"] },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["REST APIs", "HTTP Handlers", "CRUD Operations", "Backend Architecture"],
  },
  {
    title: "Database Technologies",
    icon: Database,
    skills: ["PostgreSQL", "SQL", "Database Integration"],
  },
  {
    title: "Software Engineering",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Debugging", "Testing", "Problem Solving"],
  },
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    skills: [
      "AI Engineering Fundamentals",
      "AI-powered Applications",
      "Natural Language Processing Fundamentals",
      "Speech and Language Technologies",
    ],
  },
  {
    title: "Other Technical Interests",
    icon: Cloud,
    skills: ["Cloud Computing", "DevOps", "Automation"],
  },
];

export const experiences = [
  {
    company: "APPEN",
    role: "Search Evaluator",
    period: "2020",
    dateTime: "2020",
    responsibilities: [
      "Search result evaluation",
      "Search relevance assessment",
      "Quality evaluation",
      "Following project guidelines",
    ],
  },
  {
    company: "LIONBRIDGE / TELUS INTERNATIONAL",
    role: "Linguistic Annotator",
    period: "May 2021 – July 2022",
    start: { label: "May 2021", dateTime: "2021-05" },
    end: { label: "July 2022", dateTime: "2022-07" },
    responsibilities: [
      "Linguistic data annotation",
      "Language quality assessment",
      "Reviewing language datasets",
      "Maintaining annotation accuracy",
      "Following quality guidelines",
    ],
  },
];

type PortfolioProject = {
  name: string;
  status: string;
  statusClass: string;
  description: string;
  technologies: string[];
  featuresHeading: string;
  features: string[];
  repository?: string;
};

export const projects: PortfolioProject[] = [
  {
    name: "Hospital Management System",
    status: "Completed",
    statusClass: "status-completed",
    description:
      "A backend system for managing patient records, staff information, and patient file movements.",
    technologies: ["Go", "PostgreSQL", "REST APIs"],
    featuresHeading: "Key features",
    features: [
      "Patient registration, records, search, and updates",
      "Staff management",
      "Patient file tracking",
      "PostgreSQL integration",
      "Automated testing",
    ],
  },
  {
    name: "Patient Management System",
    status: "In development",
    statusClass: "status-development",
    description:
      "A Python application designed to simplify patient registration and record management.",
    technologies: ["Python"],
    featuresHeading: "Key features",
    features: [
      "Patient registration",
      "Automatic patient ID generation",
      "View and search patient records",
      "Update patient information",
    ],
  },
  {
    name: "ASCII Art Web",
    status: "Completed",
    statusClass: "status-completed",
    description:
      "A browser-based application that transforms user-provided text into ASCII art.",
    technologies: ["Go", "HTML", "CSS"],
    featuresHeading: "Key features",
    features: ["Text-to-ASCII-art transformation", "Browser interface"],
  },
  {
    name: "Digital Translator",
    status: "Completed",
    statusClass: "status-completed",
    description:
      "A Python project exploring structured data processing, information handling, and translation concepts.",
    technologies: ["Python"],
    featuresHeading: "Project focus",
    features: [
      "Structured data processing",
      "Information handling",
      "Translation concepts",
    ],
  },
];

export const certification = {
  name: "Applied Cloud and DevOps Engineering",
  institution: "New Vision Institute of Technology",
  date: "11 October 2024",
  dateTime: "2024-10-11",
  credentialId: "ACDE-01-00070",
  certificateUrl:
    "https://drive.google.com/file/d/1p73UkWxv-CAC8_PCxc-xM4D-nWdQevlJ/view?usp=drive_link",
};

export const technicalFocus = [
  "Python Programming",
  "Go Programming",
  "Backend Software Development",
  "Artificial Intelligence Learning & Development",
];

export const contact = {
  email: "igochefred@gmail.com",
  github: "https://github.com/fredigoche",
  linkedin: "https://www.linkedin.com/in/fred-igoche",
  closing: {
    lead: "Have an idea, a project, or an opportunity?",
    emphasis: "Let's connect and build something meaningful together.",
  },
};
