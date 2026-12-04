import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Nguyen The Phung",
  displayName: "Nguyễn Thế Phụng",
  role: "Full Stack Software Engineer",
  tagline: "Java 17 · Spring Boot 3 · Fintech",
  location: "District 7, Ho Chi Minh City, Vietnam",
  email: "nguyenthephung61@gmail.com",
  phone: "+84 867 951 141",
  avatarSrc: "/images/myAvatart.jpg",
  portfolioUrl: "https://thephung.vercel.app",
  resumeUrl: "/Nguyen_The_Phung_Resume.pdf",
  bio: "Full Stack Software Engineer (Java / Spring Boot focus) with 2+ years of hands-on experience at FPT Information System building production-grade banking systems for Eximbank with Java 17, Spring Boot 3, Kafka, Redis and Angular micro-frontends.",
  about: [
    "I'm a Full Stack Software Engineer (Java / Spring Boot focus) with 2+ years of hands-on experience at FPT Information System, where I progressed from a 6-month internship to full-time engineer delivering production banking systems for Eximbank. I work across a 14-service Spring Boot 3 / Java 17 Teller Platform and Angular 21 Nx micro-frontends, owning features end to end from the Oracle schema to the UI.",
    "My core focus sits on reliable transaction workflows: internal and over-the-counter national-ID fund transfers with idempotency keys, maker-checker approvals enforced by Redisson distributed locks, Core Banking timeout reconciliation, and 4-channel Kafka notification pipelines with trace-ID audit trails.",
    "My foundation comes from a Vietnam-France Dual-Degree Program in Computer Science (Software Engineering, VNUHCM – University of Science) and System Engineering (Université Claude Bernard Lyon 1).",
  ],
  focus: [
    "Transaction safety: idempotency keys, Redisson distributed locks, Core Banking reconciliation",
    "Event-driven architecture with Apache Kafka & WebSocket",
    "Secure APIs: ES256 JWT, custom annotation-based RBAC, Redis session caching & OWASP",
    "Micro-frontends with Angular 21, Nx & Module Federation (25-module shared UI library)",
  ],
  stats: [
    { value: "2+", label: "Years in production banking" },
    { value: "14", label: "Spring Boot 3 / Java 17 services" },
    { value: "11", label: "Micro-frontends sharing 25 UI modules" },
    { value: "100+", label: "Security findings remediated" },
  ],
  socials: [
    {
      label: "Email",
      href: "mailto:nguyenthephung61@gmail.com",
      handle: "nguyenthephung61@gmail.com",
      icon: "mail",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/th%E1%BB%83-ph%E1%BB%A5ng-nguy%E1%BB%85n-285107385/",
      handle: "Nguyen The Phung",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/nguyenthephung",
      handle: "@nguyenthephung",
      icon: "github",
    },
    {
      label: "Phone",
      href: "tel:+84867951141",
      handle: "+84 867 951 141",
      icon: "phone",
    },
    {
      label: "Zalo",
      href: "/images/zalo.png",
      handle: "Quét QR để liên hệ",
      icon: "message-circle",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/nguyenthe.phung.961",
      handle: "Nguyen The Phung",
      icon: "facebook",
    },
  ],
};
