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
    featured: true,
    platforms: ['React Native', 'Mobile', 'Case studies'],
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
    featured: true,
    platforms: ['React Native', 'Mobile', 'Case studies'],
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
    name: "ClickIt",
    category: "Construction · Cement E-commerce · Mobile Application",
    featured: true,
    platforms: ['React Native', 'Mobile', 'Case studies'],
    summary:
      "A digital cement ordering platform for customers, distributors, and partners to browse products, place orders, and manage deliveries and payments.",
    description:
      "ClickIt is a digital cement ordering platform designed for customers, distributors, and business partners to browse products, place orders, and manage deliveries and payments.",
    problem:
      "Customers, distributors, and partners needed one place to order cement, track deliveries, manage invoices and payments, and follow performance.",
    approach:
      "The mobile client is React Native with JavaScript and TypeScript, Redux Toolkit, TanStack Query, REST APIs via Axios, React Navigation, and Firebase Cloud Messaging.",
    contribution:
      "React Native development, reusable UI components, API integration, ordering and payment workflows, invoice handling, performance work, and production issue resolution.",
    challenges: [
      "Connecting catalogue, ordering, delivery tracking, invoices, and payments in one mobile flow.",
      "Keeping API-driven order and payment state reliable in production.",
    ],
    architecture: [
      { name: "React Native", detail: "Mobile client for ordering and account workflows." },
      { name: "Redux Toolkit / TanStack Query", detail: "Client state and server data." },
      { name: "REST APIs", detail: "Orders, invoices, payments, and account data via Axios." },
      { name: "Firebase Cloud Messaging", detail: "Push notifications." },
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "TanStack Query",
      "REST API",
      "Axios",
      "React Navigation",
      "Firebase Cloud Messaging",
    ],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "Product catalogue", description: "Browse cement products.", status: "completed" },
      { title: "Ordering", description: "Place orders and review order history.", status: "completed" },
      { title: "Delivery tracking", description: "Follow deliveries after an order is placed.", status: "completed" },
      { title: "Invoices and credit", description: "Invoice management and outstanding balance information.", status: "completed" },
      { title: "Payments", description: "Payment management and proof-of-payment uploads.", status: "completed" },
      { title: "Dashboards and alerts", description: "Performance dashboards and push notifications.", status: "completed" },
    ],
    image: "/images/clickit_construction_clean_1182x1330.webp",
    imageAlt: "A construction worker using the ClickIt app on a phone at a building site",
  },
  {
    slug: "assured-sum",
    name: "Assured Sum",
    category: "Fintech · Digital Lending · Financial Services",
    featured: true,
    platforms: ['React Native', 'Mobile', 'Case studies'],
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
    featured: true,
    platforms: ['Web', 'Mobile', 'Case studies'],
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
    featured: true,
    platforms: ['React Native', 'Mobile', 'Case studies'],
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
    image: "/images/myTelkom Self-Service App Showcase.png",
    imageAlt:
      "myTelkom telecom self-service app on four phones, covering login, usage, and data bundles",
  },
  {
    slug: "sathya",
    name: "Sathya Devotte",
    category: "Devotional Platform · E-commerce · Mobile Application",
    featured: true,
    platforms: ['Flutter', 'Mobile', 'Case studies'],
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
  {
    slug: "kk-surveys",
    name: "KK Surveys & Strategies",
    category: "Research · Political Intelligence · Web Application",
    featured: false,
    platforms: ["Web", "Case studies"],
    summary:
      "A data-driven research and political intelligence platform for large-scale field surveys, public opinion analysis, and governance insights.",
    description:
      "KK Surveys & Strategies is a research and political intelligence platform for structured field research. It supports large-scale field surveys, public opinion analysis, performance assessments, structured reporting, and analytics for governance insights.",
    problem:
      "Research teams needed a structured way to run field surveys, track public sentiment, and produce reporting across many assembly segments.",
    approach:
      "The public case study covers the confirmed product purpose around field surveys, assessments, sentiment tracking, reporting, and analytics. Exact implementation stack is not published here.",
    contribution:
      "Engineering contribution details for this project are not published on this page.",
    challenges: [
      "Keeping survey collection, assessments, and reporting in one research workflow.",
      "Covering a wide geographic research scope without fracturing the data model.",
    ],
    architecture: [
      { name: "Field research", detail: "Surveys and structured data collection." },
      { name: "Reporting", detail: "Assessments, sentiment, and research insights." },
    ],
    technologies: [],
    mockup: "platform",
    inquiryType: "Web Application",
    features: [
      { title: "Field surveys & data collection", description: "Large-scale structured field survey collection.", status: "completed" },
      { title: "Public sentiment analysis", description: "Public opinion and sentiment from research inputs.", status: "completed" },
      { title: "Performance assessments", description: "Survey-based performance assessments.", status: "completed" },
      { title: "Structured reports", description: "Structured reporting from field research.", status: "completed" },
      { title: "Analytics & insights", description: "Analytics for governance and research insights.", status: "completed" },
    ],
    image: "/images/KK Surveys Portfolio Showcase.png",
    imageAlt:
      "KK Surveys & Strategies research platform on a laptop and phone, with field survey and analytics features",
  },
  {
    slug: "good-to-grab",
    name: "Good to Grab",
    category: "Food-Tech · Marketplace",
    featured: false,
    platforms: ['Mobile'],
    summary:
      "A food-rescue marketplace that connects customers with restaurants and bakeries selling surplus food at discounted prices before it goes to waste.",
    description:
      "Good to Grab is a food-rescue marketplace that connects customers with restaurants and bakeries selling surplus food at discounted prices before it goes to waste. The business aims to reduce food waste, make food more affordable, help restaurants sell surplus inventory, and support responsible consumption.",
    problem:
      "Surplus food from restaurants and bakeries often goes to waste instead of reaching customers at a discount.",
    approach:
      "The public case study describes the marketplace purpose. Exact technology stack and contribution details are not published here.",
    contribution:
      "Engineering contribution details for this project are not published on this page.",
    challenges: [
      "Connecting surplus inventory from restaurants with customers before food is wasted.",
    ],
    architecture: [
      { name: "Marketplace", detail: "Customers discover discounted surplus food from restaurants and bakeries." },
    ],
    technologies: [],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "Surplus food marketplace", description: "Connect customers with discounted surplus food.", status: "completed" },
      { title: "Restaurant inventory", description: "Help restaurants sell surplus before it is wasted.", status: "completed" },
    ],
    image: "/images/good_to_grab_portfolio_1182x1330.webp",
    imageAlt: "Good to Grab surplus food marketplace showcase",
  },
  {
    slug: "mla-on-wheels",
    name: "MLA on Wheels",
    category: "Civic-Tech · Community Engagement",
    featured: false,
    platforms: ['Mobile'],
    summary:
      "A citizen grievance platform for submitting local complaints with photos and tracking resolution. A private initiative, not an official government application.",
    description:
      "MLA on Wheels is a citizen grievance platform that enables people to submit local complaints and track their resolution. It supports registration with phone and location details, village and mandal information, complaint submission with descriptions and photos, and status tracking. This was a private initiative, not an official government application.",
    problem:
      "Citizens needed a simple way to submit local complaints with location context and follow whether those complaints were open or assigned.",
    approach:
      "The product covers registration, location details, complaint submission with photos, and status tracking. Exact technology stack is not published here.",
    contribution:
      "Engineering contribution details for this project are not published on this page.",
    challenges: [
      "Capturing location context, complaint detail, and status in one citizen-facing flow.",
    ],
    architecture: [
      { name: "Complaint intake", detail: "Registration, location, descriptions, and photos." },
      { name: "Status tracking", detail: "Open, assigned, and total complaint information." },
    ],
    technologies: [],
    mockup: "mobile",
    inquiryType: "Mobile Application",
    features: [
      { title: "User registration", description: "Phone and location details for citizens.", status: "completed" },
      { title: "Local context", description: "Village and mandal information with each complaint.", status: "completed" },
      { title: "Complaint submission", description: "Descriptions and photo attachments.", status: "completed" },
      { title: "Status tracking", description: "Total, open, and assigned complaint information.", status: "completed" },
    ],
    image: "/images/mla_on_wheels_portfolio_1182x1330.webp",
    imageAlt: "MLA on Wheels citizen grievance app showcase",
  },
  {
    slug: "hdc",
    name: "HDC Hindu Dharma Chakram",
    category: "Spiritual · Cultural Knowledge · Mobile & Web",
    featured: false,
    platforms: ["Flutter", "Mobile", "Web", "Case studies"],
    summary:
      "A spiritual and cultural knowledge platform to explore Hinduism, daily panchangam, festivals, devotional content, and spiritual services.",
    description:
      "HDC Hindu Dharma Chakram is a digital platform for spiritual and cultural knowledge. It brings together daily panchangam, festivals and vrats, devotional content, donations and services, spiritual resources, and multilingual support across mobile and web.",
    problem:
      "People needed one place to explore Hindu spiritual knowledge, daily panchangam, festivals, and related services without jumping between scattered sources.",
    approach:
      "A Flutter client talks to NestJS services on Node.js, with MongoDB Atlas for data, Firebase Auth and FCM for authentication and notifications, and AWS S3 with CloudFront for media delivery.",
    contribution:
      "The engineering scope covers the Flutter client, NestJS backend services, MongoDB Atlas data model, Firebase authentication and push notifications, and AWS media delivery.",
    challenges: [
      "Keeping panchangam, festivals, content, donations, and multilingual support in one product experience.",
      "Serving media and notifications reliably across mobile and web clients.",
    ],
    architecture: [
      { name: "Flutter", detail: "Mobile and web client for spiritual content and services." },
      { name: "NestJS", detail: "Node.js API services for the platform." },
      { name: "MongoDB Atlas", detail: "Primary application data store." },
      { name: "Firebase Auth & FCM", detail: "Authentication and push notifications." },
      { name: "AWS S3 & CloudFront", detail: "Media storage and delivery." },
    ],
    technologies: [
      "Flutter",
      "Node.js",
      "NestJS",
      "MongoDB Atlas",
      "Firebase Auth",
      "Firebase Cloud Messaging",
      "AWS S3",
      "AWS CloudFront",
    ],
    mockup: "platform",
    inquiryType: "Mobile Application",
    features: [
      { title: "Daily panchangam", description: "Daily panchangam and today’s spiritual information.", status: "completed" },
      { title: "Festivals & vrats", description: "Festival and vrat information in one place.", status: "completed" },
      { title: "Devotional content", description: "Devotional reading and spiritual content.", status: "completed" },
      { title: "Donations & services", description: "Donation and spiritual service workflows.", status: "completed" },
      { title: "Spiritual resources", description: "Resources for spiritual learning and practice.", status: "completed" },
      { title: "Multilingual support", description: "Content and navigation across languages.", status: "completed" },
    ],
    image: "/images/HDC Spiritual Knowledge Platform Poster.png",
    imageAlt:
      "HDC Hindu Dharma Chakram on a laptop and phone, with panchangam, festivals, and spiritual features",
  },
  {
    slug: "timeless-detailing",
    name: "Timeless Detailing",
    category: "Project details not yet confirmed",
    featured: false,
    platforms: ['Other'],
    summary:
      "Product purpose, features, platform, and technology stack for Timeless Detailing still need confirmation before a full case study is published.",
    description:
      "Timeless Detailing is listed in the portfolio. Product purpose, features, platform, and technology stack still need confirmation for a full public case study.",
    problem: "Not published.",
    approach: "Not published.",
    contribution: "Not published.",
    challenges: ["Waiting on confirmed project details before expanding this case study."],
    architecture: [{ name: "Pending", detail: "Details are not published yet." }],
    technologies: [],
    mockup: "platform",
    inquiryType: "Other",
    features: [
      {
        title: "Pending details",
        description: "A fuller case study will be added when project details are confirmed.",
        status: "planned",
      },
    ],
    image: "/images/timeless_detailing_portfolio_1182x1330.webp",
    imageAlt: "Timeless Detailing project showcase",
  },
  {
    slug: "everquid",
    name: "Everquid",
    category: "Project details not yet confirmed",
    featured: false,
    platforms: ['Other'],
    summary:
      "Exact product, domain, features, and contribution for Everquid still need confirmation before a full case study is published.",
    description:
      "Everquid is listed in the portfolio. Exact product, business domain, features, and contribution still need confirmation for a full public case study.",
    problem: "Not published.",
    approach: "Not published.",
    contribution: "Not published.",
    challenges: ["Waiting on confirmed project details before expanding this case study."],
    architecture: [{ name: "Pending", detail: "Details are not published yet." }],
    technologies: [],
    mockup: "platform",
    inquiryType: "Other",
    features: [
      {
        title: "Pending details",
        description: "A fuller case study will be added when project details are confirmed.",
        status: "planned",
      },
    ],
    image: "/images/kynct_portfolio_1182x1330.webp",
    imageAlt: "Everquid project showcase",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
