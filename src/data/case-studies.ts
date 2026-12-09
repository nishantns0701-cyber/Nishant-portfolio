import { withBasePath } from "@/data/portfolio";

export interface CaseStudyMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ResponsibilityCategory {
  category: string;
  items: string[];
}

export interface CaseStudyItem {
  id: string;
  section: "yrc" | "neptune";
  scope: "International Client" | "Domestic Client" | "Neptune Group Domain";
  featured?: boolean;
  clientName: string;
  logo?: string;
  logoAlt?: string;
  roleTitle?: string;
  tagline: string;
  websiteUrl: string;
  websiteDisplay: string;
  industry: string;
  workTags: string[];
  projectOverview: string;
  businessObjectives: string[];
  roleAndResponsibilities: string[];
  categorizedResponsibilities?: ResponsibilityCategory[];
  seoStrategies: string[];
  performanceMarketing: string[];
  verifiedHighlights?: {
    label: string;
    value: string;
    note: string;
  }[];
  toolsAndTech: string[];
  keyAchievements: string[];
  metrics: CaseStudyMetric[];
  specialHighlight?: {
    title: string;
    description: string;
  };
}

export const NEPTUNE_COMBINED_PERFORMANCE = {
  heading: "Neptune Group – Combined Organic Search Performance",
  reportingPeriod: "Reporting Period: Last 3 Months",
  comparisonRows: [
    {
      metric: "Total Impressions",
      neptuneIndia: "365,000+",
      neptuneAutomatic: "108,000+",
    },
    {
      metric: "Total Clicks",
      neptuneIndia: "7,110+",
      neptuneAutomatic: "4,300+",
    },
    {
      metric: "Average CTR",
      neptuneIndia: "1.95%",
      neptuneAutomatic: "3.98%",
    },
  ],
  combinedMetrics: [
    {
      label: "Total Impressions",
      value: "473,000+",
      numericTarget: 473000,
      decimals: 0,
      suffix: "+",
      detail: "Combined 3-month impressions (365,000+ & 108,000+)",
    },
    {
      label: "Total Clicks",
      value: "11,410+",
      numericTarget: 11410,
      decimals: 0,
      suffix: "+",
      detail: "Combined 3-month clicks (7,110+ & 4,300+)",
    },
    {
      label: "Combined Average CTR",
      value: "2.41%",
      numericTarget: 2.41,
      decimals: 2,
      prefix: "~",
      suffix: "%",
      detail: "Approximately 2.41% across both Neptune domains",
    },
  ],
  calculationNote:
    "Note: The combined CTR is calculated using total clicks divided by total impressions.",
  toolsUsed: [
    "Google Search Console",
    "Google Analytics 4",
    "Google Ads",
    "SEMrush",
    "Ahrefs",
    "WordPress",
  ],
};

