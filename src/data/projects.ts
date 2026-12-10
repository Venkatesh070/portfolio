import type { Project } from "@/types";

/**
 * Portfolio content lives here.
 * Do not add metrics, client results, or product purposes that were not confirmed.
 */
export const projects: Project[] = [
  {
    slug: "tfs",
    name: "TFS — The Fragrance Shop",
    category: "E-commerce · Retail · Mobile Application",
    summary:
      "A mobile shopping experience for a fragrance and beauty retailer. Customers discover fragrances, browse collections, shop online, and access membership benefits.",
    description:
      "The Fragrance Shop is a mobile shopping experience for a fragrance and beauty retailer. Customers can discover fragrances, browse product collections, shop online, and access membership benefits. The wider digital experience supports customer engagement and loyalty through shopping and membership.",
    problem:
      "Shoppers needed one mobile place to discover fragrances, browse collections, buy online, and reach membership benefits.",
    approach:
      "The mobile experience covers product discovery, the shopping flow, customer accounts, and membership and loyalty features, alongside the wider TFS shopping and membership ecosystem.",
    contribution:
      "The engineering scope covers product discovery, the shopping experience, customer accounts, and membership and loyalty features.",
    challenges: [
      "Keeping discovery, shopping, accounts, and membership in one mobile experience.",
      "Connecting the shopping flow with the wider membership and loyalty ecosystem.",
    ],
    architecture: [
      { name: "Mobile shopping", detail: "Discovery, collections, and online shopping." },
      { name: "Customer accounts", detail: "Account access inside the shopping experience." },
      { name: "Membership and loyalty", detail: "Membership benefits alongside the retail experience." },
    ],
    technologies: [],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "Product discovery", description: "Find fragrances and browse product collections.", status: "completed" },
      { title: "Shopping experience", description: "Shop the catalogue from the mobile application.", status: "completed" },
      { title: "Customer accounts", description: "Account access for shoppers.", status: "completed" },
      { title: "Membership and loyalty", description: "Membership benefits in the shopping and loyalty ecosystem.", status: "completed" },
    ],
    image: "/images/Exploring TFS Signature Scents.png",
    imageAlt: "A person shopping the TFS fragrance app on a phone",
  },
  {
    slug: "propflo",
    name: "PropFlo",
    category: "Real Estate · CRM · Sales Automation",
    summary:
      "A real-estate customer lifecycle and sales platform for property developers. It covers leads, customer interactions, sales pipelines, inventory, site visits, and post-sales work.",
    description:
      "PropFlo is a real-estate customer lifecycle and sales management platform. Property developers use it to manage leads, customer interactions, sales pipelines, inventory, site visits, and post-sales activities. The platform also offers marketing automation and AI-assisted sales features.",
    problem:
      "Property developers needed one system for leads, conversations, the sales pipeline, inventory, site visits, and what happens after a sale.",
    approach:
      "A React Native sales application talks to the platform APIs. The product model covers lead management, property data, and the sales workflows around inventory, site visits, and post-sales activity.",
    contribution:
      "The engineering scope covers the React Native sales application, API integration, lead management, property data, and sales workflows.",
    challenges: [
      "Keeping lead, inventory, site-visit, and post-sales work in one sales flow.",
      "Connecting the React Native application to the platform APIs and property data.",
    ],
    architecture: [
      { name: "React Native", detail: "Sales application for the field and sales teams." },
      { name: "API integration", detail: "Connection to the platform services and property data." },
      { name: "Sales workflows", detail: "Leads, pipelines, inventory, site visits, and post-sales activity." },
    ],
    technologies: ["React Native", "API integration"],
    mockup: "platform",
    inquiryType: "Mobile Application",
    features: [
      { title: "Lead management", description: "Leads and customer interactions for property sales.", status: "completed" },
      { title: "Sales pipeline", description: "Pipeline tracking for the sales team.", status: "completed" },
      { title: "Inventory and site visits", description: "Property inventory and site-visit activity.", status: "completed" },
      { title: "Post-sales", description: "Activities that follow a sale.", status: "completed" },
      { title: "Marketing automation", description: "Automation offered by the platform for sales outreach.", status: "completed" },
    ],
    image: "/images/propflo_updated_no_feature_footer_1182x1330.webp",
    imageAlt: "PropFlo real-estate CRM on four phones, covering leads, tasks, site visits, and deals",
  },
  {
    slug: "clickit",
    name: "Clickit",
    category: "Digital Platform · Mobile Application",
    summary: "A mobile platform project. A fuller product description is not published here.",
    description:
      "Clickit is a mobile platform project. A detailed description of the business and its workflows is not published on this page.",
    problem: "The product purpose is not published on this page.",
    approach: "The public case study stays limited to the fact that this is a mobile platform project.",
    contribution: "Engineering notes beyond the mobile platform are not published here.",
    challenges: ["Keeping the public description limited to what is confirmed for this project."],
    architecture: [{ name: "Mobile platform", detail: "A mobile application. Further system detail is not published here." }],
    technologies: [],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      {
        title: "Mobile platform",
        description: "A mobile application. The product purpose is not described further on this page.",
        status: "completed",
      },
    ],
    image: "/images/clickit_construction_clean_1182x1330.webp",
    imageAlt: "A construction worker using the Clickit app on a phone at a building site",
  },
  {
    slug: "assured-sum",
    name: "Assured Sum",
    category: "Fintech · Digital Lending · Financial Services",
    summary:
      "A digital lending platform that connects borrowers with lending partners through a loan application journey, from onboarding and eligibility to offers, KYC, and tracking.",
    description:
      "Assured Sum is a digital financial-services platform that connects borrowers with lending partners through a streamlined loan application journey. It supports digital onboarding, customer profiles, loan eligibility, lender offers, paperless KYC, document submission, and application tracking.",
    problem:
      "Borrowers needed a digital path from onboarding to eligibility, lender offers, KYC, documents, and application status.",
    approach:
      "The client is React Native with TypeScript and Redux Toolkit. REST APIs carry authentication, the loan application workflow, KYC, and status tracking.",
    contribution:
      "The engineering scope covers the React Native application, TypeScript, Redux Toolkit, REST API integration, authentication, loan application workflows, KYC, and status tracking.",
    challenges: [
      "Carrying a loan application from onboarding through offers, KYC, and status without splitting the journey.",
      "Keeping authentication, documents, and lender offers aligned through the REST APIs.",
    ],
    architecture: [
      { name: "React Native / TypeScript", detail: "Mobile client for the lending journey." },
      { name: "Redux Toolkit", detail: "Client state for the application flow." },
      { name: "REST APIs", detail: "Authentication, applications, KYC, and status." },
    ],
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "REST API"],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "Digital onboarding", description: "Customer profiles and sign-in for the lending journey.", status: "completed" },
      { title: "Loan eligibility and offers", description: "Eligibility checks and offers from lending partners.", status: "completed" },
      { title: "Paperless KYC", description: "KYC and document submission without a paper pack.", status: "completed" },
      { title: "Application tracking", description: "Status of a loan application after it is submitted.", status: "completed" },
    ],
    image: "/images/Assured Sum Home Loan Showcase.png",
    imageAlt: "Assured Sum home loan website on a laptop in front of a house",
  },
  {
    slug: "zynking",
    name: "Zynking",
    category: "AI Networking · Startup Matchmaking · Mobile & Web",
    summary:
      "Zynking (Zynk.ing) is an AI-powered, swipe-based business networking and startup matchmaking platform developed for PitchMatter. Designed as a centralized ecosystem, it connects founders, investors, mentors, job seekers, and vendors to pitch ideas, hire talent, and close deals.",
    description:
      "Zynking (Zynk.ing) is an AI-powered, swipe-based business networking and startup matchmaking platform developed for PitchMatter. Designed as a centralized ecosystem, it connects founders, investors, mentors, job seekers, and vendors to pitch ideas, hire talent, and close deals. Key features include a fast swipe-to-match interface paired with detailed professional profiles, intelligent AI matchmaking based on user goals and skills, and cross-platform web and mobile accessibility. The platform also integrates in-app messaging, QR digital business cards, fundraising and hiring dashboards, stakeholder verification badges, and token-based user rewards—streamlining startup growth and replacing traditional cold outreach with intentional, high-value networking.",
    problem:
      "Founders, investors, mentors, job seekers, and vendors were left with cold outreach instead of one place to pitch ideas, hire talent, and close deals.",
    approach:
      "A swipe-to-match interface with detailed professional profiles, AI matchmaking based on goals and skills, and access on both web and mobile.",
    contribution:
      "The Zynking product for PitchMatter, including matchmaking, profiles, messaging, digital business cards, and the fundraising and hiring dashboards.",
    challenges: [
      "Bringing swipe matchmaking, profiles, messaging, and dashboards into one web and mobile platform.",
    ],
    architecture: [
      { name: "Web and mobile", detail: "The product is available on the web and on mobile." },
      { name: "AI matchmaking", detail: "Matching based on user goals and skills." },
    ],
    technologies: [],
    mockup: "platform",
    inquiryType: "Web Application",
    features: [
      { title: "Swipe-to-match", description: "A fast swipe interface for finding a match.", status: "completed" },
      { title: "Professional profiles", description: "Detailed profiles alongside the swipe interface.", status: "completed" },
      { title: "AI matchmaking", description: "Matching based on user goals and skills.", status: "completed" },
      { title: "In-app messaging", description: "Messaging inside the platform.", status: "completed" },
      { title: "QR digital business cards", description: "Digital business cards shared with a QR code.", status: "completed" },
      { title: "Fundraising and hiring dashboards", description: "Dashboards for fundraising and hiring.", status: "completed" },
      { title: "Verification badges", description: "Badges for verified stakeholders.", status: "completed" },
      { title: "Token rewards", description: "Token-based rewards for users.", status: "completed" },
    ],
    image: "/images/zynking_lifestyle_1182x1330.webp",
    imageAlt: "A person using Zynking on a laptop, with the app also open on a phone",
  },
  {
    slug: "mytelkom",
    name: "Telkom — MyTelkom",
    category: "Telecommunications · Customer Self-Service · Mobile Application",
    summary:
      "A telecommunications self-service application for accounts, bills, airtime and data, vouchers, catalogues, and customer support.",
    description:
      "MyTelkom is a telecommunications self-service application. Customers manage their accounts, view and pay bills, purchase airtime and data, load vouchers, access catalogues, and get customer support through a mobile interface.",
    problem:
      "Customers needed a mobile place to manage an account, pay bills, buy airtime and data, load vouchers, open the catalogue, and reach support.",
    approach:
      "The client is a React Native application integrated with the telecom APIs behind accounts, billing, airtime and data, vouchers, catalogues, and support.",
    contribution:
      "The engineering scope covers React Native mobile development, API integration, account management, billing, and the telecom service workflows.",
    challenges: [
      "Putting account, billing, airtime, vouchers, catalogue, and support into one mobile interface.",
      "Integrating those flows with the telecom APIs.",
    ],
    architecture: [
      { name: "React Native", detail: "Self-service mobile client." },
      { name: "API integration", detail: "Account, billing, and service APIs." },
      { name: "Service workflows", detail: "Bills, airtime and data, vouchers, catalogues, and support." },
    ],
    technologies: ["React Native", "API integration"],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "Account management", description: "Customers manage a telecom account from the app.", status: "completed" },
      { title: "Bills", description: "View and pay bills.", status: "completed" },
      { title: "Airtime, data, and vouchers", description: "Purchase airtime and data, and load vouchers.", status: "completed" },
      { title: "Catalogue and support", description: "Access catalogues and reach customer support.", status: "completed" },
    ],
  },
  {
    slug: "sathya",
    name: "Sathya Devotte",
    category: "Devotional Platform · E-commerce · Mobile Application",
    summary:
      "A devotional mobile platform that combines spiritual content and services with shopping, pooja, and donations.",
    description:
      "Sathya Devotte is a devotional mobile platform that combines spiritual content and services with an integrated shopping experience. It brings together devotional content, daily verses, festivals, deity information, pooja services, donations, and e-commerce.",
    problem:
      "The product needed one mobile application for devotional content and services together with shopping, pooja, and donations.",
    approach:
      "The client is Flutter, with Firebase Authentication. Services use Node.js and NestJS, with data in MongoDB Atlas and files on AWS S3 through CloudFront. Payments, delivery, push notifications, and admin management sit alongside that stack.",
    contribution:
      "The engineering scope covers the Flutter client, Firebase Authentication, the NestJS services, MongoDB Atlas, AWS S3 and CloudFront, payment and delivery integrations, push notifications, and admin management.",
    challenges: [
      "Keeping devotional content, pooja, donations, and commerce in one mobile client.",
      "Connecting that client to authentication, the NestJS API, object storage, payments, and delivery.",
    ],
    architecture: [
      { name: "Flutter", detail: "Cross-platform mobile client." },
      { name: "Firebase Authentication", detail: "Sign-in for the mobile application." },
      { name: "Node.js / NestJS", detail: "API services for content, commerce, and services." },
      { name: "MongoDB Atlas", detail: "Application data." },
      { name: "AWS S3 / CloudFront", detail: "File storage and delivery." },
    ],
    technologies: ["Flutter", "Firebase", "Node.js", "NestJS", "MongoDB", "AWS S3", "CloudFront"],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "Devotional content", description: "Daily verses, festivals, and deity information.", status: "completed" },
      { title: "Pooja services", description: "Pooja services inside the mobile platform.", status: "completed" },
      { title: "Donations", description: "A donation flow alongside the devotional content.", status: "completed" },
      { title: "E-commerce", description: "Shopping integrated with the devotional platform.", status: "completed" },
      { title: "Payments and delivery", description: "Payment and delivery integrations.", status: "completed" },
      { title: "Notifications and admin", description: "Push notifications and admin management.", status: "completed" },
    ],
    image: "/images/sathya_temple_laptop_mobile_1440x1080.webp",
    imageAlt: "Sathya on a laptop and phone, set in front of a temple",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
