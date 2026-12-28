import { Award, Code, Smartphone } from "lucide-react";
import { portfolioProjects } from "@/src/constants/portfolioProjects";

export const profile = {
  name: "Zaid Rafiq",
  headline:
    "Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer | TypeScript • Node.js • NestJS | iOS & Android",
  role: "Senior React Native Developer",
  location: "156 Block M, Johar Town, Lahore, Pakistan",
  email: "zaid.rafiq.dev@gmail.com",
  summary:
    "Nearly five years of experience building production iOS, Android, and Next.js platforms—delivering 30+ applications across mobile and web. Led development of Styley (AI image generation) and designed a 5-interface real-time restaurant POS system. I specialize in React Native, TypeScript, Node.js, NestJS, and PostgreSQL—using AI-first engineering workflows and automated CI/CD to ship scalable products.",
  hero: {
    eyebrow: "FULL STACK MOBILE & AI-FIRST ENGINEERING",
    title: "Senior React Native Developer",
    subhead:
      "Senior React Native Developer | Full Stack Mobile Application Developer | AI-First Engineer | TypeScript • Node.js • NestJS | iOS & Android",
    description:
      "Nearly five years of experience building production iOS, Android, and Next.js platforms—delivering 30+ applications across mobile and web. I specialize in React Native, TypeScript, Node.js, NestJS, and PostgreSQL—using AI-first engineering workflows, real-time architectures, and automated CI/CD to ship scalable products.",
    primaryCta: "Explore projects",
    secondaryCta: "Download Resume",
  },
  about:
    "I build production-focused mobile and full-stack applications for real-world business use. My work spans consumer applications, two-sided marketplaces, multi-app POS systems, and real-time service platforms—combining React Native, TypeScript, Node.js, NestJS, PostgreSQL, and automated CI/CD to ship dependable iOS, Android, and Next.js products.",
  publicLinks: {
    website: "https://www.zaidi.pro/",
    linkedin: "https://www.linkedin.com/in/zaid-rafiq-a6132128a/",
    github: "https://github.com/zaidrafiq01",
    facebook: "https://www.facebook.com/zaid.rafiq.568",
    instagram: "https://www.instagram.com/zaidi789",
    portfolioPdf: "/downloads/zaid-rafiq-portfolio.pdf",
    resumePdf: "/Zaid_Rafiq_Resume.pdf",
  },
};

const stats = [
  { label: "Years Experience", value: "4+", icon: Award },
  { label: "Grouped Case Studies", value: "16+", icon: Code },
  { label: "Mobile & Web Apps", value: "30+", icon: Smartphone },
];

const experiences = [
  {
    title: "Senior Mobile App Developer (React Native)",
    company: "Future Dev Solutions",
    icon: "/icons/react.png",
    location: "Lahore, Pakistan",
    duration: "Nov 2024 – Present",
    description:
      "Leading production mobile and full-stack product delivery across iOS, Android, and Next.js—architecting multi-interface POS ecosystems, dual-app marketplaces, geospatial rental platforms, and automated CI/CD release pipelines.",
    achievements: [
      "Architected a modular Restaurant POS ecosystem with five interfaces sharing order updates in real time.",
      "Led the end-to-end launch of HumRahi across iOS and Android with verified matchmaking and subscriptions.",
      "Engineered NeighborHold and NeighborHolder dual-app parcel-holding marketplace across iOS and Android.",
      "Built GloBar salon POS applications for booking, payments, staff scheduling, and tablet check-in.",
      "Delivered geospatial and real-time workflows using Node.js, NestJS, PostgreSQL, PostGIS, and WebSockets.",
      "Automated store releases and monitoring with Fastlane, GitHub Actions, Bitbucket Pipelines, Stallion OTA, and Sentry.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "PostGIS",
      "WebSockets",
      "Fastlane",
      "CI/CD",
    ],
  },
  {
    title: "React Native Developer → Project Lead (Styley)",
    company: "The First Sol",
    icon: "/icons/supabase.png",
    location: "Lahore, Pakistan",
    duration: "Jan 2023 – Nov 2024",
    description:
      "Progressed from React Native Developer to Project Lead on Styley AI image generation, coordinating team delivery, mobile UI architecture, subscription billing, and backend integrations.",
    achievements: [
      "Led core features and UI architecture for Styley AI image generation.",
      "Integrated Supabase, third-party AI APIs, and in-app subscription/payment workflows.",
      "Improved performance and production stability through profiling, debugging, and refactoring.",
      "Coordinated sprint delivery, code reviews, and App Store / Google Play release readiness.",
    ],
    technologies: [
      "React Native",
      "Supabase",
      "TypeScript",
      "Push Notifications",
      "In-App Purchases",
    ],
  },
  {
    title: "React Native Developer",
    company: "Xentro Solutions",
    icon: "/icons/firebase.png",
    location: "Lahore, Pakistan",
    duration: "Jan 2022 – Jan 2023",
    description:
      "Developed production mobile applications using Firebase, Firestore, Google Maps API, Twilio SMS verification, and Realm offline-first storage.",
    achievements: [
      "Developed React Native apps using Firebase Auth, Firestore, and real-time listeners.",
      "Integrated Google Maps API and Twilio SMS verification workflows.",
      "Built offline-first local persistence with Realm.",
      "Managed application state with Redux Toolkit and integrated REST APIs.",
    ],
    technologies: [
      "React Native",
      "Firebase",
      "Firestore",
      "Google Maps API",
      "Twilio",
      "Realm",
    ],
  },
];