export const YRC_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "alleaz-salesforce",
    section: "yrc",
    scope: "International Client",
    featured: true,
    clientName: "Alleaz – Salesforce Recruitment Agency",
    tagline: "International B2B Lead Generation, LinkedIn Ads & Technical SEO",
    websiteUrl: "https://alleaz.com/",
    websiteDisplay: "alleaz.com",
    industry: "Recruitment & Staffing (Salesforce Ecosystem)",
    workTags: [
      "LinkedIn Ads Management",
      "B2B Lead Generation",
      "Performance Marketing",
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
    ],
    projectOverview:
      "Alleaz LLC is an international specialized recruitment and talent solutions firm dedicated to the Salesforce ecosystem—connecting enterprises with certified talent across Salesforce, nCino, Certinia (FinancialForce), Fonteva, and Nimble AMS for permanent placements, contract staffing, and customized project deployments.",
    businessObjectives: [
      "Generate consistent, sales-qualified B2B hiring leads (MQLs) from international technology and enterprise decision-makers.",
      "Scale paid acquisition efficiency through targeted LinkedIn Ads tailored to niche Salesforce, nCino, and Certinia hiring managers.",
      "Strengthen organic search visibility and technical site health across core Salesforce staffing and talent solution pages.",
    ],
    roleAndResponsibilities: [
      "Managed end-to-end LinkedIn Ads campaigns and B2B performance marketing funnels for international markets.",
      "Executed On-Page, Off-Page, and Technical SEO audits and optimizations to support organic talent-seeker discovery.",
      "Aligned ad messaging, landing page relevance, and lead qualification criteria to maximize downstream deal closures.",
    ],
    seoStrategies: [
      "On-Page SEO optimization of service pages targeting niche Salesforce recruitment, contract staffing, and specialized platform talent queries (nCino, Certinia, Fonteva).",
      "Technical SEO improvements covering crawlability, metadata hierarchy, indexation hygiene, and page performance.",
      "Off-Page SEO authority building through industry-relevant backlink outreach and directory positioning.",
    ],
    performanceMarketing: [
      "Planned, launched, and managed B2B LinkedIn Ads campaigns targeting CTOs, VPs of Engineering, Salesforce Practice Leads, and Enterprise Hiring Managers.",
      "Managed an approximate $6,000 LinkedIn Ads investment with disciplined audience segmentation, ad copy testing, and lead form optimization.",
      "Optimized funnel handoffs and qualification touchpoints to drive predictable monthly Marketing Qualified Leads (MQLs) and closed placements.",
    ],
    toolsAndTech: [
      "LinkedIn Campaign Manager",
      "Google Analytics 4 (GA4)",
      "Google Search Console",
      "Semrush",
      "Ahrefs",
    ],
    keyAchievements: [
      "Managed approx. $6,000 in LinkedIn Ads spend across international B2B recruitment campaigns.",
      "Generated 30 Marketing Qualified Leads (MQLs) per month for Salesforce staffing pipelines.",
      "Contributed to 7 client closures per month from performance marketing lead flow.",
      "Improved organic search foundation through cohesive On-Page, Off-Page, and Technical SEO.",
    ],
    metrics: [
      {
        label: "LinkedIn Ads Spend",
        value: "~$6,000",
        note: "International B2B campaign",
      },
      {
        label: "Monthly Lead Volume",
        value: "30 MQLs/mo",
        note: "Qualified B2B inquiries",
      },
      {
        label: "Monthly Conversions",
        value: "7 Closures/mo",
        note: "Confirmed placement deals",
      },
    ],
    specialHighlight: {
      title: "Major International Performance Marketing Case Study",
      description:
        "Combined precision LinkedIn B2B targeting with full-stack technical & on-page SEO to generate 30 MQLs/month and 7 closures/month in the competitive international Salesforce recruitment market.",
    },
  },
  {
    id: "dr-namita-nadar",
    section: "yrc",
    scope: "Domestic Client",
    clientName: "Dr. Namita Nadar Diet Clinic",
    tagline: "Local SEO, Keyword Ranking Growth & Organic Clinic Visibility",
    websiteUrl: "https://drnamitadietclinicnoida.com/",
    websiteDisplay: "drnamitadietclinicnoida.com",
    industry: "Healthcare, Clinical Nutrition & Dietetics",
    workTags: [
      "Local SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Link Building",
      "Google Search Console",
    ],
    projectOverview:
      "Led by Dr. Namita Nadar (PhD) in Sector 75, Noida, the clinic offers customized weight loss and weight gain programs, sports weight management, diabetes and therapeutic nutrition, pregnancy/post-delivery meal plans, and one-on-one consultations across Noida and Indirapuram.",
    businessObjectives: [
      "Capture high-intent local search demand across Noida, Sector 75, Indirapuram, and Delhi NCR for weight management and clinical dietitian queries.",
      "Elevate priority service keywords from Page 2/bottom of Page 1 into Top 3 and Rank #1 Google organic results.",
      "Increase local clinic visibility across Google Search Console impressions, clicks, and Google Local Pack results.",
    ],
    roleAndResponsibilities: [
      "Conducted comprehensive local keyword research and mapped 30+ high-intent Noida & Indirapuram diet clinic terms.",
      "Executed on-page metadata, heading structure, and localized service copy optimizations.",
      "Managed daily off-page link building, local directory submissions, and Google Search Console rank tracking.",
    ],
    seoStrategies: [
      "On-Page SEO refinement for localized diet programs (weight loss, weight gain, sports diet clinic, Sector 75 Noida nutritionist).",
      "Local SEO alignment targeting Noida, Indirapuram, and Delhi NCR geographic modifiers to capture Google Places & AI Overview citations.",
      "Consistent Off-Page SEO via classified submissions, local business listings, and curated backlink spreadsheets.",
      "Technical SEO hygiene checks to keep core service URLs clean, fast, and properly indexed in Google Search Console.",
    ],
    performanceMarketing: [
      "Organic search focus—no paid ad spend was run under this engagement; growth was driven through Local SEO, on-page relevance, and off-page authority.",
    ],
    toolsAndTech: [
      "Google Search Console",
      "Semrush",
      "Ahrefs",
      "Google Analytics 4",
      "Google Workspace",
    ],
    keyAchievements: [
      "Moved multiple target local dietitian and sports weight management keywords to Rank #1–#5 on Google SERPs.",
      "Recorded 9.48K impressions, 126 clicks, 1.3% CTR, and 8.1 average position in the captured Google Search Console overview.",
      "Secured visible Google Local Pack and AI Overview placements for high-intent Noida & Indirapuram queries.",
    ],
    metrics: [
      {
        label: "GSC Impressions",
        value: "9.48K",
        note: "Captured reporting snapshot",
      },
      {
        label: "SERP Progress",
        value: "Rank #1",
        note: "Priority Noida diet queries",
      },
      {
        label: "Avg. Position",
        value: "8.1",
        note: "Across tracked local keywords",
      },
    ],
  },
  {
    id: "neo-hospital",
    section: "yrc",
    scope: "Domestic Client",
    clientName: "Neo Hospital",
    tagline: "High-Velocity Specialty Landing Pages & Healthcare SEO",
    websiteUrl: "https://www.neohospital.com/",
    websiteDisplay: "neohospital.com",
    industry: "Healthcare & Multi-Super Speciality Hospital",
    workTags: [
      "On-Page SEO",
      "Keyword-Targeted Pages",
      "Technical SEO",
      "Off-Page SEO",
      "Local SEO",
    ],
    projectOverview:
      "NEO Hospital is a multi-super specialty healthcare institution in Sector 50, Noida delivering specialized clinical care across Cardiology & Cath Lab, Neurology & Neurosurgery, Gastrosciences, Orthopedics & Joint Replacement, Nephrology, Urology, Oncology, Obstetrics & Gynaecology, and 24x7 Critical Care.",
    businessObjectives: [
      "Expand organic search coverage across high-intent treatment, procedure, and department-level patient searches in Noida and Delhi NCR.",
      "Scale keyword-targeted landing page production to capture long-tail medical and super-specialty queries.",
      "Strengthen technical indexing and domain authority for competitive healthcare search visibility.",
    ],
    roleAndResponsibilities: [
      "Created and optimized 5 keyword-targeted pages daily aligned with super-specialty clinical departments and patient search intent.",
      "Structured title tags, meta descriptions, H1–H3 medical topic hierarchy, and internal cross-links across specialty pages.",
      "Executed off-page link building, guest posts, and PDF submissions alongside technical SEO audits.",
    ],
    seoStrategies: [
      "High-velocity On-Page SEO execution: created and optimized 5 keyword-focused landing pages per day covering treatments, diagnostic services (3T MRI, 128-Slice CT), and specialties.",
      "Technical SEO auditing to eliminate crawl bottlenecks, duplicate metadata, and broken internal hospital links.",
      "Off-Page SEO & Local SEO reinforcement through healthcare listings, guest posting, and PDF asset submissions.",
    ],
    performanceMarketing: [
      "Engagement centered on organic patient acquisition, high-volume SEO landing page creation, and local healthcare search visibility.",
    ],
    toolsAndTech: [
      "Google Search Console",
      "Google Analytics 4",
      "Semrush",
      "Ahrefs",
      "WordPress / CMS",
    ],
    keyAchievements: [
      "Created and optimized 5 keyword-targeted pages daily to rapidly expand specialty search coverage.",
      "Strengthened keyword-focused landing page architecture and organic search visibility across Noida healthcare queries.",
      "Supported broader YRC portfolio outcomes including improved site health and organic discoverability.",
    ],
    metrics: [
      {
        label: "Daily Page Output",
        value: "5 Pages/Day",
        note: "Keyword-targeted & optimized",
      },
      {
        label: "SEO Focus",
        value: "Super-Specialty",
        note: "Department & treatment pages",
      },
      {
        label: "Core Scope",
        value: "Full-Stack SEO",
        note: "On-page, technical & off-page",
      },
    ],
    specialHighlight: {
      title: "Special Achievement – High-Velocity Landing Page Execution",
      description:
        "Created and optimized 5 keyword-targeted pages daily, building scalable specialty landing pages that strengthened Neo Hospital's organic search visibility.",
    },
  },
  {
    id: "uno-minda",
    section: "yrc",
    scope: "Domestic Client",
    clientName: "UNO Minda",
    tagline: "Enterprise Automotive OEM & Aftermarket SEO Authority",
    websiteUrl: "https://www.unominda.com/",
    websiteDisplay: "unominda.com",
    industry: "Automotive Components & OEM Manufacturing",
    workTags: [
      "On-Page SEO",
      "Technical SEO",
      "Off-Page SEO",
      "Link Building",
      "Guest Posting",
    ],
    projectOverview:
      "UNO Minda is a leading global manufacturer of automotive components serving 4-wheeler, 2/3-wheeler ICE & EV, commercial, and off-road OEMs and aftermarket customers—spanning lighting & illumination, switches & controls, acoustic horns, alloy wheels, ADAS/infotainment electronics, EV chargers & controllers, sensors, and filters.",
    businessObjectives: [
      "Improve organic discoverability across diverse automotive component categories, EV solutions, and OEM product divisions.",
      "Ensure large-scale product catalog pages maintain clean metadata, internal linking, and technical crawl health.",
      "Build authoritative off-page backlinks supporting brand trust and category keyword competitiveness.",
    ],
    roleAndResponsibilities: [
      "Conducted On-Page and Technical SEO audits across automotive product division and solution pages.",
      "Executed Off-Page SEO campaigns including guest posting, high-authority link building, and PDF submissions.",
      "Analyzed keyword opportunities across ICE, EV components, lighting, sensors, and aftermarket search demand.",
    ],
    seoStrategies: [
      "On-Page SEO alignment for multi-category automotive product pages (lighting, switches, EV systems, sensors, alloy wheels) with clean heading and metadata structure.",
      "Technical SEO diagnostics checking indexation health, duplicate tag resolution, canonical consistency, and crawl errors.",
      "Off-Page SEO via structured guest posting, automotive/industrial directory listings, and technical PDF submissions.",
    ],
    performanceMarketing: [
      "Dedicated enterprise organic search and technical/off-page SEO scope aimed at strengthening category-level search visibility.",
    ],
    toolsAndTech: [
      "Semrush",
      "Ahrefs",
      "Google Search Console",
      "Google Analytics 4",
      "Microsoft Office",
    ],
    keyAchievements: [
      "Strengthened off-page backlink profile across automotive and manufacturing authority placements.",
      "Improved on-page structure and technical crawl cleanliness across multi-division product URLs.",
      "Delivered consistent monthly organic reporting and competitor keyword gap insights.",
    ],
    metrics: [
      {
        label: "Catalog Scope",
        value: "Multi-Division",
        note: "EV, lighting, switches & sensors",
      },
      {
        label: "SEO Pillars",
        value: "On + Off + Tech",
        note: "Enterprise site optimization",
      },
      {
        label: "Authority Ops",
        value: "Guest + PDF",
        note: "Structured backlink outreach",
      },
    ],
  },
  {
    id: "aarvisac",
    section: "yrc",
    scope: "Domestic Client",
    clientName: "Aarvisac Control Pvt. Ltd.",
    tagline: "Industrial Automation & Electrical Engineering B2B SEO",
    websiteUrl: "https://aarvisac.com/",
    websiteDisplay: "aarvisac.com",
    industry: "Industrial Automation, SCADA & Electrical Systems",
    workTags: [
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Link Building",
      "PDF Submissions",
      "Local SEO",
    ],
    projectOverview:
      "Aarvisac Control Pvt. Ltd. is an authorized industrial automation and electrical system integrator (handling major technologies such as ABB) delivering PLC, DCS, SCADA, HMI systems, industrial drives & motors, MCC/PCC/APFC control panels, instrumentation, turnkey execution, retrofits, and AMC/O&M support.",
    businessObjectives: [
      "Increase B2B organic visibility among plant managers, procurement engineers, and manufacturing decision-makers searching for PLC/SCADA integration and MCC/PCC/APFC panels.",
      "Optimize service and solution pages around high-intent industrial automation and electrical retrofit keywords.",
      "Build domain authority through niche engineering directories, guest posts, and technical PDF submissions.",
    ],
    roleAndResponsibilities: [
      "Executed keyword mapping and On-Page SEO across PLC automation, SCADA development, control panel manufacturing, and AMC service pages.",
      "Performed Technical SEO audits to fix broken links, metadata gaps, and crawlability issues.",
      "Built B2B backlinks through guest posting, industrial directory listings, and technical PDF submissions.",
    ],
    seoStrategies: [
      "On-Page SEO tailored to specialized industrial engineering terms (PLC/DCS/SCADA integration, MCC/PCC/APFC panels, ABB drives & switchgear, plant retrofits).",
      "Technical SEO fixes improving crawl efficiency, clean URL structure, and page health scores.",
      "Off-Page & Local SEO utilizing industrial B2B directories, guest articles, and technical brochure PDF submissions.",
    ],
    performanceMarketing: [
      "Organic B2B search optimization focused on capturing high-intent industrial automation and turnkey engineering RFQs.",
    ],
    toolsAndTech: [
      "Semrush",
      "Ahrefs",
      "Google Search Console",
      "Google Analytics 4",
      "Google Workspace",
    ],
    keyAchievements: [
      "Improved technical site health and metadata coverage across core automation and electrical panel service pages.",
      "Built targeted B2B industrial backlinks through guest posting, directory listings, and PDF submissions.",
      "Expanded organic keyword footprint across PLC, SCADA, and electrical panel manufacturing terms.",
    ],
    metrics: [
      {
        label: "Core Vertical",
        value: "PLC & SCADA",
        note: "Industrial B2B automation",
      },
      {
        label: "Panel Focus",
        value: "MCC/PCC/APFC",
        note: "Service & product SEO",
      },
      {
        label: "Off-Page Mix",
        value: "Links + PDFs",
        note: "B2B industrial outreach",
      },
    ],
  },
];

