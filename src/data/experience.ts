// Mirrors the resume in public/Fue_Her_Resume.pdf; update both together.
export const resumeHref = "/Fue_Her_Resume.pdf";
export const contactEmail = "fueroberther@gmail.com";

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/FueRobertHer" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fue-her/" },
];

export interface Role {
  title: string;
  company: string;
  dates: string;
  stack: string[];
  highlights: string[];
}

export interface ExperienceOverview {
  dates: string;
  role: string;
  team?: string;
  summary: string;
  stack: string[];
}

export const experienceOverview: ExperienceOverview[] = [
  {
    dates: "2022 to 2026",
    role: "Software Engineer, Atlassian",
    team: "Growth",
    summary:
      "Led the Growth team's personalization platform across 3 product lines (18 hand-built variants to 1,632 permutations) and 8 contextual-bandit ML experiments (+11.3% and +33.2% conversion lifts, roughly 60% of the program's attributed annual revenue impact). Re-architected experiment QA for concurrency (60 to 15 min), extended an internal AI agent platform to cut content ingest from 1+ day to ~2 hours, led cross-domain analytics across 8 repos, and mentored engineers and interns through promotion.",
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Contentful",
      "A/B Experimentation",
      "AI Agents",
    ],
  },
  {
    dates: "2020 to 2022",
    role: "Software Engineer I & II, Remesh",
    summary:
      "Built full-stack product features across Django, React, and a Go ML pipeline. Led the platform to WCAG A and AA accessibility compliance, trained engineers on 28+ language localization, and built internal developer tooling.",
    stack: ["Django", "Python", "React", "Go", "PostgreSQL", "WCAG A/AA"],
  },
];

export const roles: Role[] = [
  {
    title: "Software Engineer",
    company: "Atlassian (Growth)",
    dates: "Sept 2022 to Aug 2026",
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Contentful",
      "A/B Experimentation",
      "AI Agents",
    ],
    highlights: [
      "Led the platform engineering and experimentation program for ML personalization on high-traffic acquisition pages: 8 contextual-bandit experiments, shipping +11.3% and +33.2% conversion lifts (~60% of the program's attributed annual revenue impact).",
      "Designed and built the personalization platform (recommendation-service integration, reusable React components, headless-CMS models) and generalized it across 3 product lines, scaling 18 hand-built variants into 1,632 targeted permutations.",
      "Led a cross-functional campaign-analytics initiative spanning 8 repositories and 5+ web domains, closing marketing attribution gaps across 17 lead-capture forms while directing a junior engineer.",
      "Cut experiment QA from 60 to 15 minutes by re-architecting a serial validation pipeline for concurrency, and cut content ingest from over a day to ~2 hours by extending an internal AI agent platform.",
      "Removed 15,000+ stale legacy CMS pages and migrated 100+ pages to a headless CMS, cutting incident downtime from 3.4 to 2.3 hours and lifting search-crawl volume by 13,500+ pages; mentored engineers and interns through promotion.",
    ],
  },
  {
    title: "Software Engineer II",
    company: "Remesh",
    dates: "Nov 2021 to Jul 2022",
    stack: ["Django", "Python", "React", "Go"],
    highlights: [
      "Built and shipped full-stack features spanning Django, React, and a Go ML pipeline.",
      "Added image cropping and video captions for accessible media authoring, and trained engineers on localizing the platform into 28+ languages.",
    ],
  },
  {
    title: "Software Engineer I",
    company: "Remesh",
    dates: "Oct 2020 to Nov 2021",
    stack: ["Django", "React", "WCAG A/AA", "CCPA / GDPR"],
    highlights: [
      "Initiated semantic HTML and accessibility standards across the app to reach WCAG A and AA compliance, and implemented CCPA and GDPR privacy workflows.",
      "Built internal developer and testing tooling to automate repetitive local workflows across engineering.",
    ],
  },
];

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export const education: Education[] = [
  {
    degree: "Software Engineering Immersive",
    school: "App Academy",
    year: "2019",
  },
  {
    degree: "B.S. in Biology (Ecology & Evolution)",
    school: "University of California, Merced",
    year: "2013",
  },
];
