import type { Service } from "@/types";

export function serviceId(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const services: Service[] = [
  {
    title: "Mobile App Development",
    description:
      "Android and iOS products with React Native or Flutter, including API integration and performance work.",
    value: "One product experience can ship to both phone platforms.",
    technologies: [
      "React Native",
      "Flutter",
      "Android & iOS",
      "API integration",
      "Performance optimization",
    ],
    inquiryType: "Mobile Application",
    icon: "mobile",
  },
  {
    title: "Web Application Development",
    description:
      "Responsive product interfaces and admin dashboards with React, Next.js, and TypeScript.",
    value: "The product and the people running it share a web application that fits the screen in front of them.",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Responsive applications",
      "Admin dashboards",
    ],
    inquiryType: "Web Application",
    icon: "web",
  },
  {
    title: "Backend & API Engineering",
    description:
      "Node.js and NestJS services, REST APIs, and data models on MongoDB or PostgreSQL.",
    value: "The interface has a stable API and a data model it can grow on.",
    technologies: ["Node.js", "NestJS", "REST APIs", "MongoDB", "PostgreSQL"],
    inquiryType: "Backend/API Development",
    icon: "backend",
  },
  {
    title: "SaaS & MVP Development",
    description:
      "A first version with a clear architecture, authentication, and room for subscription integrations.",
    value: "The first release is small enough to ship and structured enough to extend.",
    technologies: [
      "MVP architecture",
      "SaaS application development",
      "Authentication",
      "Subscription integrations",
    ],
    inquiryType: "SaaS/MVP",
    icon: "saas",
  },
  {
    title: "Cloud Infrastructure & Deployment",
    description:
      "Hosting, file delivery, and release pipelines on AWS, Firebase, and CI/CD.",
    value: "The application has a repeatable path from the repository to a running environment.",
    technologies: ["AWS EC2", "S3", "CloudFront", "Firebase", "CI/CD"],
    inquiryType: "Other",
    icon: "cloud",
  },
  {
    title: "Application Modernization & Maintenance",
    description:
      "Bug fixes, performance improvements, dependency upgrades, and enhancements to an existing application.",
    value: "A live product stays understandable instead of accumulating risk.",
    technologies: [
      "Bug fixes",
      "Performance improvements",
      "Dependency upgrades",
      "Existing application enhancements",
    ],
    inquiryType: "Existing Application Maintenance",
    icon: "maintenance",
  },
];
