export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  outcomes: {
    metric: string;
    label: string;
  }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "purple" | "cyan" | "indigo";
  iconName: "Search" | "Target" | "BarChart3" | "Globe";
  skills: string[];
}

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  accent: string;
  shortCode: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: "Semrush" | "Google" | "HubSpot";
  category: string;
  certificateId?: string;
  issueOrExpiry?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface AchievementStat {
  id: string;
  numericValue: number;
  suffix: string;
  displayText: string;
  label: string;
  detail: string;
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}

export const PERSONAL_INFO = {
  name: "Nishant Sharma",
  title: "Digital Marketing Executive | SEO Specialist | Performance Marketing",
  shortTitle: "Digital Marketing Executive",
  headline: "Turning Digital Strategies Into Measurable Growth.",
  supportingText:
    "Digital Marketing Executive specializing in SEO, Paid Advertising, and Performance Marketing.",
  availability: "Open to Professional Opportunities",
  currentCompany: "Neptune India Limited",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "nishantsharma.0701@gmail.com",
  phone: "+91 9319100753",
  phoneHref: "tel:+919319100753",
  linkedin: "https://www.linkedin.com/in/nishant-sharma-2ab610415/",
  resumeUrl: withBasePath("/resume/Nishant-Sharma-Resume.pdf"),
  profileImage: withBasePath("/images/profile/nishant-sharma.jpg"),
  languages: ["English (Professional)", "Hindi (Native)"],
};

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  heading: "Analytical Precision Meets Creative Growth Strategy",
  paragraphs: [
    "I am a results-driven Digital Marketing Executive with hands-on experience in SEO, paid advertising, campaign strategy, and analytics reporting.",
    "My professional experience includes managing SEO activities across multiple client websites, optimizing paid campaigns, conducting competitor analysis, performing technical audits, and developing data-driven marketing strategies.",
    "Currently, I work at Neptune India Limited, where I contribute to Google Ads campaign optimization, performance reporting, keyword research, and website optimization.",
    "I enjoy combining analytical thinking with creative marketing strategies to improve online visibility, generate leads, and support business growth.",
  ],
  keywords: [
    "SEO & Technical Audits",
    "Google Ads & Meta Ads",
    "GA4 & Search Console",
    "Keyword Strategy",
    "Conversion Optimization",
    "WordPress Optimization",
  ],
  floatingStats: [
    { value: "+20%", label: "CTR Improvement", accent: "blue" },
    { value: "-15%", label: "Lower Cost Per Lead", accent: "cyan" },
    { value: "30–40%", label: "Organic Traffic Lift", accent: "purple" },
    { value: "100+", label: "Web Pages Optimized", accent: "blue" },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "neptune-india",
    role: "Digital Marketing Executive",
    company: "Neptune India Limited",
    period: "September 2026 – Present",
    current: true,
    summary:
      "Leading performance marketing execution, Google Ads optimization, competitor intelligence, and WordPress search visibility improvements.",
    responsibilities: [
      "Plan and execute Google Ads campaigns.",
      "Optimize keywords, ad copy, audiences, and bidding strategies.",
      "Conduct competitor analysis across 5+ competitors.",
      "Prepare weekly and monthly performance reports using GA4 and Google Search Console.",
      "Perform A/B testing on ad creatives, headlines, and landing pages.",
      "Use Semrush and Ahrefs for keyword research and website audits.",
      "Optimize WordPress pages, meta titles, descriptions, internal links, and content.",
      "Coordinate with design and content teams to deliver 10+ campaign assets and blog posts per month.",
    ],
    outcomes: [
      { metric: "+20%", label: "Improvement in CTR" },
      { metric: "-15%", label: "Reduction in Cost Per Lead" },
      { metric: "10–12%", label: "Improvement in Conversion Rate" },
    ],
  },
  {
    id: "your-reputation-consultant",
    role: "SEO Executive",
    company: "Your Reputation Consultant Pvt. Ltd.",
    period: "February 2026 – September 2026",
    current: false,
    summary:
      "Directed end-to-end on-page, off-page, and technical SEO strategies across a multi-industry portfolio of 5 client websites.",
    responsibilities: [
      "Managed on-page and off-page SEO for 5 client websites.",
      "Conducted keyword research and keyword mapping (100+ target keywords per client).",
      "Performed technical SEO audits to resolve broken links, duplicate meta tags, crawl errors, and page speed.",
      "Built backlinks through guest posts, directory submissions, and outreach.",
      "Optimized 100+ web pages across title tags, meta descriptions, headings, alt text, and internal linking.",
      "Monitored website performance using GA4 and Google Search Console.",
      "Conducted competitor analysis and identified 10+ new content opportunities per client.",
    ],
    outcomes: [
      { metric: "30–40%", label: "Organic Traffic Growth" },
      { metric: "50+", label: "Backlinks Built Per Day" },
      { metric: "20%+", label: "Site Health Score Lift" },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "seo-organic",
    title: "SEO & Organic Growth",
    subtitle: "Search architecture, authority building & local visibility",
    accent: "blue",
    iconName: "Search",
    skills: [
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Local SEO",
      "Keyword Research",
      "Competitor Analysis",
      "Website Audits",
      "Link Building",
      "Google Business Profile Optimization",
    ],
  },
  {
    id: "paid-advertising",
    title: "Paid Advertising",
    subtitle: "Full-funnel acquisition, bidding & creative experimentation",
    accent: "purple",
    iconName: "Target",
    skills: [
      "Google Search Ads",
      "Google Display Ads",
      "Meta Ads",
      "Campaign Strategy",
      "A/B Testing",
      "Budget Optimization",
      "Conversion Tracking",
      "Audience Targeting",
    ],
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Reporting",
    subtitle: "Measurement frameworks, telemetry & ROI attribution",
    accent: "cyan",
    iconName: "BarChart3",
    skills: [
      "Google Analytics 4",
      "Google Search Console",
      "KPI Tracking",
      "Performance Reporting",
      "Conversion Rate Optimization",
    ],
  },
  {
    id: "content-web",
    title: "Content & Web",
    subtitle: "CMS engineering, structured data & omnichannel engagement",
    accent: "indigo",
    iconName: "Globe",
    skills: [
      "WordPress",
      "Social Media Marketing",
      "Email Marketing",
      "Meta Titles & Descriptions",
      "Schema Markup",
    ],
  },
];

