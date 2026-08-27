import { GITHUB_HREF } from "@/lib/site";

export type ProjectWidth = "narrow" | "wide" | "xl";

export type ProjectMediaKind = "image" | "video" | "scene" | "none";

export interface ProjectMediaItem {
  label: string;
  src?: string;
  alt?: string;
  cover?: boolean;
  sprite?: {
    columns: number;
    rows: number;
    fps: number;
  };
  march?: boolean;
}

export type SectionLayout =
  | "mosaic"
  | "banner"
  | "specimen"
  | "hero"
  | "forms"
  | "gallery";

export interface ProjectSection {
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
  media?: ProjectMediaItem[];
  layout?: SectionLayout;
}

export interface ProjectGithubRepo {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  body: string;
  role: string;
  stack: string[];
  href?: string;
  hrefLabel?: string;
  githubHref?: string | ProjectGithubRepo[];
  devpostHref?: string;
  logoSrc?: string;
  width: ProjectWidth;
  media: {
    kind: ProjectMediaKind;
    src?: string;
    poster?: string;
    items?: ProjectMediaItem[];
  };
  sections?: ProjectSection[];
  closingMedia?: ProjectMediaItem;
  tintHsl?: { h: number; s: number; l: number };
  enabled: boolean;
  // headline stat shown alongside role/access on the intro spread; only
  // set when there's a real measured result behind it (no invented numbers).
  headlineMetric?: { value: string; label: string };
}

export const WIDTH_VW: Record<ProjectWidth, number> = {
  narrow: 64,
  wide: 88,
  xl: 116,
};

