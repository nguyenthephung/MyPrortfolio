import type { Certification, Education, Language, SkillGroup } from "@/lib/types";

export const skills: SkillGroup[] = [
  {
    label: "Backend",
    description: "Where I spend most of my time.",
    icon: "server",
    items: [
      "Java (Java 17)",
      "Spring Boot 3",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA / Hibernate",
      "RESTful API",
      "JWT (ES256)",
      "RBAC",
      "Maven / Gradle",
      "JUnit",
      "Mockito",
    ],
  },
  {
    label: "Messaging, Caching & Data",
    description: "Moving and storing data safely.",
    icon: "database",
    items: [
      "Apache Kafka",
      "WebSocket",
      "Redis (Session Caching & Redisson Distributed Locks)",
      "Oracle",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    label: "Frontend",
    description: "Shipping the UI end to end.",
    icon: "layout",
    items: [
      "Angular (Angular 21)",
      "Nx",
      "Module Federation",
      "TypeScript",
      "JavaScript",
      "HTML5 / CSS3",
      "Ant Design",
      "Tailwind CSS",
    ],
  },
  {
    label: "Architecture & DevOps",
    description: "Building systems that hold up.",
    icon: "cloud",
    items: [
      "Microservices",
      "Event-Driven Architecture",
      "Idempotency & Concurrency Control",
      "Docker",
      "GitLab CI/CD",
      "Secure Coding (OWASP)",
      "Jira",
      "Figma",
      "Agile / Scrum",
    ],
  },
];

export const education: Education = {
  school: "VNUHCM – University of Science & Université Claude Bernard Lyon 1",
  program: "Vietnam-France Dual-Degree Program",
  period: "Sep 2021 – Sep 2025",
  degrees: [
    {
      title: "B.S. in Computer Science (Software Engineering)",
      detail: "VNUHCM – University of Science, HCMC",
    },
    {
      title: "B.Eng. in System Engineering (Joint Program)",
      detail: "Université Claude Bernard Lyon 1",
    },
  ],
};

export const certifications: Certification[] = [
  {
    name: "IBM Full Stack Software Developer",
    issuer: "Professional Certificate (Coursera)",
  },
  {
    name: "Google Cloud: Cloud Engineer",
    issuer: "Professional Certificate (Coursera)",
  },
];

export const languages: Language[] = [
  { name: "Vietnamese", level: "Native" },
  { name: "English", level: "Intermediate (reading & writing)" },
  { name: "French", level: "Intermediate · DELF B1" },
];