export const TOOLS: ToolItem[] = [
  {
    id: "google-ads",
    name: "Google Ads",
    category: "Paid Search & Display",
    accent: "#4285F4",
    shortCode: "GAds",
  },
  {
    id: "ga4",
    name: "Google Analytics 4",
    category: "Web & Funnel Analytics",
    accent: "#F9AB00",
    shortCode: "GA4",
  },
  {
    id: "gsc",
    name: "Google Search Console",
    category: "Indexing & Search Telemetry",
    accent: "#34A853",
    shortCode: "GSC",
  },
  {
    id: "semrush",
    name: "Semrush",
    category: "SEO Audits & Keyword Intel",
    accent: "#FF642D",
    shortCode: "SEMR",
  },
  {
    id: "ahrefs",
    name: "Ahrefs",
    category: "Backlinks & SERP Research",
    accent: "#3B82F6",
    shortCode: "AHRF",
  },
  {
    id: "wordpress",
    name: "WordPress",
    category: "CMS & On-Page Optimization",
    accent: "#21759B",
    shortCode: "WP",
  },
  {
    id: "meta-ads",
    name: "Meta Ads Manager",
    category: "Facebook & Instagram Ads",
    accent: "#0668E1",
    shortCode: "META",
  },
  {
    id: "ms-office",
    name: "Microsoft Office",
    category: "Reporting & Data Sheets",
    accent: "#EA3E23",
    shortCode: "MSO",
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    category: "Docs, Sheets & Collaboration",
    accent: "#06B6D4",
    shortCode: "GWS",
  },
];