export const education = [
  {
    degree: "MS Computer Science",
    institution: "The Islamia University of Bahawalpur",
    period: "2022 – 2024",
  },
  {
    degree: "BS Computer Science",
    institution: "The Islamia University of Bahawalpur",
    period: "2017 – 2021",
  },
];

export const services = [
  {
    title: "Cross-platform mobile development",
    description:
      "Build and maintain production-focused React Native applications for Android and iOS.",
  },
  {
    title: "Web development",
    description:
      "Develop responsive React and Next.js interfaces and connect existing platforms to backend services.",
  },
  {
    title: "API & third-party integration",
    description:
      "Connect application features to authentication, data, payment gateways and service workflows.",
  },
  {
    title: "Architecture & production delivery",
    description:
      "Plan modular application architecture, maintainable components, testing, CI/CD and release workflows.",
  },
];

const projects = portfolioProjects.map((project) => ({
  ...project,
  live: project.demo,
}));

const skillsData = [
  // Payments, Maps & Mobile
  { name: "React Native", category: "Payments, Maps & Mobile", icon: "/icons/react.png" },
  { name: "Expo", category: "Payments, Maps & Mobile", icon: "/icons/expo.png" },
  { name: "TypeScript", category: "Payments, Maps & Mobile", icon: "/icons/typescript.png" },
  { name: "JavaScript (ES6+)", category: "Payments, Maps & Mobile", icon: "/icons/javascript.png" },
  { name: "Redux Toolkit", category: "Payments, Maps & Mobile", icon: "/icons/redux.png" },
  { name: "React Native Skia", category: "Payments, Maps & Mobile", icon: "/icons/skia.svg" },
  { name: "iOS", category: "Payments, Maps & Mobile", icon: "/icons/ios.png" },
  { name: "Android", category: "Payments, Maps & Mobile", icon: "/icons/android.png" },
  { name: "RevenueCat", category: "Payments, Maps & Mobile", icon: "/icons/revenuecat.svg" },
  { name: "StoreKit", category: "Payments, Maps & Mobile", icon: "/icons/storekit.svg" },
  { name: "Google Play Billing", category: "Payments, Maps & Mobile", icon: "/icons/google_play_billing.svg" },
  { name: "Stripe", category: "Payments, Maps & Mobile", icon: "/icons/stripe.svg" },
  { name: "AdMob", category: "Payments, Maps & Mobile", icon: "/icons/admob.svg" },
  { name: "Mapbox", category: "Payments, Maps & Mobile", icon: "/icons/mapbox.svg" },
  { name: "Adapty", category: "Payments, Maps & Mobile", icon: "/icons/adapty.png" },
  { name: "Adyen", category: "Payments, Maps & Mobile", icon: "/icons/adyen.png" },
  { name: "Stallion OTA", category: "Payments, Maps & Mobile", icon: "/icons/stallion_ota.svg" },

  // Backend & Data
  { name: "Node.js", category: "Backend & Data", icon: "/icons/node_js.png" },
  { name: "NestJS", category: "Backend & Data", icon: "/icons/nest_js.png" },
  { name: "PostgreSQL", category: "Backend & Data", icon: "/icons/postgresql.png" },
  { name: "PostGIS", category: "Backend & Data", icon: "/icons/postgis.svg" },
  { name: "WebSockets", category: "Backend & Data", icon: "/icons/websocket.png" },
  { name: "REST APIs", category: "Backend & Data", icon: "/icons/rest.png" },
  { name: "GraphQL", category: "Backend & Data", icon: "/icons/graphql.png" },
  { name: "Firebase", category: "Backend & Data", icon: "/icons/firebase.png" },
  { name: "Supabase", category: "Backend & Data", icon: "/icons/supabase.png" },
  { name: "Realm", category: "Backend & Data", icon: "/icons/realm.png" },

  // Web
  { name: "Next.js", category: "Web", icon: "/icons/next_js.png" },
  { name: "React", category: "Web", icon: "/icons/react.png" },
  { name: "Tailwind CSS", category: "Web", icon: "/icons/tailwind_css.png" },
  { name: "Vercel", category: "Web", icon: "/icons/vercel.png" },

  // Delivery & DevOps
  { name: "Fastlane", category: "Delivery & DevOps", icon: "/icons/fastlane.svg" },
  { name: "GitHub Actions", category: "Delivery & DevOps", icon: "/icons/github_actions.svg" },
  { name: "Bitbucket Pipelines", category: "Delivery & DevOps", icon: "/icons/bitbucket_pipelines.svg" },
  { name: "Docker", category: "Delivery & DevOps", icon: "/icons/docker.png" },
  { name: "Sentry", category: "Delivery & DevOps", icon: "/icons/sentry.svg" },
  { name: "Self-Hosted CI/CD", category: "Delivery & DevOps", icon: "/icons/self_hosted_cicd.svg" },
  { name: "Git", category: "Delivery & DevOps", icon: "/icons/git.png" },
  { name: "GitHub", category: "Delivery & DevOps", icon: "/icons/github.png" },
  { name: "Bitbucket", category: "Delivery & DevOps", icon: "/icons/bitbucket.png" },
  { name: "CI/CD", category: "Delivery & DevOps", icon: "/icons/ci_cd.png" },
  { name: "Jira", category: "Delivery & DevOps", icon: "/icons/jira.png" },
  { name: "Android Studio", category: "Delivery & DevOps", icon: "/icons/android_studio.png" },
  { name: "Xcode", category: "Delivery & DevOps", icon: "/icons/xcode.png" },
];

const categories = [
  "Payments, Maps & Mobile",
  "Backend & Data",
  "Web",
  "Delivery & DevOps",
];

export { stats, experiences, projects, skillsData, categories };