export const PROJECTS: Project[] = [
  {
    id: "edulink",
    index: "01.",
    name: "EduLink",
    tagline: "school payments & administration platform.",
    body: "a multi-tenant platform handling tuition and fee payments for schools end-to-end - enrollment, invoicing, payment processing, and admin reporting in one system. tuned sql indexes and reworked slow api paths to cut end-to-end payment workflow time by ~28%, meaningfully improving transaction reliability across tenants.",
    role: "solo",
    stack: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "Hibernate/JPA"],
    githubHref: `${GITHUB_HREF}/edulink`,
    width: "wide",
    media: { kind: "none" },
    sections: [
      {
        eyebrow: "performance",
        title: "28% faster payment workflows, tenant by tenant.",
        body: "the slowest part of the platform was the payment workflow itself - lookups against unindexed columns and chatty API calls that did more round trips than they needed to. profiling the hot paths, adding targeted composite indexes, and collapsing redundant API calls brought end-to-end workflow time down by roughly 28% and made transaction outcomes far more consistent across schools sharing the same infrastructure.",
        points: [
          "SQL index tuning on the highest-traffic payment queries",
          "Reduced redundant API round-trips in the payment flow",
          "~28% reduction in end-to-end payment workflow time",
          "Improved transaction reliability across multi-tenant schools",
        ],
      },
    ],
    tintHsl: { h: 217, s: 100, l: 53 },
    headlineMetric: { value: "28%", label: "faster payment workflows" },
    enabled: true,
  },
  {
    id: "codetracker",
    index: "02.",
    name: "CodeTracker",
    tagline: "a lightweight tracker for developer productivity.",
    body: "codetracker logs coding activity and surfaces it back as simple, readable stats - time spent, languages touched, commit cadence - so the feedback loop on \"what did i actually get done\" doesn't depend on memory.",
    role: "solo",
    stack: ["TypeScript", "Node.js", "REST APIs"],
    githubHref: `${GITHUB_HREF}/codetracker`,
    width: "narrow",
    media: { kind: "none" },
    tintHsl: { h: 21, s: 100, l: 50 },
    enabled: true,
  },
  {
    id: "caribbeanbiz",
    index: "03.",
    name: "CaribbeanBiz",
    tagline: "a real estate listing platform built for slow networks.",
    body: "a listing search platform where a meaningful share of users are on slow or unreliable mobile connections. optimized the underlying postgresql queries and layered redis-backed caching in front of the hottest search paths, accelerating listing search performance by ~45%.",
    role: "solo",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "REST APIs"],
    githubHref: `${GITHUB_HREF}/caribbeanbiz`,
    width: "wide",
    media: { kind: "none" },
    sections: [
      {
        eyebrow: "performance",
        title: "45% faster search, built for slow-network users.",
        body: "listing search was the core interaction and the slowest one - broad geo + filter queries hitting postgres cold on every request. query optimization plus a redis caching layer in front of the most frequent search patterns cut search latency by roughly 45%, with the biggest gains showing up for users on the slowest connections, who felt it the most.",
        points: [
          "PostgreSQL query optimization on geo + filter search",
          "Redis-backed caching layer for high-frequency searches",
          "~45% faster listing search performance",
          "Tuned specifically for users on slow-network conditions",
        ],
      },
    ],
    tintHsl: { h: 333, s: 76, l: 49 },
    headlineMetric: { value: "45%", label: "faster listing search" },
    enabled: true,
  },
  {
    id: "car-price-prediction",
    index: "04.",
    name: "Car Price Prediction",
    tagline: "a regression model for used-car price estimation.",
    body: "a regression-based machine learning model for estimating used-car prices from mileage, year, condition, and brand tier. feature engineering on those signals got the model to 92% prediction accuracy on held-out test data.",
    role: "solo",
    stack: ["Python", "scikit-learn", "pandas", "Feature Engineering"],
    githubHref: `${GITHUB_HREF}/car-price-prediction`,
    width: "narrow",
    media: { kind: "none" },
    sections: [
      {
        eyebrow: "modeling",
        title: "92% accuracy from feature engineering, not a bigger model.",
        body: "most of the accuracy gain came from feature engineering rather than model complexity: encoding brand into meaningful tiers, normalizing mileage against vehicle age, and cleaning condition labels into a consistent scale. the resulting regression model hit 92% prediction accuracy on the test split.",
        points: [
          "Feature engineering on mileage, year, condition, and brand tier",
          "Regression model trained and validated on held-out test data",
          "92% prediction accuracy for used-car price estimation",
        ],
      },
    ],
    tintHsl: { h: 262, s: 82, l: 58 },
    headlineMetric: { value: "92%", label: "prediction accuracy" },
    enabled: true,
  },
  {
    id: "smartspectra-macos",
    index: "05.",
    name: "SmartSpectra macOS",
    tagline: "a native SwiftUI app for camera-based vitals.",
    body: "a native macOS SwiftUI app, built and run directly in Xcode, that links against the SmartSpectra C++ SDK via Homebrew. it shows a live camera preview alongside real-time validation status, breathing metrics, cardio metrics, and trend traces - camera-based vitals monitoring running natively on the desktop.",
    role: "solo",
    stack: ["Swift", "SwiftUI", "C++", "Xcode", "Computer Vision"],
    githubHref: `${GITHUB_HREF}/smartspectra-swiftui-macos-example`,
    width: "wide",
    media: { kind: "none" },
    sections: [
      {
        eyebrow: "native integration",
        title: "swiftui frontend, c++ sdk underneath.",
        body: "the SmartSpectra C++ SDK (installed via Homebrew) does the actual signal processing; the SwiftUI layer wraps it in a native macOS experience - live camera preview, validation state, and real-time breathing and cardio metrics rendered as trend traces as they update.",
        points: [
          "Native SwiftUI macOS app, built and run in Xcode",
          "Links against the SmartSpectra C++ SDK via Homebrew",
          "Live camera preview with real-time validation status",
          "Breathing and cardio metrics rendered as live trend traces",
        ],
      },
    ],
    tintHsl: { h: 101, s: 67, l: 37 },
    enabled: true,
  },
];

export function getEnabledProjects(): Project[] {
  return PROJECTS.filter((p) => p.enabled);
}