export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "semrush-technical-seo",
    title: "Semrush Technical SEO",
    issuer: "Semrush",
    category: "Technical SEO",
  },
  {
    id: "semrush-mobile-seo",
    title: "Semrush Mobile SEO",
    issuer: "Semrush",
    category: "Mobile & UX SEO",
  },
  {
    id: "semrush-seo-fundamentals",
    title: "Semrush SEO Fundamentals",
    issuer: "Semrush",
    category: "Core SEO",
    certificateId: "ab506ce2b8",
    issueOrExpiry: "Valid through Jun 2027",
  },
  {
    id: "semrush-local-seo",
    title: "Semrush Local SEO",
    issuer: "Semrush",
    category: "Local Search",
    certificateId: "5edd6550c5",
    issueOrExpiry: "Valid through Jun 2027",
  },
  {
    id: "semrush-content-marketing",
    title: "Semrush Content Marketing Fundamentals",
    issuer: "Semrush",
    category: "Content Strategy",
    certificateId: "fd84ee0f63",
    issueOrExpiry: "Valid through Jun 2027",
  },
  {
    id: "google-analytics",
    title: "Google Analytics Certification",
    issuer: "Google",
    category: "Analytics & GA4",
  },
  {
    id: "google-search-ads",
    title: "Google Search Ads Certification",
    issuer: "Google",
    category: "Paid Search",
  },
  {
    id: "google-display-ads",
    title: "Google Display Ads Certification",
    issuer: "Google",
    category: "Display Advertising",
    certificateId: "185330139",
    issueOrExpiry: "Issued Jun 15, 2026 · Valid Jun 2027",
  },
  {
    id: "hubspot-content-marketing",
    title: "HubSpot Content Marketing",
    issuer: "HubSpot",
    category: "Inbound & Content",
  },
];


export const EDUCATION: EducationItem[] = [
  {
    id: "bba-ccsu",
    degree: "Bachelor of Business Administration (BBA)",
    institution: "Chaudhary Charan Singh University, Meerut",
    period: "2024 – Present",
    status: "In Progress",
    highlights: [
      "Undergraduate foundation in business management, marketing strategy, and commercial operations.",
    ],
  },
  {
    id: "diploma-hansraj",
    degree: "Diploma in Digital Media Marketing",
    institution: "Hansraj College, University of Delhi",
    period: "2026",
    status: "Completed",
    highlights: [
      "Specialized practical training in SEO, Google Ads, Meta Ads, WordPress, Analytics, and Content Strategy.",
    ],
  },
];

export const ACHIEVEMENTS: AchievementStat[] = [
  {
    id: "experience-years",
    numericValue: 1,
    suffix: " Year",
    displayText: "1 Year",
    label: "Professional Experience",
    detail: "Hands-on agency & in-house digital marketing execution",
  },
  {
    id: "client-websites",
    numericValue: 5,
    suffix: "",
    displayText: "5",
    label: "Client Websites Managed",
    detail: "End-to-end on-page, off-page & technical SEO portfolios",
  },
  {
    id: "pages-optimized",
    numericValue: 100,
    suffix: "+",
    displayText: "100+",
    label: "Web Pages Optimized",
    detail: "Metadata, headings, internal linking & search readiness",
  },
  {
    id: "competitors-analyzed",
    numericValue: 5,
    suffix: "+",
    displayText: "5+",
    label: "Competitors Analyzed",
    detail: "Ad intelligence, keyword gaps & market positioning",
  },
  {
    id: "certifications",
    numericValue: 10,
    suffix: "+",
    displayText: "10+",
    label: "Industry Certifications",
    detail: "Verified credentials across Semrush, Google & HubSpot",
  },
];