export const NEPTUNE_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "neptune-india",
    section: "neptune",
    scope: "Neptune Group Domain",
    featured: true,
    clientName: "Neptune India Limited",
    logo: withBasePath("/images/logos/neptune-india.png"),
    logoAlt: "Neptune India Limited official logo",
    roleTitle: "SEO & Performance Marketing",
    tagline:
      "Energy Management, Power Quality Solutions & EV Charging Infrastructure",
    websiteUrl: "https://www.neptuneindia.com/",
    websiteDisplay: "neptuneindia.com",
    industry: "Energy Management, Power Quality & EV Charging Infrastructure",
    workTags: [
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Google Ads",
      "Competitor Analysis",
      "GA4 & GSC",
    ],
    projectOverview:
      "Managing end-to-end SEO and Google Ads activities for Neptune India Limited, focusing on improving organic search visibility, website traffic, lead generation, and paid advertising performance across Power Factor Correction, Harmonic Filtration, POWERBUS Smart Energy Management Systems, and PowerSonic EV Charging Infrastructure.",
    businessObjectives: [
      "Grow high-intent B2B organic search visibility and website traffic across industrial power quality, smart EMS, and EV charging product/service lines.",
      "Scale qualified lead generation through structured Google Ads campaigns and conversion-focused landing pages.",
      "Improve paid search ROI through continuous A/B testing of ad creatives, headlines, and landing pages.",
    ],
    roleAndResponsibilities: [
      "On-Page SEO: Keyword research, search intent analysis, meta titles/descriptions, URL & heading structure, product/service page optimization, internal linking, and WordPress management.",
      "Off-Page SEO: Strategic link building, guest posting, backlink acquisition, competitor backlink analysis, and domain authority improvements.",
      "Technical SEO: Technical website audits, crawlability/indexability analysis, issue resolution, and site structure/performance optimization.",
      "Google Ads & Performance Marketing: Campaign planning & execution, keyword/search term analysis, ad copy & audience optimization, bid/budget management, A/B testing, and conversion tracking.",
      "Competitor Analysis & Reporting: Research across 5+ competitors (keyword gaps, ads, market positioning) and weekly/monthly GA4 & GSC ROI reporting.",
    ],
    categorizedResponsibilities: [
      {
        category: "On-Page SEO",
        items: [
          "Keyword research and search intent analysis.",
          "Meta title and meta description optimization.",
          "URL and heading structure optimization.",
          "Product and service page optimization.",
          "Internal linking and content optimization.",
          "WordPress website management.",
        ],
      },
      {
        category: "Off-Page SEO",
        items: [
          "Strategic link building.",
          "Guest posting.",
          "Backlink acquisition.",
          "Competitor backlink analysis.",
          "Domain authority improvement activities.",
        ],
      },
      {
        category: "Technical SEO",
        items: [
          "Technical website audits.",
          "Crawlability and indexability analysis.",
          "Identification and resolution of technical SEO issues.",
          "Website structure and performance optimization.",
        ],
      },
      {
        category: "Google Ads & Performance Marketing",
        items: [
          "Planning and executing Google Ads campaigns.",
          "Keyword targeting and search term analysis.",
          "Ad copy and audience optimization.",
          "Bid and budget management.",
          "Landing page optimization.",
          "A/B testing of ad creatives, headlines, and landing pages.",
          "Conversion tracking and campaign performance monitoring.",
        ],
      },
      {
        category: "Competitor Analysis",
        items: [
          "Research across 5+ competitors.",
          "Keyword gap analysis.",
          "Competitor advertising strategy analysis.",
          "Market positioning and content opportunity research.",
        ],
      },
      {
        category: "Analytics & Reporting",
        items: [
          "Google Analytics 4 (GA4).",
          "Google Search Console (GSC).",
          "Weekly and monthly performance reports.",
          "Traffic, clicks, impressions, CTR, conversions, and ROI monitoring.",
        ],
      },
    ],
    seoStrategies: [
      "Complete On-Page SEO across power quality, harmonic filtration, POWERBUS EMS, and PowerSonic EV charging product/service pages in WordPress.",
      "Technical website audits resolving crawlability, indexability, URL structure, and page performance bottlenecks.",
      "Strategic Off-Page SEO through guest posting, competitor backlink gap analysis, and domain authority building.",
    ],
    performanceMarketing: [
      "Planned and executed Google Ads campaigns with ongoing search term sculpting, negative keyword refinement, and bid/budget management.",
      "Optimized ad copy, audience segmentation, and landing page conversion elements with full conversion tracking.",
      "Verified campaign reporting achievements: 20% CTR improvement, 15% CPL reduction, and 10–12% conversion rate improvement through A/B testing.",
    ],
    verifiedHighlights: [
      {
        label: "CTR Improvement",
        value: "20%",
        note: "Verified by campaign reporting",
      },
      {
        label: "CPL Reduction",
        value: "15%",
        note: "Verified by campaign reporting",
      },
      {
        label: "Conversion Rate Lift",
        value: "10–12%",
        note: "Through A/B testing (verified)",
      },
    ],
    toolsAndTech: [
      "Google Search Console",
      "Google Analytics 4",
      "Google Ads",
      "SEMrush",
      "Ahrefs",
      "WordPress",
    ],
    keyAchievements: [
      "Last 3 Months Organic Search Performance: 365,000+ Total Impressions, 7,110+ Total Clicks, and ~1.95% Average CTR.",
      "Verified Paid Campaign Reporting Achievements: 20% CTR improvement, 15% CPL reduction, and 10–12% conversion rate improvement via A/B testing.",
      "Conducted competitor analysis across 5+ competitors covering keyword gaps, ad strategies, and market positioning.",
    ],
    metrics: [
      {
        label: "Total Impressions (3M)",
        value: "365,000+",
        note: "neptuneindia.com organic search",
      },
      {
        label: "Total Clicks (3M)",
        value: "7,110+",
        note: "neptuneindia.com organic search",
      },
      {
        label: "Average CTR (3M)",
        value: "~1.95%",
        note: "Last 3 months organic CTR",
      },
    ],
  },
  {
    id: "neptune-automatic",
    section: "neptune",
    scope: "Neptune Group Domain",
    featured: true,
    clientName: "Neptune Automatic Pvt. Ltd.",
    logo: withBasePath("/images/logos/neptune-automatic.png"),
    logoAlt: "Neptune Automatic Pvt. Ltd. official logo",
    roleTitle: "SEO & Performance Marketing",
    tagline:
      "Industrial Automation, Vehicle Access, Parking & Pedestrian Security",
    websiteUrl: "https://www.neptuneautomatic.com/",
    websiteDisplay: "neptuneautomatic.com",
    industry: "Industrial Automation, Access Control & Security Solutions",
    workTags: [
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Competitor Research",
      "Image & ALT SEO",
      "GA4 & GSC",
    ],
    projectOverview:
      "Managing SEO and digital marketing activities for Neptune Automatic Pvt. Ltd., focusing on improving organic visibility for industrial automation, vehicle access control, parking management, pedestrian access control, and security solutions (automatic boom barriers, hydraulic bollards, tripod & optical turnstiles, road blockers, and ANPR/RFID smart parking).",
    businessObjectives: [
      "Strengthen organic search rankings across product and category pages for boom barriers, bollards, turnstiles, smart parking, and perimeter security systems.",
      "Improve crawlability, Google Search Console indexing health, and image/ALT SEO across WordPress product catalogs.",
      "Support paid search acquisition and keyword opportunity expansion across industrial and infrastructure buyer segments.",
    ],
    roleAndResponsibilities: [
      "On-Page SEO: Product/service keyword research, product & category page optimization, meta titles/descriptions, URL/heading optimization, internal linking, WordPress optimization, and image/ALT text SEO.",
      "Off-Page SEO: Link-building campaigns, guest posting, backlink acquisition, and competitor backlink research.",
      "Technical SEO: Technical audits, crawlability/indexing analysis, issue identification, site structure optimization, and GSC indexing monitoring.",
      "Competitor & Keyword Research: Industry competitor analysis, product-specific keyword gap & search intent research, and new keyword opportunity discovery.",
      "Analytics & Google Ads: GSC/GA4 monitoring, weekly/monthly reporting, and Google Ads planning, copy, audience, bid/budget & conversion tracking where applicable.",
    ],
    categorizedResponsibilities: [
      {
        category: "On-Page SEO",
        items: [
          "Product and service keyword research.",
          "Product page and category page optimization.",
          "Meta titles and meta descriptions.",
          "URL and heading optimization.",
          "Internal linking strategy.",
          "Product content optimization.",
          "WordPress page optimization.",
          "Image SEO and ALT text optimization.",
        ],
      },
      {
        category: "Off-Page SEO",
        items: [
          "Link-building campaigns.",
          "Guest posting.",
          "Backlink acquisition.",
          "Competitor backlink research.",
          "Off-page authority-building activities.",
        ],
      },
      {
        category: "Technical SEO",
        items: [
          "Technical website audits.",
          "Website crawlability and indexing analysis.",
          "Identification of technical SEO issues.",
          "Website structure optimization.",
          "Monitoring Google Search Console indexing and search performance.",
        ],
      },
      {
        category: "Competitor & Keyword Research",
        items: [
          "Analysis of industry competitors.",
          "Product-specific keyword research.",
          "Keyword gap analysis.",
          "Search intent analysis.",
          "Identification of new product and service keyword opportunities.",
          "Competitor content and organic visibility analysis.",
        ],
      },
      {
        category: "Analytics & Reporting",
        items: [
          "Google Search Console performance monitoring.",
          "GA4 website analytics.",
          "Organic traffic and keyword performance analysis.",
          "Weekly and monthly reporting.",
          "Search visibility and landing page performance tracking.",
        ],
      },
      {
        category: "Google Ads & Marketing Activities",
        items: [
          "Google Ads campaign planning and execution, where applicable.",
          "Keyword and ad copy optimization.",
          "Audience targeting.",
          "Bid and budget optimization.",
          "Conversion tracking and campaign analysis.",
        ],
      },
    ],
    seoStrategies: [
      "Product and category page optimization in WordPress for automatic boom barriers, hydraulic bollards, pedestrian turnstiles, road blockers, and smart parking management.",
      "Image SEO, ALT text optimization, internal linking strategy, and clean URL/heading architecture.",
      "Technical SEO auditing and continuous Google Search Console indexing & search visibility monitoring.",
    ],
    performanceMarketing: [
      "Google Ads campaign planning and execution, where applicable, aligned with high-intent access control and parking automation product queries.",
      "Keyword and ad copy optimization, audience targeting, bid and budget optimization, and conversion tracking analysis.",
    ],
    toolsAndTech: [
      "Google Search Console",
      "Google Analytics 4",
      "Google Ads",
      "SEMrush",
      "Ahrefs",
      "WordPress",
    ],
    keyAchievements: [
      "Last 3 Months Organic Search Performance: 108,000+ Total Impressions, 4,300+ Total Clicks, and ~3.98% Average CTR.",
      "Optimized product & category pages, image ALT metadata, and internal linking across core physical security & automation solutions.",
      "Identified new product/service keyword opportunities via competitor gap and search intent research.",
    ],
    metrics: [
      {
        label: "Total Impressions (3M)",
        value: "108,000+",
        note: "neptuneautomatic.com organic search",
      },
      {
        label: "Total Clicks (3M)",
        value: "4,300+",
        note: "neptuneautomatic.com organic search",
      },
      {
        label: "Average CTR (3M)",
        value: "~3.98%",
        note: "Last 3 months organic CTR",
      },
    ],
  },
];

