export const projectTypes = [
  "Mobile Application",
  "Web Application",
  "Backend/API Development",
  "SaaS/MVP",
  "Existing Application Maintenance",
  "Other",
] as const;

export const budgetRanges = [
  "Under $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000–$10,000",
  "$10,000+",
] as const;

export type ProjectType = (typeof projectTypes)[number];
export type BudgetRange = (typeof budgetRanges)[number];
export type FeatureStatus = "completed" | "planned";
export type MockupVariant = "mobile" | "erp" | "platform";
export type ServiceIcon =
  | "mobile"
  | "web"
  | "backend"
  | "saas"
  | "cloud"
  | "maintenance";

export interface ProjectFeature {
  title: string;
  description: string;
  status: FeatureStatus;
}

export interface ArchitectureNode {
  name: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  contribution: string;
  challenges: string[];
  architecture: ArchitectureNode[];
  technologies: string[];
  features: ProjectFeature[];
  mockup: MockupVariant;
  inquiryType: ProjectType;
  image?: string;
  imageAlt?: string;
}

export interface Service {
  title: string;
  description: string;
  value: string;
  technologies: string[];
  inquiryType: ProjectType;
  icon: ServiceIcon;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface NavItem {
  label: string;
  id: string;
}

export interface ExperienceEntry {
  period: string;
  title: string;
  organization: string;
  location: string;
  points: string[];
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  message?: string;
  interest?: string;
}

export interface ContactResponse {
  ok: boolean;
  message?: string;
  fieldErrors?: ContactFieldErrors;
}
