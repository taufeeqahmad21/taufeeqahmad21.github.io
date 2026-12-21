import { profile } from "@/data/profile";

/**
 * Absolute public URL of the site, including any GitHub Pages sub-path, without a
 * trailing slash. Set by the deploy workflow; falls back to localhost for development.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteMeta = {
  title: `${profile.name} | ${profile.title}`,
  shortTitle: profile.name,
  description: `Portfolio of ${profile.name}, a Senior Android Developer with 8+ years shipping production apps in Java and Kotlin: taxi dispatch and booking, restaurant POS, a sales CRM with in-app calling and workplace attendance, plus web products with Next.js and TypeScript.`,
  keywords: [
    "Taufeeq Ahmad",
    "Senior Android Developer",
    "Android Developer",
    "Android app developer",
    "Taxi dispatch app",
    "Restaurant POS app",
    "CRM app",
    "WebRTC",
    "MQTT",
    "Software Engineer",
    "Kotlin",
    "Jetpack Compose",
    "Next.js",
    "TypeScript",
    "Full-Stack Developer",
  ],
};

export const ogImage = {
  /** Relative to metadataBase so it picks up the GitHub Pages sub-path. */
  url: "og-image.png",
  width: 1200,
  height: 630,
  alt: `${profile.name} | ${profile.title}`,
};