export const ALL_CASE_STUDIES: CaseStudyItem[] = [
  ...NEPTUNE_CASE_STUDIES,
  ...YRC_CASE_STUDIES,
];

export interface CustomToolModule {
  id: string;
  number: string;
  title: string;
  items: string[];
  integrations?: ("Google Search Console" | "Google Analytics 4")[];
}

export const NEPTUNE_CUSTOM_TOOLS = {
  eyebrow: "Neptune Experience · Marketing Technology",
  heading: "Custom Digital Marketing Tools & Automation",
  subtitle:
    "Building custom solutions to streamline SEO workflows, simplify marketing operations, automate reporting, and improve competitor research.",
  siteAuditor: {
    badge: "Tool 01 · Independently Developed All-in-One Platform",
    name: "Site Auditor",
    description:
      "Independently developed an integrated digital marketing tool that combines website SEO auditing, email marketing, and automated performance reporting in one platform.",
    modules: [
      {
        id: "seo-site-audit",
        number: "01",
        title: "SEO Site Audit",
        items: [
          "Website SEO auditing.",
          "Technical SEO analysis.",
          "On-page SEO checks.",
          "Identification of website optimization issues.",
          "SEO improvement opportunities.",
        ],
      },
      {
        id: "email-marketing",
        number: "02",
        title: "Email Marketing",
        items: [
          "Email marketing functionality.",
          "Campaign and email workflow management.",
          "Marketing communication management.",
        ],
      },
      {
        id: "automated-report-builder",
        number: "03",
        title: "Automated Report Builder",
        items: [
          "Google Search Console integration.",
          "Google Analytics 4 integration.",
          "Data integration from connected platforms.",
          "Website performance reporting.",
          "Organic impressions and clicks reporting.",
          "Traffic and performance analysis.",
        ],
        integrations: ["Google Search Console", "Google Analytics 4"],
      },
    ] as CustomToolModule[],
  },
  competitorAnalysisTool: {
    badge: "Tool 02 · Independently Developed",
    name: "Competitor Analysis Tool",
    description:
      "Independently developed a tool to simplify competitor research and identify SEO and digital marketing opportunities.",
    coreFeatures: [
      "Competitor website analysis.",
      "Competitor keyword research.",
      "Keyword gap analysis.",
      "Competitor SEO comparison.",
      "Content and website analysis.",
      "Competitor research insights.",
    ],
  },
  featuredAchievement: {
    badge: "Featured Achievement",
    heading: "From Digital Marketing Execution to Building Marketing Technology",
    paragraphs: [
      "Alongside managing SEO and performance marketing activities for Neptune India and Neptune Automatic, I independently developed two custom digital marketing tools to simplify marketing operations and improve workflow efficiency.",
      "The Site Auditor combines SEO auditing, email marketing, and analytics reporting with Google Search Console and Google Analytics 4 integrations. The second tool focuses on competitor analysis and research.",
      "These projects demonstrate my ability to combine digital marketing expertise with technical problem-solving, automation, and independent tool development.",
    ],
  },
};
