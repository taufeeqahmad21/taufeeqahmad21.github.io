import type { Project } from "@/types/content";
import chatToolboxChatReport from "@/assets/projects/chat-toolbox-chat-report.webp";
import chatToolboxDarkMode from "@/assets/projects/chat-toolbox-dark-mode.webp";
import chatToolboxDirectChat from "@/assets/projects/chat-toolbox-direct-chat.webp";
import chatToolboxIcon from "@/assets/projects/chat-toolbox-icon.png";
import chatToolboxOverview from "@/assets/projects/chat-toolbox-overview.webp";
import chatToolboxStatusSaver from "@/assets/projects/chat-toolbox-status-saver.webp";
import facialClock1 from "@/assets/projects/facialclock-1.jpg";
import facialClock2 from "@/assets/projects/facialclock-2.jpg";
import facialClockIcon from "@/assets/projects/facialclock-icon.png";
import kalyvorHome from "@/assets/projects/kalyvor-home.webp";
import kalyvorIcon from "@/assets/projects/kalyvor-icon.png";
import lingrio1 from "@/assets/projects/lingrio-1.jpg";
import lingrio2 from "@/assets/projects/lingrio-2.jpg";
import lingrio3 from "@/assets/projects/lingrio-3.jpg";
import lingrio4 from "@/assets/projects/lingrio-4.jpg";
import lingrioIcon from "@/assets/projects/lingrio-icon.png";
import mtrCustomer1 from "@/assets/projects/mtr-customer-01-home.jpg";
import mtrCustomer2 from "@/assets/projects/mtr-customer-02-vehicle.jpg";
import mtrCustomer3 from "@/assets/projects/mtr-customer-03-payment.jpg";
import mtrCustomer4 from "@/assets/projects/mtr-customer-04-search.jpg";
import mtrCustomer5 from "@/assets/projects/mtr-customer-05-package.jpg";
import mtrDriver1 from "@/assets/projects/mtr-driver-01-dashboard.jpg";
import mtrDriver2 from "@/assets/projects/mtr-driver-02-pickup.jpg";
import mtrDriver3 from "@/assets/projects/mtr-driver-03-create-job.jpg";
import mtrDriver4 from "@/assets/projects/mtr-driver-04-push-to-talk.jpg";
import mtrDriver5 from "@/assets/projects/mtr-driver-05-payments.jpg";
import mtrCustomerIcon from "@/assets/projects/mtr-customer-icon.png";
import mtrIcon from "@/assets/projects/mtr-icon.png";
import smartPos1 from "@/assets/projects/smartpos-01-tables.jpg";
import smartPos2 from "@/assets/projects/smartpos-02-menu.jpg";
import smartPos3 from "@/assets/projects/smartpos-03-send.jpg";
import smartPos4 from "@/assets/projects/smartpos-04-search.jpg";
import smartPos5 from "@/assets/projects/smartpos-05-carts.jpg";
import smartPosIcon from "@/assets/projects/smartpos-icon.png";

/**
 * Projects shown on the site, in display order.
 *
 * - `group: "work"` → apps built in my role at My Taxi Ride, shown first. `group: "own"` → my own products.
 * - `featured: true` → large showcase. `featured: false` → the "in development" panel below.
 * - `status` drives the badge and the main button: "published" (Android → "Google Play"),
 *   "live" (web → "Visit Website") or "in-development" (no links, "In Development").
 * - `links.live` / `links.source`: only set verified, public URLs. "Source Code" appears only
 *   when `source` is set.
 * - `details` and `features`: only facts the product itself states (store listing, website)
 *   or that are confirmed in my experience.
 * - `preview`: real screenshots (`image` for a website, `screenshots` for an app) or, until
 *   they exist, a code-drawn `mockup` that is labelled as such on the page.
 *
 * Screenshots and icons live in src/assets/projects/ and are imported statically.
 */
