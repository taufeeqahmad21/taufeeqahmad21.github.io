import type { Project } from "@/types/content";
import chatToolboxChatReport from "@/assets/projects/chat-toolbox-chat-report.webp";
import chatToolboxDarkMode from "@/assets/projects/chat-toolbox-dark-mode.webp";
import chatToolboxDirectChat from "@/assets/projects/chat-toolbox-direct-chat.webp";
import chatToolboxIcon from "@/assets/projects/chat-toolbox-icon.png";
import chatToolboxOverview from "@/assets/projects/chat-toolbox-overview.webp";
import chatToolboxStatusSaver from "@/assets/projects/chat-toolbox-status-saver.webp";
import kalyvorHome from "@/assets/projects/kalyvor-home.webp";
import kalyvorIcon from "@/assets/projects/kalyvor-icon.png";

/**
 * Projects shown on the site, in display order.
 *
 * - `featured: true` → large showcase. `featured: false` → the "in development" panel below.
 * - `status` drives the badge and the main button: "published" (Android → "Google Play"),
 *   "live" (web → "Visit Website") or "in-development" (no links, "In Development").
 * - `links.live` / `links.source`: only set verified, public URLs. "Source Code" appears only
 *   when `source` is set.
 * - `details` and `features`: only facts the product itself states (store listing, website).
 * - `preview`: real screenshots (`image` for a website, `screenshots` for an app) or, until
 *   they exist, a code-drawn `mockup` that is labelled as such on the page.
 *
 * Screenshots and icons live in src/assets/projects/ and are imported statically.
 */
export const projects: Project[] = [
  {
    // Formerly "WA Toolbox"; renamed with the November 2026 redesign. Same Play listing.
    slug: "chat-toolbox",
    name: "Chat Toolbox",
    category: "Android Application",
    platform: "android",
    status: "published",
    description:
      "Every chat tool in one fast Android app: direct chat without saving numbers, a status saver, Chat Report, a video splitter, a storage cleaner and bulk messages. No sign-up, and everything runs on the phone.",
    details: [
      { label: "Platform", text: "Native Android app on Google Play, published under Kalyvor." },
      { label: "Product", text: "10 tools in one lightweight app, with dark mode, 6 colour themes and 6 languages." },
      { label: "Business", text: "Free with ads, plus a one-time Pro upgrade." },
    ],
    features: [
      "Direct Chat",
      "Status Saver",
      "Chat Report",
      "Video Splitter",
      "Cleaner",
      "Bulk Message",
      "Fancy Text",
      "Text Repeater",
      "QR Tools",
    ],
    technologies: ["Kotlin", "Android SDK", "AdMob"],
    icon: chatToolboxIcon,
    tint: "emerald",
    links: {
      live: "https://play.google.com/store/apps/details?id=com.watoolbox.app",
      source: null,
    },
    preview: {
      kind: "screenshots",
      caption: "Screenshots · Google Play",
      images: [
        { src: chatToolboxOverview, alt: "Chat Toolbox Google Play screenshot: home screen with every chat tool in one place" },
        { src: chatToolboxChatReport, alt: "Chat Toolbox Google Play screenshot: Chat Report showing a chat in numbers" },
        { src: chatToolboxStatusSaver, alt: "Chat Toolbox Google Play screenshot: Status Saver with save-all in one tap" },
        { src: chatToolboxDirectChat, alt: "Chat Toolbox Google Play screenshot: Direct Chat, messaging a number without saving it" },
        { src: chatToolboxDarkMode, alt: "Chat Toolbox Google Play screenshot: the home screen in dark mode" },
      ],
    },
    featured: true,
  },
  {
    slug: "kalyvor",
    name: "Kalyvor",
    category: "Productivity Web Platform",
    platform: "web",
    status: "live",
    description:
      "A tools-first productivity platform that brings online tools for PDFs, images, documents, developers and everyday calculations into one searchable place, usable without an account.",
    details: [
      {
        label: "Positioning",
        text: "One place for everyday online tools. Search for a tool, or describe the task and Kalyvor points to the right one.",
      },
      { label: "Experience", text: "No account and no setup. Every tool shares the same design language." },
      { label: "Built with", text: "Next.js, TypeScript and Tailwind CSS." },
    ],
    features: ["PDF", "Image", "Document", "Developer", "Calculators", "Utilities"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    icon: kalyvorIcon,
    tint: "blue",
    links: { live: "https://kalyvor.com/", source: null },
    preview: {
      kind: "image",
      src: kalyvorHome,
      alt: "Kalyvor homepage with tool search, quick actions and featured tool categories",
      caption: "Screenshot · kalyvor.com",
    },
    featured: true,
  },
  {
    slug: "invoiceflow",
    name: "InvoiceFlow",
    category: "Android Application",
    platform: "android",
    status: "in-development",
    description:
      "An invoice, estimate and receipt management application designed for freelancers and small businesses.",
    technologies: ["Kotlin", "Jetpack Compose", "Android"],
    tint: "violet",
    links: { live: null, source: null },
    preview: { kind: "mockup", variant: "android-invoice" },
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const additionalProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
