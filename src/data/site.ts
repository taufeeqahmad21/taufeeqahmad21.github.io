import { publishedAndroidApps } from "@/data/projects";
import type { NavItem, SectionCopy } from "@/types/content";

/** Primary navigation, in page order. */
export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Android career start (BrindaSoft, March 2018), from the resume. Used for the years stat. */
const careerStart = new Date(2018, 2, 1);
const yearsOfAndroid = Math.floor((Date.now() - careerStart.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

/** Hero proof points. Only facts confirmed on the resume; recomputed at build time. */
export const heroStats: { value: number; suffix?: string; label: string }[] = [
  { value: yearsOfAndroid, suffix: "+", label: "Years building Android apps" },
  { value: publishedAndroidApps.length, label: "Apps of mine live on Google Play" },
  { value: 4, label: "Industries: mobility, retail, sales, workplace" },
];

export const sections = {
  experience: {
    index: "01",
    eyebrow: "Experience",
    title: `${yearsOfAndroid}+ years shipping apps`,
    accent: "businesses depend on.",
    description:
      "Production Android for dispatch, booking, point of sale, sales CRM and workplace attendance, from the first commit to Google Play.",
  },
  work: {
    index: "02",
    eyebrow: "Work",
    title: "Apps I've built",
    accent: "and shipped.",
    description:
      "Five production apps from my role at My Taxi Ride, then the products I build on my own. All of them are live, and the screenshots come from their Google Play listings.",
  },
  about: {
    index: "03",
    eyebrow: "About",
    title: "Engineering with the",
    accent: "product in mind.",
  },
  contact: {
    index: "04",
    eyebrow: "Contact",
    title: "Have an idea? Let's build something",
    accent: "meaningful.",
    description:
      "I'm open to senior Android roles (remote), freelance projects and product collaborations. Email is the quickest way to reach me.",
  },
} satisfies Record<string, SectionCopy>;

export const about = {
  /** Large editorial statement at the top of the About section. */
  statement: {
    lead: "I build software people use at work all day,",
    accent: "so it has to be fast, stable and simple.",
  },
  paragraphs: [
    "Since 2018 I've built production Android apps. At My Taxi Ride I'm the lead Android developer across the company's catalogue: the driver app for taxi and medical-transport dispatch, a white-label booking app that ships under several taxi brands, SmartPOS for restaurants and shops, Lingrio for sales teams and FacialClock for workplace attendance.",
    "The hard parts are usually real-time or hardware: live jobs over MQTT, push-to-talk and in-app calls over SignalR and WebRTC, camera features with CameraX and ML Kit for barcode scanning and face detection, and background work that survives Android's limits. I write Java and Kotlin, structure apps with MVVM and Clean Architecture, and watch crash and ANR rates closely.",
    "Outside work I ship my own products end to end: Chat Toolbox on Google Play, Kalyvor, a web platform I co-founded and built with Next.js and TypeScript, and InvoiceFlow, now in development.",
  ],
};
