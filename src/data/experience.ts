import type { EmploymentEntry } from "@/types/content";

/**
 * Professional employment, most recent first. Kept in step with resume/resume.html, which
 * Taufeeq rebuilt from LinkedIn (November 2026): roles, periods, scope, highlights and stack.
 * Do not add metrics, team sizes, clients or achievements that haven't been confirmed.
 */
export const employment: EmploymentEntry[] = [
  {
    id: "mtr",
    company: "My Taxi Ride (MTR)",
    role: "Senior Android Developer",
    startLabel: "February 2021",
    startDate: "2021-02",
    endLabel: null,
    endDate: null,
    employmentType: "Professional employment",
    location: "New York · Remote",
    summary:
      "Lead Android developer across My Taxi Ride's app catalogue: taxi and medical-transport dispatch, customer booking, restaurant and retail POS, sales CRM and workplace attendance.",
    responsibilities: [
      "Lead developer of the driver app (10K+ downloads): job offers, navigation, real-time jobs over MQTT and push-to-talk over SignalR and WebRTC.",
      "Built the white-label customer booking app, released as a separate branded app for each taxi company.",
      "Built Lingrio solo, a sales CRM with a unified inbox and in-app WhatsApp calls, from first commit to Google Play in about five weeks.",
      "Built SmartPOS for waiters and store staff: live tables, orders to the POS and kitchen, split bills and offline barcode scanning.",
      "Built FacialClock solo, a face check-in attendance app using CameraX and ML Kit face detection.",
      "Reduced crash and ANR rates by restructuring background processing and main-thread work.",
    ],
    technologies: [
      "Java",
      "Kotlin",
      "Jetpack Compose",
      "Google Maps SDK",
      "MQTT",
      "SignalR",
      "WebRTC",
      "CameraX",
      "ML Kit",
      "Firebase",
      "Retrofit",
      "MVVM",
    ],
    links: [
      { label: "Company website", href: "https://mtr.care/", kind: "website" },
      {
        label: "MTR on Google Play",
        href: "https://play.google.com/store/apps/dev?id=8463082059817782937",
        kind: "google-play",
      },
    ],
  },
  {
    id: "brindasoft",
    company: "BrindaSoft",
    role: "Mobile Application Developer",
    startLabel: "March 2018",
    startDate: "2018-03",
    endLabel: "October 2022",
    endDate: "2022-10",
    employmentType: "Professional employment",
    location: "Lahore",
    summary:
      "Developed Android features for a scalable taxi platform, built on REST APIs and Firebase.",
    responsibilities: [
      "Real-time location tracking",
      "Driver–passenger communication",
      "Live trip updates",
      "REST API and Firebase integration",
    ],
    technologies: ["Kotlin", "Java", "Android SDK", "Firebase", "REST APIs"],
    links: [],
  },
];
