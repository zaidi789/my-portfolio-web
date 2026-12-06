import { Award, Code, Smartphone } from "lucide-react";
import { portfolioProjects } from "@/src/constants/portfolioProjects";

export const profile = {
  name: "Zaid Rafiq",
  headline: "Senior React Native Engineer | Mobile & Web Product Engineering",
  role: "Senior React Native Engineer",
  location: "Lahore, Pakistan",
  summary:
    "Senior React Native Engineer experienced in building production mobile applications for real-world business use. I specialise in scalable multi-application systems, POS platforms and service-based applications, with a focus on clean architecture, performance and stable delivery across Android and iOS.",
  hero: {
    eyebrow: "MOBILE & WEB PRODUCT ENGINEERING",
    title: "Building dependable digital products, from architecture to release.",
    description:
      "Nearly five years of professional software development experience across mobile marketplaces, business applications and connected product ecosystems. I specialise in React Native and TypeScript, with additional web development experience using Next.js.",
    primaryCta: "Explore projects",
    secondaryCta: "Download portfolio",
  },
  about:
    "I build production-focused mobile applications for real-world business use. My work spans consumer applications, two-sided marketplaces, multi-app POS systems and service platforms. I focus on clean architecture, dependable integrations, performance and practical UI decisions, helping teams move from product requirements to maintainable iOS and Android applications.",
  publicLinks: {
    website: "https://www.zaidi.pro/",
    linkedin: "https://www.linkedin.com/in/zaid-rafiq-a6132128a/",
    portfolioPdf: "/downloads/zaid-rafiq-portfolio.pdf",
    resumePdf: "/Zaid_Resume.pdf",
  },
};

const stats = [
  { label: "Years Experience", value: "4+", icon: Award },
  { label: "Grouped Case Studies", value: "13+", icon: Code },
  { label: "Mobile & Web Apps", value: "25+", icon: Smartphone },
];

const experiences = [
  {
    title: "Senior Mobile App Developer (React Native)",
    company: "Future Dev Solutions",
    icon: "/icons/react.png",
    location: "Lahore, Pakistan",
    duration: "Nov 2024 – Present",
    description:
      "Spearheading production mobile applications across Android and iOS including multi-interface POS ecosystems, dual-app marketplaces, and salon management systems.",
    achievements: [
      "Architected a modular Restaurant POS ecosystem across Customer, Kitchen, Kiosk and Admin interfaces.",
      "Led the end-to-end launch of HumRahi, a live verified matrimonial platform.",
      "Engineered NeighborHold and NeighborHolder dual-app parcel-holding marketplace.",
      "Built GloBar salon applications for booking, payments and scheduling.",
      "Maintained CI/CD pipelines and integrated payment gateways and third-party APIs.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Firebase",
      "Supabase",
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
      "Progressed from React Native Developer to Project Lead on Styley AI image generation, coordinating team delivery, UI architecture, and backend integrations.",
    achievements: [
      "Led core features and UI architecture for Styley AI image generation.",
      "Integrated Supabase and third-party APIs and payment services.",
      "Improved performance and production stability through debugging and refactoring.",
      "Coordinated team delivery and code quality.",
    ],
    technologies: [
      "React Native",
      "Supabase",
      "TypeScript",
      "Push Notifications",
      "Payment Integration",
    ],
  },
  {
    title: "React Native Developer",
    company: "Xentro Solutions",
    icon: "/icons/firebase.png",
    location: "Lahore, Pakistan",
    duration: "Jan 2022 – Jan 2023",
    description:
      "Developed production mobile applications using Firebase, Firestore, Google Maps API, Twilio SMS, and Realm offline storage.",
    achievements: [
      "Developed React Native apps using Firebase and real-time data.",
      "Integrated Google Maps and Twilio SMS services.",
      "Built offline-first functionality with Realm.",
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
  { name: "React Native", category: "Mobile", icon: "/icons/react.png" },
  { name: "Expo", category: "Mobile", icon: "/icons/expo.png" },
  { name: "TypeScript", category: "Mobile", icon: "/icons/typescript.png" },
  { name: "JavaScript (ES6+)", category: "Mobile", icon: "/icons/javascript.png" },
  { name: "Redux Toolkit", category: "Mobile", icon: "/icons/redux.png" },
  { name: "iOS", category: "Mobile", icon: "/icons/ios.png" },
  { name: "Android", category: "Mobile", icon: "/icons/android.png" },

  { name: "Next.js", category: "Web", icon: "/icons/next_js.png" },
  { name: "React", category: "Web", icon: "/icons/react.png" },
  { name: "Tailwind CSS", category: "Web", icon: "/icons/tailwind_css.png" },
  { name: "Vercel", category: "Web", icon: "/icons/vercel.png" },

  { name: "REST APIs", category: "Data & Integrations", icon: "/icons/rest.png" },
  { name: "GraphQL", category: "Data & Integrations", icon: "/icons/graphql.png" },
  { name: "Firebase", category: "Data & Integrations", icon: "/icons/firebase.png" },
  { name: "Supabase", category: "Data & Integrations", icon: "/icons/supabase.png" },
  { name: "Realm", category: "Data & Integrations", icon: "/icons/realm.png" },
  { name: "Adapty", category: "Data & Integrations", icon: "/icons/adapty.png" },
  { name: "Adyen", category: "Data & Integrations", icon: "/icons/adyen.png" },

  { name: "Git", category: "Delivery", icon: "/icons/git.png" },
  { name: "GitHub", category: "Delivery", icon: "/icons/github.png" },
  { name: "Bitbucket", category: "Delivery", icon: "/icons/bitbucket.png" },
  { name: "CI/CD", category: "Delivery", icon: "/icons/ci_cd.png" },
  { name: "Jira", category: "Delivery", icon: "/icons/jira.png" },
  { name: "Android Studio", category: "Delivery", icon: "/icons/android_studio.png" },
  { name: "Xcode", category: "Delivery", icon: "/icons/xcode.png" },
];

const categories = [
  "Mobile",
  "Web",
  "Data & Integrations",
  "Delivery",
];

export { stats, experiences, projects, skillsData, categories };
