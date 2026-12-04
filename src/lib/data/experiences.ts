import type { Experience, Highlight } from "@/lib/types";

/** Engineering highlights — the problems I'm proudest of solving. */
export const highlights: Highlight[] = [
  {
    title: "Idempotent fund transfers & two-phase DB split",
    description:
      "Internal and over-the-counter national-ID transfers commit transfer(PROCESSING) and outbox_event in TX1 with an Oracle unique constraint on (user_id, idem_key), releasing the DB connection before the 300ms Core ESB call; TX2 records the final state.",
    tags: [
      "ULID / externalRef",
      "Write-ahead TX1/TX2",
      "FOR UPDATE SKIP LOCKED",
      "Oracle",
    ],
  },
  {
    title: "Timeout resilience & T+0 reconciliation",
    description:
      "Resilience4j CircuitBreaker and Bulkhead return 503 only when a request was definitely not sent; network timeouts transition to PENDING_VERIFY (HTTP 202) for multi-instance SKIP LOCKED inquiry plus T+0 Spring Batch matching.",
    tags: [
      "Resilience4j",
      "PENDING_VERIFY (202)",
      "SKIP LOCKED Reconciler",
      "Spring Batch T+0",
    ],
  },
  {
    title: "Transactional outbox, Kafka fan-out & hash-chain audit",
    description:
      "Transactional outbox decouples the sync money path from async Kafka consumers (key = transferId to prevent merchant hot partitions): 4 isolated notification channels with user_inbox fallback and SHA-256 hash-chained WORM audit logs.",
    tags: [
      "Transactional Outbox",
      "Kafka (@RetryableTopic)",
      "user_inbox + WebSocket",
      "SHA-256 WORM Audit",
    ],
  },
  {
    title: "Race-safe maker-checker & 11-remote micro-frontends",
    description:
      "High-value branch transfers enforce maker ≠ checker RBAC with Redisson distributed locks and @Version CAS so concurrent approvals resolve once, served via Angular 21 Nx Module Federation (25-module shared library across 11 remotes) with PII log masking.",
    tags: [
      "Maker ≠ Checker",
      "Redisson + @Version",
      "Angular 21 Nx (25 mod / 11 MFs)",
      "PII Masking",
    ],
  },
];

export const experiences: Experience[] = [
  {
    company: "FPT Information System",
    companyHref: "https://fpt-is.com",
    totalPeriod: "Aug 2024 – Sep 2026",
    type: "Full-time",
    positions: [
      {
        title: "Full Stack Software Engineer",
        project: "Teller Platform & Corporate Internet Banking · Eximbank",
        period: "Feb 2025 – Sep 2026",
        location: "Ho Chi Minh City",
        bullets: [
          {
            label: "Platform & Architecture",
            text: "Delivered full-stack features in an 11-person team (7 engineers, 4 leads) across a 14-service Spring Boot 3 / Java 17 Teller Platform (a satellite channel/orchestration layer connecting to Core Banking via an internal ESB) and Angular 21 Nx micro-frontends (teller, customer, admin, cash, notification, approval).",
          },
          {
            label: "Security & Integration",
            text: "Built secure REST APIs (Spring MVC, Spring Data JPA, Oracle) with ES256 JWT authentication, custom annotation-based RBAC, and Redis session caching; abstracted core-specific ESB payloads from business logic.",
          },
          {
            label: "Approval Workflows",
            text: "Developed the maker-checker workflow enforcing role separation and concurrency control via Redisson distributed locks, so simultaneous approvals resolve to a single outcome.",
          },
          {
            label: "Fund Transfer Reliability",
            text: "Co-developed the transfer module for internal transfers and over-the-counter send/receive by national ID; prevented duplicate submissions with idempotency keys and handled Core Banking timeouts via a pending-verify state and reconciliation instead of blind retries.",
          },
          {
            label: "Notification & Audit Trail",
            text: "Extended the Kafka notification pipeline across 4 channels (email, SMS, push, WebSocket) with an independent consumer per channel, and contributed to a trace-ID-linked audit trail.",
          },
          {
            label: "Micro-frontend Migration & Privacy (Teller)",
            text: "Contributed to the Liferay/JSP to Angular Module Federation migration, built reusable components in a 25-module shared library across 11 micro-frontends, and implemented PII log masking.",
          },
          {
            label: "Corporate Internet Banking",
            text: "Supported final-phase defect fixes and data-export enhancements; remediated 100+ static-analysis security findings (SQL injection, XSS, resource leaks, log forging), re-scanning until clean.",
          },
        ],
        tech: [
          "Java 17",
          "Spring Boot 3",
          "Spring Security",
          "Oracle",
          "Apache Kafka",
          "Redis / Redisson",
          "Angular 21 Nx",
          "Module Federation",
          "OWASP",
          "Docker",
        ],
      },
      {
        title: "Software Engineer Intern",
        period: "Aug 2024 – Jan 2025",
        location: "Ho Chi Minh City",
        bullets: [
          {
            text: "Rotated across 3 Java projects during a 6-month internship (BVBank/HDBank-based banking training, internal InternHub, and early Corporate Internet Banking support), fixing defects under senior mentorship; promoted directly to full-time upon completion.",
          },
        ],
        tech: ["Java", "Spring Boot", "Angular", "Git"],
      },
    ],
  },
  {
    company: "Brain-Life Link JSC",
    totalPeriod: "Feb 2024 – May 2024",
    type: "Part-time",
    positions: [
      {
        title: "Software Research & Engineer Intern",
        period: "Feb 2024 – May 2024",
        location: "Ho Chi Minh City",
        summary:
          "Brain-computer interface (BCI) research, bridging signal processing, ML and app delivery.",
        bullets: [
          {
            text: "Built a real-time EEG signal processing pipeline (FastAPI, Python) cutting end-to-end latency by ~40%.",
          },
          {
            text: "Integrated ML emotion-detection models with Unity games to enable brain-controlled interactions.",
          },
          {
            text: "Developed mobile app features with authentication and API integration using React Native & Firebase.",
          },
        ],
        tech: ["Python", "FastAPI", "Unity", "C#", "React Native", "Firebase"],
      },
    ],
  },
];
