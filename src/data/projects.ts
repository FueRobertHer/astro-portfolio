import type { ImageMetadata } from "astro";
import nyaDesktopLight from "../assets/projects/nya-desktop-light.png";
import nyaDesktopDark from "../assets/projects/nya-desktop-dark.png";
import nyaMobileLight from "../assets/projects/nya-mobile-light.png";
import nyaMobileDark from "../assets/projects/nya-mobile-dark.png";
import castDesktopLight from "../assets/projects/cast-desktop-light.png";
import castDesktopDark from "../assets/projects/cast-desktop-dark.png";
import castMobileLight from "../assets/projects/cast-mobile-light.png";
import castMobileDark from "../assets/projects/cast-mobile-dark.png";
import tabbyLight from "../assets/projects/tabby-light.png";
import tabbyDark from "../assets/projects/tabby-dark.png";
import tabbyMobileLight from "../assets/projects/tabby-mobile-light.png";
import tabbyMobileDark from "../assets/projects/tabby-mobile-dark.png";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImages {
  desktopLight: ImageMetadata;
  desktopDark: ImageMetadata;
  mobileLight: ImageMetadata;
  mobileDark: ImageMetadata;
  mobileAspect: string;
  desktopAspect: string;
  alt: string;
}

export type ProjectLayout = "wide" | "half" | "compact";

export interface Project {
  title: string;
  layout: ProjectLayout;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  images?: ProjectImages;
}

export const projects: Project[] = [
  {
    title: "Nya",
    layout: "wide",
    summary:
      "Personal finance app that syncs banks, brokerages, and cards via Plaid to track net worth, spending, recurring bills, and retirement. Backfills daily net-worth history for gapless charts and caches Plaid reads in Redis.",
    stack: ["Next.js", "React", "TypeScript", "Bun", "Plaid", "Upstash Redis"],
    links: [
      {
        label: "Live demo",
        href: "https://demo.nya.observer/",
      },
    ],
    images: {
      desktopLight: nyaDesktopLight,
      desktopDark: nyaDesktopDark,
      mobileLight: nyaMobileLight,
      mobileDark: nyaMobileDark,
      mobileAspect: "aspect-[750/910]",
      desktopAspect: "md:aspect-[2400/1144]",
      alt: "Nya personal finance dashboard showing net worth chart, alerts, and monthly spending summary",
    },
  },
  {
    title: "Cast Guidance",
    layout: "half",
    summary:
      "Offline-first 5e character builder and live play sheet. Derives every stat on read from your choices (with manual overrides), tracks combat resources, and stores everything locally in IndexedDB.",
    stack: ["React", "TypeScript", "Vite", "Zustand", "IndexedDB"],
    links: [
      {
        label: "Live app",
        href: "https://cast-guidance.vercel.app",
      },
      {
        label: "Code",
        href: "https://github.com/FueRobertHer/cast-guidance",
      },
    ],
    images: {
      desktopLight: castDesktopLight,
      desktopDark: castDesktopDark,
      mobileLight: castMobileLight,
      mobileDark: castMobileDark,
      mobileAspect: "aspect-[780/945]",
      desktopAspect: "md:aspect-[2160/1550]",
      alt: "Cast Guidance character play sheet showing hit points, combat actions, and derived stats",
    },
  },
  {
    title: "TabbyNotes",
    layout: "half",
    summary:
      "Tabbed Markdown notebook for Firefox and Chrome with a live-preview CodeMirror editor, keyboard tab navigation, and local-only storage with portable Markdown import and export.",
    stack: ["TypeScript", "React", "WXT", "CodeMirror"],
    links: [
      {
        label: "Firefox Add-ons",
        href: "https://addons.mozilla.org/en-US/firefox/addon/tabbynotes/",
      },
      {
        label: "Code",
        href: "https://github.com/FueRobertHer/TabbyNotes",
      },
    ],
    images: {
      desktopLight: tabbyLight,
      desktopDark: tabbyDark,
      mobileLight: tabbyMobileLight,
      mobileDark: tabbyMobileDark,
      mobileAspect: "aspect-[1020/920]",
      desktopAspect: "md:aspect-[2160/1550]",
      alt: "TabbyNotes browser extension showing tabbed Markdown notes with live preview formatting",
    },
  },
  {
    title: "The Her Family",
    layout: "compact",
    summary:
      "A memorial site for my family to share photos, videos, and memories, with a custom media gallery and an admin panel for uploads and moderated comments.",
    stack: ["Astro", "Turso", "Tailwind CSS", "Cloudinary"],
    links: [
      {
        label: "Live site",
        href: "https://www.theherfamily.com",
      },
      {
        label: "Code",
        href: "https://github.com/FueRobertHer/her-family",
      },
    ],
  },
];
