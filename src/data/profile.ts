import type { Profile } from "@/types/content";

const email: string | null = "taufeeqahmad2998@gmail.com";

/**
 * Personal details. Anything set to `null` (or flagged `isPlaceholder`) is not
 * verified yet and renders as a visible "pending" state on the site.
 * See README → "Content checklist".
 */
export const profile: Profile = {
  name: "Taufeeq Ahmad",
  initials: "TA",
  title: "Senior Android Developer",
  secondaryExpertise: "Full-Stack Web Development",
  positioning:
    "Senior Android Developer with 8+ years shipping production apps that businesses run on: dispatch and booking, restaurant POS, sales CRM and workplace attendance.",
  headline: "I build the Android apps businesses run on.",
  headlineAccents: ["businesses run on."],
  intro:
    "I'm Taufeeq Ahmad, a Senior Android Developer with 8+ years in Java and Kotlin. At My Taxi Ride I've shipped the driver and booking apps for US taxi companies, a restaurant POS staff app, a sales CRM with in-app calling and a face check-in attendance app. I also build my own products for Android and the web.",
  availability: {
    label: "Open to senior Android roles & freelance work · Remote",
    isPlaceholder: false,
  },
  email,
  // Generated from resume/resume.html with `pnpm resume`.
  resumeUrl: "/Taufeeq-Ahmad-Resume.pdf",
  socials: {
    github: { label: "GitHub", href: "https://github.com/taufeeqahmad21" },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/taufeeqahmad21" },
    email: { label: "Email", href: email ? `mailto:${email}` : null },
  },
};
