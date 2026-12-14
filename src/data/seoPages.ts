export type SeoServicePage = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: string }[];
  relatedPaths: { href: string; label: string }[];
  inquiryHint: string;
};

/**
 * Original service landing copy grounded in the site's real service offerings.
 * No awards, client names, metrics, or unverified claims.
 */
export const seoServicePages: SeoServicePage[] = [
  {
    slug: "web-development",
    title: "Web Development",
    metaTitle: "Web Development Services",
    description:
      "Web application development by Venkatesh Thanneeru — React, Next.js and TypeScript product interfaces, admin dashboards and responsive web apps for startups and businesses.",
    h1: "Web development for product teams",
    intro:
      "I design and build modern web applications for startups, agencies and businesses that need a reliable product interface — not a disposable marketing page.",
    sections: [
      {
        heading: "What I build on the web",
        body: "Responsive product interfaces, customer-facing applications and admin dashboards using React, Next.js and TypeScript. The focus is usable screens, clear data flow and an architecture that can grow with the product.",
      },
      {
        heading: "How engagement usually works",
        body: "We agree on scope before development starts. Larger products are broken into a first release. I handle the interface work and, when needed, connect it to Node.js APIs and cloud hosting so the release path stays clear.",
      },
      {
        heading: "Who this is for",
        body: "Founders, product owners and teams in India and internationally who need a Web and Mobile App Developer to ship or improve a web product with direct communication and written scope.",
      },
    ],
    relatedPaths: [
      { href: "/nextjs-development", label: "Next.js development" },
      { href: "/react-development", label: "React development" },
      { href: "/mobile-app-development", label: "Mobile app development" },
      { href: "/projects", label: "Selected projects" },
    ],
    inquiryHint: "Web Application",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    metaTitle: "Mobile App Development Services",
    description:
      "Cross-platform mobile app development by Venkatesh Thanneeru using React Native and Flutter for Android and iOS, including API integration and release support.",
    h1: "Mobile app development for Android and iOS",
    intro:
      "I build cross-platform mobile applications so one product experience can ship to both phone platforms, with API integration and a practical path to store or internal release.",
    sections: [
      {
        heading: "React Native and Flutter",
        body: "Depending on the product, I use React Native or Flutter for Android and iOS. Work typically covers product screens, navigation, API integration and the performance work needed for a usable mobile release.",
      },
      {
        heading: "Beyond the UI",
        body: "Mobile products usually need a stable backend and deployment story. I can connect apps to Node.js or NestJS APIs and help with cloud hosting so the mobile client is not stranded without a release path.",
      },
      {
        heading: "Clients I work with",
        body: "Startups, agencies and businesses — including remote clients outside India — looking for a Mobile App Developer who also understands the web and API side of the product.",
      },
    ],
    relatedPaths: [
      { href: "/react-native-development", label: "React Native development" },
      { href: "/flutter-development", label: "Flutter development" },
      { href: "/web-development", label: "Web development" },
      { href: "/contact", label: "Start a project" },
    ],
    inquiryHint: "Mobile Application",
  },
  {
    slug: "react-development",
    title: "React Development",
    metaTitle: "React Development Services",
    description:
      "React.js development by Venkatesh Thanneeru for product interfaces, dashboards and component-driven web applications with TypeScript.",
    h1: "React development for product interfaces",
    intro:
      "I use React and TypeScript to build component-driven interfaces that stay maintainable as features grow — from customer apps to internal tools.",
    sections: [
      {
        heading: "Where React fits",
        body: "React is a strong fit for interactive product UIs and admin dashboards. I structure components and state so screens stay understandable for the teams that will own them after launch.",
      },
      {
        heading: "With Next.js when needed",
        body: "When the product benefits from routing, server rendering or a clearer web architecture, React work often continues into Next.js. The goal is the right tool for the product, not a stack for its own sake.",
      },
    ],
    relatedPaths: [
      { href: "/nextjs-development", label: "Next.js development" },
      { href: "/web-development", label: "Web development" },
      { href: "/works", label: "Works gallery" },
    ],
    inquiryHint: "Web Application",
  },
  {
    slug: "react-native-development",
    title: "React Native Development",
    metaTitle: "React Native Development Services",
    description:
      "React Native app development by Venkatesh Thanneeru for Android and iOS products, with shared code, API integration and practical release support.",
    h1: "React Native development",
    intro:
      "React Native lets a product share a large part of its mobile codebase across Android and iOS. I use it when that trade-off fits the roadmap and the team.",
    sections: [
      {
        heading: "What you can expect",
        body: "Shared UI and business logic across platforms, native module integration when required, API wiring and attention to navigation and performance so the app feels like a product — not a demo.",
      },
      {
        heading: "Part of a wider stack",
        body: "React Native sits alongside web and backend work on this site. If your product also needs a Next.js dashboard or Node API, that can stay with the same developer instead of being split across disconnected vendors.",
      },
    ],
    relatedPaths: [
      { href: "/mobile-app-development", label: "Mobile app development" },
      { href: "/flutter-development", label: "Flutter development" },
      { href: "/projects", label: "Projects" },
    ],
    inquiryHint: "Mobile Application",
  },
  {
    slug: "flutter-development",
    title: "Flutter Development",
    metaTitle: "Flutter Development Services",
    description:
      "Flutter mobile app development by Venkatesh Thanneeru for Android and iOS, with cohesive UI, API integration and cloud-backed product features.",
    h1: "Flutter development",
    intro:
      "Flutter is a strong option when a product needs a cohesive multi-platform UI and a single codebase for Android and iOS. I use it when that matches the product goals.",
    sections: [
      {
        heading: "Delivery focus",
        body: "Screen flows, state management suited to the app, API integration and the practical steps needed to get a build into testing or production. UI polish stays tied to real product requirements.",
      },
      {
        heading: "Backend and cloud",
        body: "Flutter clients often need Firebase or custom Node APIs. Where the engagement includes that work, I keep the mobile client and backend contract aligned instead of treating them as separate projects.",
      },
    ],
    relatedPaths: [
      { href: "/mobile-app-development", label: "Mobile app development" },
      { href: "/react-native-development", label: "React Native development" },
      { href: "/contact", label: "Discuss a Flutter app" },
    ],
    inquiryHint: "Mobile Application",
  },
  {
    slug: "nextjs-development",
    title: "Next.js Development",
    metaTitle: "Next.js Development Services",
    description:
      "Next.js development by Venkatesh Thanneeru for modern web applications, marketing-plus-product sites and TypeScript-based product frontends.",
    h1: "Next.js development",
    intro:
      "Next.js is how I ship many web products: structured routing, TypeScript throughout and a clear path from local development to a hosted release.",
    sections: [
      {
        heading: "Product and portfolio sites",
        body: "I use Next.js for application UIs and for sites that need strong SEO foundations — metadata, sitemaps and server-rendered content — without turning the codebase into a patchwork of plugins.",
      },
      {
        heading: "Connected systems",
        body: "Next.js frontends often talk to Node APIs, databases and cloud services. I keep those boundaries explicit so the web layer stays maintainable as features land.",
      },
    ],
    relatedPaths: [
      { href: "/web-development", label: "Web development" },
      { href: "/react-development", label: "React development" },
      { href: "/about", label: "About Venkatesh" },
    ],
    inquiryHint: "Web Application",
  },
];

export function getSeoServicePage(slug: string) {
  return seoServicePages.find((page) => page.slug === slug);
}