export const projects: Project[] = [
  /* ---------------- Shipped at My Taxi Ride ---------------- */
  {
    slug: "mtr-driver",
    name: "MTR Driver",
    group: "work",
    builtAt: "My Taxi Ride",
    category: "Dispatch · Android",
    platform: "android",
    status: "published",
    description:
      "The driver app for My Taxi Ride's dispatch platform, used by taxi, livery and non-emergency medical transport drivers in the US. Drivers register their vehicle, go online, accept or decline job offers, follow turn-by-turn navigation to the pickup and talk to dispatch with push-to-talk voice.",
    details: [
      { label: "Reach", text: "10K+ downloads on Google Play as My Taxi Ride System." },
      { label: "My role", text: "Lead Android developer on the current app: job and trip flows, maps, real-time updates, voice and stability." },
      { label: "Hard parts", text: "Real-time jobs over MQTT, push-to-talk over SignalR and WebRTC in long-running background services, and fewer crashes and ANRs." },
    ],
    features: ["Job offers", "Turn-by-turn navigation", "Push-to-talk", "Vehicle registration", "Driver earnings"],
    technologies: ["Java", "Kotlin", "Google Maps SDK", "MQTT", "SignalR", "WebRTC", "AWS Rekognition", "Firebase"],
    icon: mtrIcon,
    tint: "emerald",
    links: { live: "https://play.google.com/store/apps/details?id=com.passenger.mytaxi", source: null },
    preview: {
      kind: "screenshots",
      caption: "Screenshots · Google Play",
      images: [
        { src: mtrDriver1, alt: "MTR Driver: new trip requests on the dashboard, to accept or decline" },
        { src: mtrDriver2, alt: "MTR Driver: heading to the pickup, with the amount to collect" },
        { src: mtrDriver3, alt: "MTR Driver: creating a job by picking the route on the map" },
        { src: mtrDriver4, alt: "MTR Driver: push-to-talk to dispatch, press and hold" },
        { src: mtrDriver5, alt: "MTR Driver: fees and pending payments broken down" },
      ],
    },
    featured: true,
  },
  {
    slug: "mtr-customer",
    name: "Taxi Booking App",
    group: "work",
    builtAt: "My Taxi Ride",
    category: "Booking · Android",
    platform: "android",
    status: "published",
    description:
      "The customer app for My Taxi Ride's taxi and car service clients, live on Google Play as MTR Customer and under several US taxi brands, including Los Tios, Long Island Taxi and Chia Taxi. Customers book a ride or a package delivery, hire by the hour or reserve ahead, track their driver on the map, then rate the trip and tip.",
    details: [
      { label: "Architecture", text: "One white-label base app, released as a separately branded app for each taxi company." },
      { label: "My role", text: "Booking flow, maps and driver tracking, in-trip chat and calls, and each branded release." },
    ],
    features: ["Ride", "Package delivery", "Hourly hire", "Reservations", "Live driver tracking", "Ratings & tips"],
    technologies: ["Java", "Google Maps SDK", "MQTT", "Firebase", "Retrofit"],
    icon: mtrCustomerIcon,
    tint: "emerald",
    links: { live: "https://play.google.com/store/apps/details?id=com.mtr.user", source: null },
    preview: {
      kind: "screenshots",
      caption: "Screenshots · Google Play",
      images: [
        { src: mtrCustomer1, alt: "MTR Customer: home screen with ride, package, hourly and reserve" },
        { src: mtrCustomer2, alt: "MTR Customer: choosing a vehicle, including wheelchair access" },
        { src: mtrCustomer3, alt: "MTR Customer: paying by wallet, card or cash" },
        { src: mtrCustomer4, alt: "MTR Customer: finding a driver near you" },
        { src: mtrCustomer5, alt: "MTR Customer: sending or tracking a package" },
      ],
    },
    featured: true,
  },
  {
    slug: "smartpos",
    name: "SmartPOS",
    group: "work",
    builtAt: "My Taxi Ride",
    category: "Restaurant & Retail POS · Android",
    platform: "android",
    status: "published",
    description:
      "The staff app for restaurants and shops that run SmartPOS Pro at the counter. Waiters see every table live, take orders from the menu, send them straight to the POS and kitchen and split the bill by guest. Store staff scan barcodes, check stock and send baskets to the till.",
    details: [
      { label: "Users", text: "Waiters, store staff and managers, each seeing only what their role allows." },
      { label: "Hard parts", text: "Tables lock while someone works on them, so two people never change the same order. Barcode scanning works offline." },
      { label: "Languages", text: "English and Spanish." },
    ],
    features: ["Live tables", "Table orders", "Split bills", "Barcode scanning", "Stock lookup", "Baskets to the till"],
    technologies: ["Java", "CameraX", "ML Kit Barcode Scanning", "Retrofit", "Firebase Crashlytics"],
    icon: smartPosIcon,
    tint: "emerald",
    links: { live: "https://play.google.com/store/apps/details?id=com.mtr.smartpos", source: null },
    preview: {
      kind: "screenshots",
      caption: "Screenshots · Google Play",
      images: [
        { src: smartPos1, alt: "SmartPOS: every table, live, with occupied and free tables" },
        { src: smartPos2, alt: "SmartPOS: taking an order from the menu in seconds" },
        { src: smartPos3, alt: "SmartPOS: reviewing an order, then sending it to the table" },
        { src: smartPos4, alt: "SmartPOS: product search with prices and stock" },
        { src: smartPos5, alt: "SmartPOS: a cart sent straight to the cashier" },
      ],
    },
    featured: true,
  },
  {
    slug: "lingrio",
    name: "Lingrio",
    group: "work",
    builtAt: "My Taxi Ride",
    category: "Sales CRM & Messaging · Android",
    platform: "android",
    status: "published",
    description:
      "The Android app for Lingrio, a sales and messaging platform. One inbox for WhatsApp, Instagram, email and web chat, a sales pipeline board with lead cards and tasks, and WhatsApp audio calls right inside the app.",
    details: [
      { label: "Delivery", text: "Built solo, from the first commit to release on Google Play in about five weeks." },
      { label: "Team features", text: "Assign conversations, saved snippets, AI reply drafts, private notes and @mentions." },
      { label: "Hard parts", text: "In-app WhatsApp audio calls over WebRTC with a full-screen ringing screen, live updates over MQTT, and call recordings." },
    ],
    features: ["Unified inbox", "Sales pipeline", "WhatsApp calls", "Call recordings", "AI drafts", "Tasks"],
    technologies: ["Java", "WebRTC", "MQTT", "Firebase Cloud Messaging", "Media3", "Retrofit"],
    icon: lingrioIcon,
    tint: "blue",
    links: { live: "https://play.google.com/store/apps/details?id=com.mtr.lingrio", source: null },
    preview: {
      kind: "screenshots",
      caption: "Screenshots · Google Play",
      images: [
        { src: lingrio1, alt: "Lingrio unified inbox with WhatsApp, Instagram, web chat and email" },
        { src: lingrio2, alt: "Lingrio conversation with an AI reply draft" },
        { src: lingrio3, alt: "Lingrio sales pipeline board with deal stages" },
        { src: lingrio4, alt: "Lingrio lead card with the full activity feed" },
      ],
    },
    featured: true,
  },
  {
    slug: "facialclock",
    name: "FacialClock",
    group: "work",
    builtAt: "My Taxi Ride",
    category: "Workplace Attendance · Android",
    platform: "android",
    status: "published",
    description:
      "A workplace attendance app for a shared Android tablet or phone. Employees register with a photo, then check in and out, or start and end a break, by capturing their face with the device camera. Each check-in is stamped with the device location.",
    details: [
      { label: "Built for", text: "Fast, simple check-ins on one shared device at the workplace. Built solo." },
      { label: "Privacy", text: "Camera and location are used only at the moment of check-in." },
    ],
    features: ["Face check-in", "Breaks", "Employee registration", "Location stamp"],
    technologies: ["Java", "CameraX", "ML Kit Face Detection", "Location services", "Retrofit"],
    icon: facialClockIcon,
    tint: "blue",
    links: { live: "https://play.google.com/store/apps/details?id=com.mtr.mtrattendance", source: null },
    preview: {
      kind: "screenshots",
      orientation: "landscape",
      caption: "Screenshots · Google Play",
      images: [
        { src: facialClock1, alt: "FacialClock check-in screen with the camera preview, clock and check-in buttons" },
        { src: facialClock2, alt: "FacialClock employee registration with photo capture" },
      ],
    },
    featured: true,
  },

  /* ---------------- My own products ---------------- */
  {
    // Formerly "WA Toolbox"; renamed with the November 2026 redesign. Same Play listing.
    slug: "chat-toolbox",
    name: "Chat Toolbox",
    group: "own",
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
    group: "own",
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
    group: "own",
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

export const workProjects = projects.filter((p) => p.group === "work" && p.featured);
export const ownProjects = projects.filter((p) => p.group === "own" && p.featured);
export const additionalProjects = projects.filter((p) => !p.featured);
/** Apps live on Google Play, for the hero stat. */
export const publishedAndroidApps = projects.filter((p) => p.platform === "android" && p.status === "published");

/** MTR's full catalogue on Google Play, including the other branded taxi apps. */
export const mtrPlayCatalogue = "https://play.google.com/store/apps/dev?id=8463082059817782937";

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
