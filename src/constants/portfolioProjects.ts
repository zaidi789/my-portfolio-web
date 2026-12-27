import { LucideIcon, Smartphone, Globe, Layers, Shield, Monitor, Calendar, Sparkles, Gamepad2, Trophy } from "lucide-react";

export interface ProjectLink {
  label: string;
  url: string;
  kind: "website" | "android" | "ios";
}

export interface ProjectImage {
  src: string;
  alt: string;
  kind:
    | "actual-screenshot"
    | "editorial-title-card"
    | "conceptual-diagram"
    | "approved-concept";
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectApplicationModule {
  name: string;
  description: string;
  links: ProjectLink[];
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  aliases: string[];
  /** Domain category used for filtering and case study classification */
  domainCategory:
    | "Mobility & Transportation"
    | "Consumer & Marketplace"
    | "Business & POS"
    | "Digital Safety"
    | "Digital Signage"
    | "Event Technology"
    | "AI & Creative"
    | "Mobile Gaming"
    | "Sports Marketplace";
  /** Legacy category key for compatibility */
  category: "mobile" | "web" | "devops";
  platforms: string[];
  featured: boolean;
  priority: number;
  tagline: string;
  shortDescription: string;
  description: string;
  image: string;
  type: string;
  icon: LucideIcon;
  /** Verified project-specific technologies only; empty when unconfirmed */
  technologies: string[];
  confirmedTechnologies: string[];
  features: string[];
  featureDetails: { title: string; description: string }[];
  userJourney: string[];
  caseStudy: {
    problem: string;
    solution: string;
    engineeringFocus: string;
    engineeringConsiderations: string[];
  };
  contribution: {
    evidence: "resume-supported" | "portfolio-listed";
    role: string;
    description: string | null;
  };
  links: ProjectLink[];
  applications: ProjectApplicationModule[];
  accent: string;
  tags: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  seo: {
    title: string;
    description: string;
  };
  github: string;
  demo: string;
  role: string;
  duration: string;
  retainedFromExisting?: boolean;
}

export const projectDomainCategories = [
  "Mobility & Transportation",
  "Consumer & Marketplace",
  "Business & POS",
  "Digital Safety",
  "Digital Signage",
  "Event Technology",
  "AI & Creative",
  "Mobile Gaming",
  "Sports Marketplace",
] as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "evdrop",
    slug: "evdrop",
    title: "EVDrop",
    aliases: ["EV Drop", "EVdrop"],
    domainCategory: "Mobility & Transportation",
    category: "mobile",
    platforms: ["iOS", "Android"],
    featured: true,
    priority: 1,
    tagline: "Electric mobility for passenger rides and parcel delivery.",
    shortDescription:
      "Electric-vehicle marketplace connecting passengers and parcel customers with EV drivers across bikes, auto-rickshaws and cars.",
    description:
      "Electric-vehicle marketplace connecting passengers and parcel customers with EV drivers across bikes, auto-rickshaws and cars.",
    image: "/images/projects/evdrop/01-evdrop-mobility-and-delivery.webp",
    type: "iOS & Android · Mobility & Delivery",
    icon: Smartphone,
    technologies: ["Marketplace", "Maps", "Ride-hailing", "Delivery"],
    confirmedTechnologies: [],
    features: [
      "Multiple EV categories",
      "Flexible fare offers",
      "Parcel delivery",
      "Driver verification",
      "Trip communication",
      "Account safeguards",
    ],
    featureDetails: [
      {
        title: "Multiple EV categories",
        description: "Ride requests for bikes, auto-rickshaws and cars.",
      },
      {
        title: "Flexible fare offers",
        description: "Passengers propose fares and drivers can respond.",
      },
      {
        title: "Parcel delivery",
        description: "Create parcel requests and coordinate pickup and delivery.",
      },
      {
        title: "Driver verification",
        description: "Identity and electric-vehicle verification workflows.",
      },
      {
        title: "Trip communication",
        description: "Live tracking, in-app chat and status notifications.",
      },
      {
        title: "Account safeguards",
        description: "Face ID support and one active session policy.",
      },
    ],
    userJourney: [
      "Choose ride or parcel",
      "Enter pickup and destination",
      "Submit request and negotiate fare",
      "Driver confirms",
      "Track and complete",
    ],
    caseStudy: {
      problem:
        "EV drivers need access to both ride and delivery demand, while customers need a clear way to choose transport and coordinate a trip.",
      solution:
        "A multi-role marketplace that brings ride requests, parcel bookings, fare offers, driver verification and trip coordination together.",
      engineeringFocus:
        "Mobile engineering focus: connected driver and customer journeys, marketplace state transitions, location-aware interactions, API integration and release readiness.",
      engineeringConsiderations: [
        "Keep ride and parcel state transitions explicit.",
        "Treat location permissions and disconnected states carefully.",
        "Validate fare response and cancellation behaviour across devices.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://evdrop.site/",
        kind: "website",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.fds.evdrop.app",
        kind: "android",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/app/id6799107193",
        kind: "ios",
      },
    ],
    applications: [],
    accent: "#16A34A",
    tags: ["Marketplace", "Maps", "Ride-hailing", "Delivery"],
    cover: {
      src: "/images/projects/evdrop/01-evdrop-mobility-and-delivery.webp",
      alt: "AI-generated promotional concept for EVDrop: EVDrop Mobility And Delivery",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1448,
      height: 1086,
    },
    gallery: [
      {
        src: "/images/projects/evdrop/01-evdrop-mobility-and-delivery.webp",
        alt: "AI-generated promotional concept for EVDrop: EVDrop Mobility And Delivery",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/evdrop/02-evdrop-ride-and-delivery.webp",
        alt: "AI-generated promotional concept for EVDrop: EVDrop Ride And Delivery",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      title: "EVDrop | Zaid Rafiq – Project Portfolio",
      description:
        "Electric mobility for passenger rides and parcel delivery. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.fds.evdrop.app",
    role: "Mobile development portfolio project",
    duration: "Live on Google Play & App Store",
  },
  {
    id: "janahai",
    slug: "janahai",
    title: "JanaHai",
    aliases: ["Jana Hai", "JanaHai carpool"],
    domainCategory: "Mobility & Transportation",
    category: "mobile",
    platforms: ["Web", "Android"],
    featured: true,
    priority: 2,
    tagline:
      "Scheduled carpooling built around journeys drivers already plan to make.",
    shortDescription:
      "Ride-sharing marketplace for drivers publishing planned trips and passengers searching for seats or posting ride requests.",
    description:
      "Ride-sharing marketplace for drivers publishing planned trips and passengers searching for seats or posting ride requests.",
    image: "/images/projects/janahai/04-janahai-main-cover.webp",
    type: "Android & Web · Scheduled Carpooling",
    icon: Smartphone,
    technologies: ["Marketplace", "Carpooling", "Booking"],
    confirmedTechnologies: [],
    features: [
      "Publish planned rides",
      "Find a ride",
      "Seat requests",
      "Trip coordination",
      "Trust tools",
      "Payment options",
    ],
    featureDetails: [
      {
        title: "Publish planned rides",
        description: "Drivers specify route, departure, available seats and fare.",
      },
      {
        title: "Find a ride",
        description: "Passengers search scheduled trips and post demand.",
      },
      {
        title: "Seat requests",
        description: "Drivers accept, decline or counter requests.",
      },
      {
        title: "Trip coordination",
        description: "Chat, trip tracking and notifications.",
      },
      {
        title: "Trust tools",
        description: "Verification badges, ratings, reports and blocking.",
      },
      {
        title: "Payment options",
        description: "Cash and JazzCash where enabled.",
      },
    ],
    userJourney: [
      "Publish or search route",
      "Review ride details",
      "Request a seat",
      "Coordinate with driver",
      "Share journey",
    ],
    caseStudy: {
      problem:
        "People travelling similar routes need a convenient way to share trips without treating the service as an on-demand taxi platform.",
      solution:
        "A scheduled ride marketplace connecting route and date discovery with seat requests, driver responses and communication.",
      engineeringFocus:
        "Mobile engineering focus: role-specific trip creation, discovery, booking, chat and status workflows.",
      engineeringConsiderations: [
        "Distinguish seat inventory from whole-vehicle bookings.",
        "Represent pending, countered and confirmed requests clearly.",
        "Avoid exposing unnecessary location or identity data.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://janahai.site/",
        kind: "website",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.janahai.mobile",
        kind: "android",
      },
    ],
    applications: [],
    accent: "#15803D",
    tags: ["Marketplace", "Carpooling", "Booking"],
    cover: {
      src: "/images/projects/janahai/04-janahai-main-cover.webp",
      alt: "AI-generated promotional concept for JanaHai: JanaHai Main Cover",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1448,
      height: 1086,
    },
    gallery: [
      {
        src: "/images/projects/janahai/04-janahai-main-cover.webp",
        alt: "AI-generated promotional concept for JanaHai: JanaHai Main Cover",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/janahai/01-janahai-driver-app.webp",
        alt: "AI-generated promotional concept for JanaHai: JanaHai Driver App",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/janahai/02-janahai-ride-discovery.webp",
        alt: "AI-generated promotional concept for JanaHai: JanaHai Ride Discovery",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/janahai/03-janahai-shared-journey.webp",
        alt: "AI-generated promotional concept for JanaHai: JanaHai Shared Journey",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      title: "JanaHai | Zaid Rafiq – Project Portfolio",
      description:
        "Scheduled carpooling built around journeys drivers already plan to make. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.janahai.mobile",
    role: "Mobile development portfolio project",
    duration: "Live on Google Play",
  },
  {
    id: "humrahi",
    slug: "humrahi",
    title: "HumRahi",
    aliases: ["Hum Rahi", "HumRahi Matrimonial", "Hamsafar", "Hamsafar — Matchmaking platform"],
    domainCategory: "Consumer & Marketplace",
    category: "mobile",
    platforms: ["iOS", "Android"],
    featured: true,
    priority: 3,
    tagline: "Verified matrimonial and matchmaking experience.",
    shortDescription:
      "Consumer matrimonial platform designed around secure user matching, profiles and subscriptions.",
    description:
      "Consumer matrimonial platform designed around secure user matching, profiles and subscriptions.",
    image: "/images/projects/humrahi/01-humrahi-main-cover.webp",
    type: "iOS & Android · Verified Matchmaking",
    icon: Smartphone,
    technologies: ["Matchmaking", "Consumer", "Subscriptions"],
    confirmedTechnologies: [],
    features: [
      "Profile discovery",
      "Verification",
      "Secure matching",
      "Subscriptions",
    ],
    featureDetails: [
      {
        title: "Profile discovery",
        description: "Browse potential matches through a structured experience.",
      },
      {
        title: "Verification",
        description: "Support a verified matrimonial platform.",
      },
      {
        title: "Secure matching",
        description: "Connect users through secure matching workflows.",
      },
      {
        title: "Subscriptions",
        description: "Support subscription-related access and account workflows.",
      },
    ],
    userJourney: [
      "Onboarding",
      "Profile setup",
      "Discover potential matches",
      "Manage interactions and subscription",
    ],
    caseStudy: {
      problem:
        "Matrimonial discovery requires trustworthy profiles and a user experience that supports meaningful connections.",
      solution:
        "A mobile matchmaking experience combining structured discovery with account and subscription workflows.",
      engineeringFocus:
        "Led the end-to-end launch of HumRahi, a live verified matrimonial platform managing secure user matches and subscriptions.",
      engineeringConsiderations: [
        "Keep sensitive profile information appropriately protected.",
        "Handle subscription and access states consistently.",
        "Validate critical journeys before release.",
      ],
    },
    contribution: {
      evidence: "resume-supported",
      role: "End-to-end launch lead / Senior Mobile App Developer at Future Dev Solutions",
      description:
        "Led the end-to-end launch of HumRahi, a live verified matrimonial platform managing secure user matches and subscriptions.",
    },
    links: [
      {
        label: "Website",
        url: "https://humrahi.net/",
        kind: "website",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.fds.humrahi.app",
        kind: "android",
      },
    ],
    applications: [],
    accent: "#BE185D",
    tags: ["Matchmaking", "Consumer", "Subscriptions"],
    cover: {
      src: "/images/projects/humrahi/01-humrahi-main-cover.webp",
      alt: "AI-generated promotional concept for HumRahi: HumRahi Main Cover",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1536,
      height: 1024,
    },
    gallery: [
      {
        src: "/images/projects/humrahi/01-humrahi-main-cover.webp",
        alt: "AI-generated promotional concept for HumRahi: HumRahi Main Cover",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1536,
        height: 1024,
      },
      {
        src: "/images/projects/humrahi/02-humrahi-app-showcase.webp",
        alt: "AI-generated promotional concept for HumRahi: HumRahi App Showcase",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1600,
        height: 961,
      },
      {
        src: "/images/projects/humrahi/03-humrahi-brand-and-features.webp",
        alt: "AI-generated promotional concept for HumRahi: HumRahi Brand And Features",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1600,
        height: 961,
      },
      {
        src: "/images/projects/humrahi/04-humrahi-mobile-ui.webp",
        alt: "AI-generated promotional concept for HumRahi: HumRahi Mobile UI",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1600,
        height: 960,
      },
    ],
    seo: {
      title: "HumRahi | Zaid Rafiq – Project Portfolio",
      description:
        "Verified matrimonial and matchmaking experience. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.fds.humrahi.app",
    role: "End-to-end launch lead",
    duration: "Live on iOS & Android",
  },
  {
    id: "neighborhold",
    slug: "neighborhold",
    title: "NeighborHold & NeighborHolder",
    aliases: [
      "Neighbor Hold",
      "NeighborHolder",
      "Neighborholder",
      "NeighborHold Customer",
      "NeighborHold Host",
      "NeighborHold — Parcel holding",
    ],
    domainCategory: "Consumer & Marketplace",
    category: "mobile",
    platforms: ["iOS", "Android"],
    featured: true,
    priority: 4,
    tagline: "A connected customer and host parcel-holding marketplace.",
    shortDescription:
      "Dual-app ecosystem connecting people needing parcels received and held with local hosts who accept, store and hand them over.",
    description:
      "Dual-app ecosystem connecting people needing parcels received and held with local hosts who accept, store and hand them over.",
    image: "/images/projects/neighborhold/01-neighborhold-customer-app.webp",
    type: "iOS & Android · Dual-App Marketplace",
    icon: Layers,
    technologies: ["Two-sided marketplace", "Parcel holding", "Verification"],
    confirmedTechnologies: [],
    features: [
      "Customer discovery",
      "Request coordination",
      "Host availability",
      "Photo verification",
      "Secure collection",
      "Host earnings",
    ],
    featureDetails: [
      {
        title: "Customer discovery",
        description: "Find suitable nearby hosts for parcel holding.",
      },
      {
        title: "Request coordination",
        description: "Submit requests and follow parcel status.",
      },
      {
        title: "Host availability",
        description: "Manage profile, verification and availability.",
      },
      {
        title: "Photo verification",
        description: "Support receipt and handoff with photo evidence.",
      },
      {
        title: "Secure collection",
        description: "Coordinate storage and customer collection.",
      },
      {
        title: "Host earnings",
        description: "Review earnings and transaction history.",
      },
    ],
    userJourney: [
      "Find a host",
      "Submit parcel request",
      "Host accepts and receives parcel",
      "Parcel held securely",
      "Customer collection",
    ],
    caseStudy: {
      problem:
        "Customers need dependable parcel receipt and collection options, while hosts need clear request, availability and earnings workflows.",
      solution:
        "Two complementary mobile apps supporting discovery, identity verification, parcel handling and secure handoff.",
      engineeringFocus:
        "Engineered NeighborHold and NeighborHolder as a dual-app parcel holding and earning ecosystem connecting users and hosts.",
      engineeringConsiderations: [
        "Maintain role boundaries between customers and hosts.",
        "Model parcel receipt and handoff as auditable states.",
        "Handle photo evidence and private information carefully.",
      ],
    },
    contribution: {
      evidence: "resume-supported",
      role: "Senior Mobile App Developer at Future Dev Solutions",
      description:
        "Engineered NeighborHold and NeighborHolder as a dual-app parcel holding and earning ecosystem connecting users and hosts.",
    },
    links: [
      {
        label: "Website",
        url: "https://neighborhold.us/",
        kind: "website",
      },
      {
        label: "Customer Android",
        url: "https://play.google.com/store/apps/details?id=com.fds.neighborhold.mobile.app",
        kind: "android",
      },
      {
        label: "Customer iOS",
        url: "https://apps.apple.com/app/id6769408187",
        kind: "ios",
      },
      {
        label: "Host Android",
        url: "https://play.google.com/store/apps/details?id=com.fds.neighborholder.mobile.app",
        kind: "android",
      },
      {
        label: "Host iOS",
        url: "https://apps.apple.com/app/id6769388142",
        kind: "ios",
      },
    ],
    applications: [
      {
        name: "NeighborHold",
        description:
          "Customer-side parcel discovery, request and collection experience.",
        links: [
          {
            label: "Customer Android",
            url: "https://play.google.com/store/apps/details?id=com.fds.neighborhold.mobile.app",
            kind: "android",
          },
          {
            label: "Customer iOS",
            url: "https://apps.apple.com/app/id6769408187",
            kind: "ios",
          },
        ],
      },
      {
        name: "NeighborHolder",
        description:
          "Host-side availability, parcel receipt, handoff and earnings experience.",
        links: [
          {
            label: "Host Android",
            url: "https://play.google.com/store/apps/details?id=com.fds.neighborholder.mobile.app",
            kind: "android",
          },
          {
            label: "Host iOS",
            url: "https://apps.apple.com/app/id6769388142",
            kind: "ios",
          },
        ],
      },
    ],
    accent: "#2563EB",
    tags: ["Two-sided marketplace", "Parcel holding", "Verification"],
    cover: {
      src: "/images/projects/neighborhold/01-neighborhold-customer-app.webp",
      alt: "AI-generated promotional concept for NeighborHold & NeighborHolder: NeighborHold Customer App",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1448,
      height: 1086,
    },
    gallery: [
      {
        src: "/images/projects/neighborhold/01-neighborhold-customer-app.webp",
        alt: "AI-generated promotional concept for NeighborHold & NeighborHolder: NeighborHold Customer App",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/neighborhold/03-neighborholder-marketplace.webp",
        alt: "AI-generated promotional concept for NeighborHold & NeighborHolder: NeighborHolder Marketplace",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/neighborhold/04-neighborholder-service-provider.webp",
        alt: "AI-generated promotional concept for NeighborHold & NeighborHolder: NeighborHolder Service Provider",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      title: "NeighborHold & NeighborHolder | Zaid Rafiq – Project Portfolio",
      description:
        "A connected customer and host parcel-holding marketplace. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.fds.neighborhold.mobile.app",
    role: "Senior Mobile App Developer",
    duration: "Live on iOS & Android",
  },
  {
    id: "globar",
    slug: "globar",
    title: "GloBar – Salon Management Ecosystem",
    aliases: [
      "Globar",
      "Glo Bar",
      "Glo Bar — Multi-tenant salon POS",
      "GloBar Customer",
      "GloBar Staff",
      "GloBar Kiosk",
      "Juliet Nails",
    ],
    domainCategory: "Business & POS",
    category: "mobile",
    platforms: ["iOS", "Android", "Tablet"],
    featured: true,
    priority: 5,
    tagline: "Connected customer, staff and self-service salon experiences.",
    shortDescription:
      "Salon applications covering booking, payments, scheduling, operational workflows and tablet-based check-in.",
    description:
      "Multi-tenant salon management POS and ecosystem: customer app for browsing services, booking, and payments; staff app for scheduling, orders, payroll, and tips; and tablet check-in kiosk.",
    image: "/projects/jtnails.png",
    type: "iOS, Android & Tablet · Salon POS",
    icon: Smartphone,
    technologies: ["Salon", "POS", "Kiosk", "Business operations"],
    confirmedTechnologies: [],
    features: [
      "Customer app",
      "Staff app",
      "Self-service kiosk",
      "Connected operations",
    ],
    featureDetails: [
      {
        title: "Customer app",
        description: "Salon services, bookings and payment-related journeys.",
      },
      {
        title: "Staff app",
        description: "Scheduling and staff operational workflows.",
      },
      {
        title: "Self-service kiosk",
        description:
          "Tablet interface for walk-in service selection and ticket creation.",
      },
      {
        title: "Connected operations",
        description: "Coordinate the customer experience with salon processes.",
      },
    ],
    userJourney: [
      "Customer books or arrives",
      "Select service or check in",
      "Create ticket if using kiosk",
      "Staff handles service",
    ],
    caseStudy: {
      problem:
        "Salon customers, staff and walk-in visitors need different interfaces that support a coherent operational journey.",
      solution:
        "A connected ecosystem of customer and staff mobile apps with an in-store check-in kiosk.",
      engineeringFocus:
        "Built salon management mobile applications covering booking, payments, scheduling and operational workflows at Future Dev Solutions. The portfolio also includes the kiosk check-in experience.",
      engineeringConsiderations: [
        "Adapt layouts to handheld and tablet interaction.",
        "Keep role-specific workflows clear.",
        "Validate handoffs and operational state updates.",
      ],
    },
    contribution: {
      evidence: "resume-supported",
      role: "Senior Mobile App Developer at Future Dev Solutions",
      description:
        "Built salon management mobile applications covering booking, payments, scheduling and operational workflows at Future Dev Solutions. The portfolio also includes the kiosk check-in experience.",
    },
    links: [
      {
        label: "Website",
        url: "https://globarpos.com/",
        kind: "website",
      },
      {
        label: "Customer Android",
        url: "https://play.google.com/store/apps/details?id=com.jtnails.customer.app",
        kind: "android",
      },
      {
        label: "Customer iOS",
        url: "https://apps.apple.com/app/id6754753956",
        kind: "ios",
      },
      {
        label: "Staff Android",
        url: "https://play.google.com/store/apps/details?id=com.juliet.nails.staff",
        kind: "android",
      },
      {
        label: "Staff iOS",
        url: "https://apps.apple.com/app/id6754751624",
        kind: "ios",
      },
    ],
    applications: [
      {
        name: "GloBar Customer",
        description: "Customer-facing service and booking app.",
        links: [
          {
            label: "Customer Android",
            url: "https://play.google.com/store/apps/details?id=com.jtnails.customer.app",
            kind: "android",
          },
          {
            label: "Customer iOS",
            url: "https://apps.apple.com/app/id6754753956",
            kind: "ios",
          },
        ],
      },
      {
        name: "GloBar Staff",
        description: "Staff scheduling and operational app.",
        links: [
          {
            label: "Staff Android",
            url: "https://play.google.com/store/apps/details?id=com.juliet.nails.staff",
            kind: "android",
          },
          {
            label: "Staff iOS",
            url: "https://apps.apple.com/app/id6754751624",
            kind: "ios",
          },
        ],
      },
      {
        name: "GloBar Kiosk",
        description:
          "In-store tablet check-in and ticketing; no public store link supplied.",
        links: [],
      },
    ],
    accent: "#9F1239",
    tags: ["Salon", "POS", "Kiosk", "Business operations"],
    cover: {
      src: "/projects/jtnails.png",
      alt: "GloBar – Salon Management Ecosystem interface preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/jtnails.png",
        alt: "GloBar salon management application preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "GloBar – Salon Management Ecosystem | Zaid Rafiq – Project Portfolio",
      description:
        "Connected customer, staff and self-service salon experiences. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://globarpos.com/",
    role: "Senior Mobile App Developer",
    duration: "Live product",
  },
  {
    id: "scamsword",
    slug: "scamsword",
    title: "Scam Sword",
    aliases: ["ScamSword", "Scam sword"],
    domainCategory: "Digital Safety",
    category: "mobile",
    platforms: ["iOS"],
    featured: false,
    priority: 6,
    tagline: "Community-driven scam reporting and awareness.",
    shortDescription:
      "Digital safety mobile application focused on suspicious-identity searches, community reporting and evidence-related workflows.",
    description:
      "Digital safety mobile application focused on suspicious-identity searches, community reporting and evidence-related workflows.",
    image: "/images/projects/scamsword/01-scamsword-main-cover.webp",
    type: "iOS · Digital Safety",
    icon: Shield,
    technologies: ["Community", "Reporting", "Safety"],
    confirmedTechnologies: [],
    features: [
      "Search",
      "Community reports",
      "Evidence workflows",
      "Safety awareness",
    ],
    featureDetails: [
      {
        title: "Search",
        description:
          "Explore available information about suspicious identities or contact details.",
      },
      {
        title: "Community reports",
        description: "Submit and review scam-related reports.",
      },
      {
        title: "Evidence workflows",
        description: "Provide relevant supporting information.",
      },
      {
        title: "Safety awareness",
        description:
          "Present reporting information clearly without promising guaranteed protection.",
      },
    ],
    userJourney: [
      "Search or review suspicious activity",
      "Review available reports",
      "Submit supporting information",
      "Explore community information",
    ],
    caseStudy: {
      problem:
        "People need understandable information and reporting tools when encountering potentially suspicious online activity.",
      solution:
        "A safety-oriented mobile experience that helps users review information and contribute reports.",
      engineeringFocus:
        "Mobile engineering focus: reporting journeys, evidence handling, information presentation and API-connected functionality.",
      engineeringConsiderations: [
        "Avoid implying unverified reports are proven facts.",
        "Design evidence upload and error states carefully.",
        "Keep sensitive report information appropriately protected.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://www.scamsword.com/",
        kind: "website",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/app/id6760142135",
        kind: "ios",
      },
    ],
    applications: [],
    accent: "#0369A1",
    tags: ["Community", "Reporting", "Safety"],
    cover: {
      src: "/images/projects/scamsword/01-scamsword-main-cover.webp",
      alt: "AI-generated promotional concept for Scam Sword: ScamSword Main Cover",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1448,
      height: 1086,
    },
    gallery: [
      {
        src: "/images/projects/scamsword/01-scamsword-main-cover.webp",
        alt: "AI-generated promotional concept for Scam Sword: ScamSword Main Cover",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/scamsword/02-scamsword-app-showcase.webp",
        alt: "AI-generated promotional concept for Scam Sword: ScamSword App Showcase",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/scamsword/03-scamsword-workflow.webp",
        alt: "AI-generated promotional concept for Scam Sword: ScamSword Workflow",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/scamsword/04-scamsword-feature-showcase.webp",
        alt: "AI-generated promotional concept for Scam Sword: ScamSword Feature Showcase",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      title: "Scam Sword | Zaid Rafiq – Project Portfolio",
      description:
        "Community-driven scam reporting and awareness. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://apps.apple.com/app/id6760142135",
    role: "Mobile development portfolio project",
    duration: "Live on App Store",
  },
  {
    id: "kisko",
    slug: "kisko",
    title: "Kisko",
    aliases: ["Kisko digital signage", "Kisko — Digital signage"],
    domainCategory: "Digital Signage",
    category: "mobile",
    platforms: ["iOS", "Android"],
    featured: false,
    priority: 7,
    tagline: "Manage connected digital displays from a central experience.",
    shortDescription:
      "Digital signage platform for pairing display devices, organising screens and managing remote content.",
    description:
      "Digital signage platform for pairing display devices, organising screens and managing remote content.",
    image: "/projects/orbydisplay.png",
    type: "iOS & Android · Digital Signage",
    icon: Monitor,
    technologies: ["Screen management", "QR pairing", "Media"],
    confirmedTechnologies: [],
    features: [
      "Device pairing",
      "Screen management",
      "Device grouping",
      "Remote content",
    ],
    featureDetails: [
      {
        title: "Device pairing",
        description:
          "Connect displays using QR code or device identification.",
      },
      {
        title: "Screen management",
        description: "Organise connected displays.",
      },
      {
        title: "Device grouping",
        description: "Group related screens for easier management.",
      },
      {
        title: "Remote content",
        description:
          "Manage media and display content from a central experience.",
      },
    ],
    userJourney: [
      "Pair display",
      "Organise devices",
      "Select content",
      "Manage remote screens",
    ],
    caseStudy: {
      problem:
        "Businesses operating multiple displays need a simpler way to organise devices and update digital content.",
      solution:
        "A centralised screen-management experience covering device pairing, groups and remote display workflows.",
      engineeringFocus:
        "Mobile engineering focus: device connectivity, media workflows and accessible business interfaces.",
      engineeringConsiderations: [
        "Account for disconnected or unavailable displays.",
        "Present device pairing feedback and group state clearly.",
        "Keep media and content workflows responsive.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://kisko.store/",
        kind: "website",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.fds.kisko.app",
        kind: "android",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/app/id6759954607",
        kind: "ios",
      },
    ],
    applications: [],
    accent: "#0891B2",
    tags: ["Screen management", "QR pairing", "Media"],
    cover: {
      src: "/projects/orbydisplay.png",
      alt: "Kisko digital signage interface preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/orbydisplay.png",
        alt: "Kisko digital signage screen management preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Kisko | Zaid Rafiq – Project Portfolio",
      description:
        "Manage connected digital displays from a central experience. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.fds.kisko.app",
    role: "Mobile development portfolio project",
    duration: "Live on iOS & Android",
  },
  {
    id: "foodmood",
    slug: "foodmood",
    title: "FoodMood",
    aliases: ["Food Mood", "FoodMood signage"],
    domainCategory: "Digital Signage",
    category: "mobile",
    platforms: ["Android", "Connected displays"],
    featured: false,
    priority: 8,
    tagline: "Restaurant-focused digital menu and screen management.",
    shortDescription:
      "Digital signage for restaurants, designed to manage menus, promotions, media and connected screens.",
    description:
      "Digital signage for restaurants, designed to manage menus, promotions, media and connected screens.",
    image: "/images/projects/foodmood/01-foodmood-dashboard.webp",
    type: "Android & Displays · Digital Signage",
    icon: Monitor,
    technologies: ["Restaurant", "Screen management", "Media"],
    confirmedTechnologies: [],
    features: [
      "Digital menus",
      "Device pairing",
      "Media management",
      "Screen groups",
      "Remote control",
    ],
    featureDetails: [
      {
        title: "Digital menus",
        description: "Present menu and promotional content on displays.",
      },
      {
        title: "Device pairing",
        description: "Connect screens through QR/device ID.",
      },
      {
        title: "Media management",
        description: "Manage images and video content.",
      },
      {
        title: "Screen groups",
        description: "Organise related devices or locations.",
      },
      {
        title: "Remote control",
        description: "Manage content for connected screens.",
      },
    ],
    userJourney: [
      "Pair screens",
      "Organise displays",
      "Prepare menu or promotional media",
      "Manage content",
    ],
    caseStudy: {
      problem:
        "Restaurants need to keep digital menus and promotional displays organised across devices and locations.",
      solution:
        "A restaurant-focused control experience for pairing displays, managing content and organising screens.",
      engineeringFocus:
        "Mobile engineering focus: screen and device setup, content workflows, API integration and business usability.",
      engineeringConsiderations: [
        "Treat disconnected devices as a distinct UI state.",
        "Support media preview and clear publication feedback.",
        "Consider phone, tablet and display differences.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://foodmood.site/",
        kind: "website",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.fds.foodnmood.app",
        kind: "android",
      },
    ],
    applications: [],
    accent: "#EA580C",
    tags: ["Restaurant", "Screen management", "Media"],
    cover: {
      src: "/images/projects/foodmood/01-foodmood-dashboard.webp",
      alt: "AI-generated promotional concept for FoodMood: FoodMood Dashboard",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1448,
      height: 1086,
    },
    gallery: [
      {
        src: "/images/projects/foodmood/01-foodmood-dashboard.webp",
        alt: "AI-generated promotional concept for FoodMood: FoodMood Dashboard",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/foodmood/02-foodmood-screen-management.webp",
        alt: "AI-generated promotional concept for FoodMood: FoodMood Screen Management",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      title: "FoodMood | Zaid Rafiq – Project Portfolio",
      description:
        "Restaurant-focused digital menu and screen management. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.fds.foodnmood.app",
    role: "Mobile development portfolio project",
    duration: "Live on Google Play",
  },
  {
    id: "sajam-gast",
    slug: "sajam-gast",
    title: "Sajam GAST – Exhibitor & Visitor",
    aliases: [
      "Sajam Gast",
      "GAST Fair",
      "Sajam Gast Exhibitor",
      "Sajam Gast Visitor",
    ],
    domainCategory: "Event Technology",
    category: "mobile",
    platforms: ["iOS", "Android"],
    featured: false,
    priority: 9,
    tagline:
      "Two mobile experiences for exhibition participation and networking.",
    shortDescription:
      "Exhibition application ecosystem with dedicated exhibitor and visitor apps supporting discovery and business contact exchange.",
    description:
      "Exhibition application ecosystem with dedicated exhibitor and visitor apps supporting discovery and business contact exchange.",
    image: "/projects/sajamgast.png",
    type: "iOS & Android · Event Ecosystem",
    icon: Calendar,
    technologies: ["Events", "QR scanning", "Networking"],
    confirmedTechnologies: [],
    features: [
      "Exhibitor experience",
      "Visitor discovery",
      "QR exchange",
      "Networking",
    ],
    featureDetails: [
      {
        title: "Exhibitor experience",
        description:
          "Present exhibitor information, products and team details.",
      },
      {
        title: "Visitor discovery",
        description: "Explore exhibitors and event information.",
      },
      {
        title: "QR exchange",
        description: "Support QR-based contact exchange.",
      },
      {
        title: "Networking",
        description: "Manage collected business contacts.",
      },
    ],
    userJourney: [
      "Explore event or exhibitor tools",
      "Discover a participant",
      "Exchange contact details",
      "Review contacts",
    ],
    caseStudy: {
      problem:
        "Exhibitors need to present their businesses, while visitors need to discover participants and exchange contact details.",
      solution:
        "Two event-focused applications with role-specific tools and QR-based networking workflows.",
      engineeringFocus:
        "Mobile engineering focus: role-specific event journeys, exhibition discovery and contact management.",
      engineeringConsiderations: [
        "Distinguish visitor and exhibitor permissions.",
        "Handle QR scanning permission and failure states.",
        "Keep contact information and exchange feedback clear.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://gastfair.com/",
        kind: "website",
      },
      {
        label: "Exhibitor Android",
        url: "https://play.google.com/store/apps/details?id=com.sajam.gast.exhibitor",
        kind: "android",
      },
      {
        label: "Exhibitor iOS",
        url: "https://apps.apple.com/app/id6742096650",
        kind: "ios",
      },
      {
        label: "Visitor Android",
        url: "https://play.google.com/store/apps/details?id=com.sajam.gast.visitor",
        kind: "android",
      },
      {
        label: "Visitor iOS",
        url: "https://apps.apple.com/app/id6742096557",
        kind: "ios",
      },
    ],
    applications: [
      {
        name: "Sajam GAST Exhibitor",
        description: "Exhibitor participation and business presentation.",
        links: [
          {
            label: "Exhibitor Android",
            url: "https://play.google.com/store/apps/details?id=com.sajam.gast.exhibitor",
            kind: "android",
          },
          {
            label: "Exhibitor iOS",
            url: "https://apps.apple.com/app/id6742096650",
            kind: "ios",
          },
        ],
      },
      {
        name: "Sajam GAST Visitor",
        description: "Visitor discovery and networking.",
        links: [
          {
            label: "Visitor Android",
            url: "https://play.google.com/store/apps/details?id=com.sajam.gast.visitor",
            kind: "android",
          },
          {
            label: "Visitor iOS",
            url: "https://apps.apple.com/app/id6742096557",
            kind: "ios",
          },
        ],
      },
    ],
    accent: "#1D4ED8",
    tags: ["Events", "QR scanning", "Networking"],
    cover: {
      src: "/projects/sajamgast.png",
      alt: "Sajam GAST exhibition application preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/sajamgast.png",
        alt: "Sajam GAST exhibition application preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Sajam GAST – Exhibitor & Visitor | Zaid Rafiq – Project Portfolio",
      description:
        "Two mobile experiences for exhibition participation and networking. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://gastfair.com/",
    role: "Mobile development portfolio project",
    duration: "Live on iOS & Android",
  },
  {
    id: "styley",
    slug: "styley",
    title: "Styley",
    aliases: [
      "Styley AI",
      "Styley AI Image Generator",
      "STYLEY — AI lifestyle platform",
    ],
    domainCategory: "AI & Creative",
    category: "mobile",
    platforms: ["Mobile"],
    featured: true,
    priority: 10,
    tagline: "AI image generation with mobile-first creative workflows.",
    shortDescription:
      "AI-based image generation application designed around creation workflows and visual content exploration.",
    description:
      "AI-based image generation application designed around creation workflows and visual content exploration.",
    image: "/projects/styley.png",
    type: "React Native · AI Creative",
    icon: Sparkles,
    technologies: ["React Native", "Supabase"],
    confirmedTechnologies: ["React Native", "Supabase"],
    features: [
      "AI image generation",
      "Creative experience",
      "Backend integration",
      "Production stability",
    ],
    featureDetails: [
      {
        title: "AI image generation",
        description: "Mobile workflows for generating visual content.",
      },
      {
        title: "Creative experience",
        description: "Explore generated results through the interface.",
      },
      {
        title: "Backend integration",
        description: "Connect mobile features with supporting services.",
      },
      {
        title: "Production stability",
        description: "Improve performance, code quality and reliability.",
      },
    ],
    userJourney: [
      "Start a creative request",
      "Use generation features",
      "Review visual result",
    ],
    caseStudy: {
      problem:
        "Creative AI services need approachable mobile interfaces and reliable handling of generated content.",
      solution:
        "A mobile creative experience bringing image-generation features and backend service integrations into a cohesive application.",
      engineeringFocus:
        "Progressed from React Native Developer to Project Lead on Styley at The First Sol. Led core features and UI architecture, integrated Supabase and third-party APIs, improved performance and stability, and coordinated the team.",
      engineeringConsiderations: [
        "Make generation loading and failure states understandable.",
        "Manage media and application performance.",
        "Keep UI architecture consistent across feature work.",
      ],
    },
    contribution: {
      evidence: "resume-supported",
      role: "React Native Developer → Project Lead at The First Sol (Jan 2023–Nov 2024)",
      description:
        "Progressed from React Native Developer to Project Lead on Styley at The First Sol. Led core features and UI architecture, integrated Supabase and third-party APIs, improved performance and stability, and coordinated the team.",
    },
    links: [],
    applications: [],
    accent: "#7C3AED",
    tags: ["AI image generation", "Project leadership", "UI architecture"],
    cover: {
      src: "/projects/styley.png",
      alt: "Styley AI application preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/styley.png",
        alt: "Styley AI image generation application preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Styley | Zaid Rafiq – Project Portfolio",
      description:
        "AI image generation with mobile-first creative workflows. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "",
    role: "Project Lead (React Native)",
    duration: "Jan 2023 – Nov 2024",
  },
  {
    id: "flippsy",
    slug: "flippsy",
    title: "Flippsy",
    aliases: ["Flipsy", "Flipsy game", "Flippsy game", "Flipsy — Card memory game"],
    domainCategory: "Mobile Gaming",
    category: "mobile",
    platforms: ["Android"],
    featured: false,
    priority: 11,
    tagline: "A casual memory-matching puzzle experience.",
    shortDescription:
      "Mobile game centred on revealing cards, matching pairs and progressing through puzzle challenges.",
    description:
      "Mobile game centred on revealing cards, matching pairs and progressing through puzzle challenges.",
    image: "/projects/flipsy.png",
    type: "Android · Mobile Gaming",
    icon: Gamepad2,
    technologies: ["Casual game", "Puzzle", "Interactive UI"],
    confirmedTechnologies: [],
    features: ["Card flipping", "Memory matching", "Puzzle progression"],
    featureDetails: [
      {
        title: "Card flipping",
        description: "Reveal cards during play.",
      },
      {
        title: "Memory matching",
        description: "Identify matching pairs.",
      },
      {
        title: "Puzzle progression",
        description: "Move through game challenges.",
      },
    ],
    userJourney: [
      "Start puzzle",
      "Reveal cards",
      "Match pairs",
      "Complete challenge",
    ],
    caseStudy: {
      problem:
        "A casual memory game needs clear interaction feedback and readable gameplay state.",
      solution:
        "A card-based puzzle experience focused on matching pairs and progression.",
      engineeringFocus:
        "Selected mobile project demonstrating an interactive consumer gameplay experience.",
      engineeringConsiderations: [
        "Keep card interaction feedback immediate.",
        "Make match and completion states easy to understand.",
        "Confirm actual levels and progression rules.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.org.fds.flipsy",
        kind: "android",
      },
    ],
    applications: [],
    accent: "#9333EA",
    tags: ["Casual game", "Puzzle", "Interactive UI"],
    cover: {
      src: "/projects/flipsy.png",
      alt: "Flippsy card memory game preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/flipsy.png",
        alt: "Flippsy card memory game preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Flippsy | Zaid Rafiq – Project Portfolio",
      description:
        "A casual memory-matching puzzle experience. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.org.fds.flipsy",
    role: "Mobile development portfolio project",
    duration: "Live on Google Play",
  },
  {
    id: "slotlo",
    slug: "slotlo",
    title: "Slotlo",
    aliases: ["Slotlo sports", "Slot Lo", "Slotlo Arena"],
    domainCategory: "Sports Marketplace",
    category: "web",
    platforms: ["Web", "Mobile"],
    featured: false,
    priority: 12,
    tagline: "Discover sports venues and arenas in one marketplace.",
    shortDescription:
      "Sports venue marketplace designed to bring arena listings and different sports categories into one discovery experience.",
    description:
      "Sports venue marketplace designed to bring arena listings and different sports categories into one discovery experience.",
    image: "/images/projects/slotlo/01-slotlo-main-cover.webp",
    type: "Web & Mobile · Sports Marketplace",
    icon: Globe,
    technologies: ["Sports", "Venue discovery", "Marketplace"],
    confirmedTechnologies: [],
    features: [
      "Venue discovery",
      "Sports categories",
      "Arena listings",
      "Marketplace navigation",
    ],
    featureDetails: [
      {
        title: "Venue discovery",
        description: "Explore arena and facility options.",
      },
      {
        title: "Sports categories",
        description: "Browse venue options by sporting activity.",
      },
      {
        title: "Arena listings",
        description: "Review facility information.",
      },
      {
        title: "Marketplace navigation",
        description: "Explore suitable venues through a central experience.",
      },
    ],
    userJourney: [
      "Choose sport or explore venues",
      "Review arena information",
      "Identify suitable facility",
    ],
    caseStudy: {
      problem:
        "Sports enthusiasts need a convenient way to explore facilities suited to their preferred activities.",
      solution:
        "A discovery-oriented marketplace connecting venue information with sports category exploration.",
      engineeringFocus:
        "Mobile development focus: venue discovery, user-facing interfaces and marketplace navigation.",
      engineeringConsiderations: [
        "Make venue categories and listing information easy to scan.",
        "Only present booking/availability controls if implemented.",
        "Confirm web and mobile release scope.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile development portfolio project",
      description: null,
    },
    links: [],
    applications: [],
    accent: "#F97316",
    tags: ["Sports", "Venue discovery", "Marketplace"],
    cover: {
      src: "/images/projects/slotlo/01-slotlo-main-cover.webp",
      alt: "AI-generated promotional concept for Slotlo: Slotlo Main Cover",
      caption: "AI-generated concept visual — not an actual application screenshot.",
      kind: "approved-concept",
      width: 1448,
      height: 1086,
    },
    gallery: [
      {
        src: "/images/projects/slotlo/01-slotlo-main-cover.webp",
        alt: "AI-generated promotional concept for Slotlo: Slotlo Main Cover",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
      {
        src: "/images/projects/slotlo/02-slotlo-venue-discovery-and-booking.webp",
        alt: "AI-generated promotional concept for Slotlo: Slotlo Venue Discovery And Booking",
        caption: "AI-generated concept visual — not an actual application screenshot.",
        kind: "approved-concept",
        width: 1448,
        height: 1086,
      },
    ],
    seo: {
      title: "Slotlo | Zaid Rafiq – Project Portfolio",
      description:
        "Discover sports venues and arenas in one marketplace. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "",
    role: "Mobile development portfolio project",
    duration: "Portfolio case study",
  },
  {
    id: "restaurant-pos",
    slug: "restaurant-pos",
    title: "Restaurant POS Ecosystem",
    aliases: [
      "Restaurant POS",
      "Restaurant Point of Sale",
      "Restaurant Management System",
      "Restaurant Kiosk POS",
      "Restaurant POS — Full ecosystem",
    ],
    domainCategory: "Business & POS",
    category: "mobile",
    platforms: ["Multi-interface system"],
    featured: true,
    priority: 13,
    tagline:
      "Modular restaurant product architecture spanning four operational interfaces.",
    shortDescription:
      "Modular POS ecosystem architected around dedicated Customer, Kitchen, Kiosk and Admin interfaces.",
    description:
      "Modular POS ecosystem architected around dedicated Customer, Kitchen, Kiosk and Admin interfaces.",
    image: "/projects/orbypos.png",
    type: "Multi-Interface System · Restaurant POS",
    icon: Layers,
    technologies: ["POS", "Multi-app architecture", "Operations"],
    confirmedTechnologies: [],
    features: [
      "Customer interface",
      "Kitchen interface",
      "Kiosk interface",
      "Admin interface",
    ],
    featureDetails: [
      {
        title: "Customer interface",
        description: "Customer-facing order experience.",
      },
      {
        title: "Kitchen interface",
        description: "Kitchen operational interface.",
      },
      {
        title: "Kiosk interface",
        description: "Self-service customer interaction.",
      },
      {
        title: "Admin interface",
        description: "Management and operational controls.",
      },
    ],
    userJourney: [
      "Customer or kiosk interaction",
      "Kitchen operational workflow",
      "Admin oversight",
    ],
    caseStudy: {
      problem:
        "Restaurant operations require different interfaces for customers, kitchen staff, self-service and administration.",
      solution:
        "A modular multi-app architecture separating role-specific workflows while supporting coordinated restaurant operations.",
      engineeringFocus:
        "Architected a modular multi-app Restaurant POS ecosystem including Customer, Kitchen, Kiosk and Admin interfaces at Future Dev Solutions.",
      engineeringConsiderations: [
        "Define role and module boundaries.",
        "Keep shared domain states and interface contracts consistent.",
        "Validate handoffs between operational interfaces.",
      ],
    },
    contribution: {
      evidence: "resume-supported",
      role: "Architecture / Senior Mobile App Developer at Future Dev Solutions",
      description:
        "Architected a modular multi-app Restaurant POS ecosystem including Customer, Kitchen, Kiosk and Admin interfaces at Future Dev Solutions.",
    },
    links: [],
    applications: [
      {
        name: "Customer",
        description: "Customer-facing order experience.",
        links: [],
      },
      {
        name: "Kitchen",
        description: "Kitchen operational interface.",
        links: [],
      },
      {
        name: "Kiosk",
        description: "Self-service customer interaction.",
        links: [],
      },
      {
        name: "Admin",
        description: "Management and operational controls.",
        links: [],
      },
    ],
    accent: "#0F766E",
    tags: ["POS", "Multi-app architecture", "Operations"],
    cover: {
      src: "/projects/orbypos.png",
      alt: "Restaurant POS Ecosystem application preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/orbypos.png",
        alt: "Restaurant POS main interface preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
      {
        src: "/projects/waiter.png",
        alt: "Restaurant waiter interface preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
      {
        src: "/projects/future-kiosk.png",
        alt: "Restaurant self-service kiosk interface preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
      {
        src: "/images/projects/restaurant-pos/interface-map.svg",
        alt: "Conceptual Restaurant POS interface map showing Customer, Kitchen, Kiosk and Admin",
        caption: "Conceptual role map — not deployed infrastructure.",
        kind: "conceptual-diagram",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Restaurant POS Ecosystem | Zaid Rafiq – Project Portfolio",
      description:
        "Modular restaurant product architecture spanning four operational interfaces. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "",
    role: "Architecture / Senior Mobile App Developer",
    duration: "Architecture case study",
  },
  // --- Retained existing projects (absent from kit, preserved per audit policy) ---
  {
    id: "pixy",
    slug: "pixy",
    title: "Pixy – AI Image & Video",
    aliases: ["Pixy", "Pixsy"],
    domainCategory: "AI & Creative",
    category: "mobile",
    platforms: ["Android", "iOS"],
    featured: false,
    priority: 14,
    tagline: "AI creative app for text-to-image and text-to-video templates.",
    shortDescription:
      "AI creative app offering text-to-image and text-to-video generation with predefined templates and prompts.",
    description:
      "AI creative app: text-to-image and text-to-video with predefined templates and prompts for fast marketing and social content without heavy manual design.",
    image: "/projects/pixsy.png",
    type: "React Native · AI Generation",
    icon: Sparkles,
    technologies: ["React Native", "TypeScript", "Redux Toolkit"],
    confirmedTechnologies: ["React Native", "TypeScript", "Redux Toolkit"],
    features: [
      "Text-to-image",
      "Text-to-video",
      "Template library",
      "Generation history",
      "Freemium-ready flows",
    ],
    featureDetails: [
      {
        title: "Text-to-image & video",
        description: "Generate visual and short video assets from prompts.",
      },
      {
        title: "Template library",
        description: "Predefined creative templates for quick content creation.",
      },
      {
        title: "Generation history",
        description: "Review and reuse previous creative outputs.",
      },
    ],
    userJourney: [
      "Choose a template or prompt",
      "Submit generation request",
      "Preview and export result",
    ],
    caseStudy: {
      problem:
        "Users creating social and marketing visuals need fast, template-driven AI workflows on mobile.",
      solution:
        "A React Native creative application combining prompt templates, media pipelines and generation history.",
      engineeringFocus:
        "Built mobile generation flows, template browsing, state management and media handling.",
      engineeringConsiderations: [
        "Handle async media generation states gracefully.",
        "Cache template previews for responsive scrolling.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile developer",
      description: null,
    },
    links: [],
    applications: [],
    accent: "#6366F1",
    tags: ["AI generation", "Templates", "Mobile"],
    cover: {
      src: "/projects/pixsy.png",
      alt: "Pixy AI image and video app preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/pixsy.png",
        alt: "Pixy AI image and video app preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Pixy – AI Image & Video | Zaid Rafiq – Project Portfolio",
      description:
        "AI creative app for text-to-image and text-to-video templates. Retained portfolio project by Zaid Rafiq.",
    },
    github: "",
    demo: "",
    role: "Mobile developer",
    duration: "Live product",
    retainedFromExisting: true,
  },
  {
    id: "future-soul",
    slug: "future-soul",
    title: "Future Soul – Verified Matrimonial",
    aliases: ["Future Soul"],
    domainCategory: "Consumer & Marketplace",
    category: "mobile",
    platforms: ["Android", "iOS", "Web"],
    featured: false,
    priority: 15,
    tagline: "Verified matrimonial platform with tiered proposals and secure chat.",
    shortDescription:
      "Verified matrimonial platform featuring profiles, browse and filter, tiered proposals, secure chat and admin tooling.",
    description:
      "Verified matrimonial platform: profiles, browse and filter, tiered proposals, secure chat, and admin tooling—similar in scope to major regional matchmaking apps.",
    image: "/projects/futuresoul.png",
    type: "React Native + Web Admin",
    icon: Smartphone,
    technologies: ["React Native", "TypeScript", "Redux Toolkit"],
    confirmedTechnologies: ["React Native", "TypeScript", "Redux Toolkit"],
    features: [
      "Profile verification",
      "Proposals & tiers",
      "Secure messaging",
      "Subscription model",
      "Web admin",
    ],
    featureDetails: [
      {
        title: "Profile verification",
        description: "Verified user onboarding and profile review.",
      },
      {
        title: "Proposals & tiers",
        description: "Structured proposal flows and subscription tiers.",
      },
      {
        title: "Secure messaging",
        description: "In-app chat for matched profiles.",
      },
    ],
    userJourney: [
      "Create and verify profile",
      "Browse and filter matches",
      "Send proposal and chat",
    ],
    caseStudy: {
      problem:
        "Matchmaking platforms need structured verification and controlled communication workflows.",
      solution:
        "Mobile application paired with web admin verification and proposal management.",
      engineeringFocus:
        "Full-stack mobile engineering across verification, chat, proposals and admin integration.",
      engineeringConsiderations: [
        "Protect sensitive user profile fields.",
        "Synchronise subscription tier permissions.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Full-stack developer",
      description: null,
    },
    links: [],
    applications: [],
    accent: "#EC4899",
    tags: ["Matchmaking", "Verification", "Chat"],
    cover: {
      src: "/projects/futuresoul.png",
      alt: "Future Soul matrimonial platform preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/futuresoul.png",
        alt: "Future Soul matrimonial platform preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Future Soul | Zaid Rafiq – Project Portfolio",
      description:
        "Verified matrimonial platform with tiered proposals and secure chat.",
    },
    github: "",
    demo: "",
    role: "Full-stack developer",
    duration: "Live product",
    retainedFromExisting: true,
  },
  {
    id: "ffc-sports-complex",
    slug: "ffc-sports-complex",
    title: "FFC Sports Complex – Events",
    aliases: ["FFC Sports Complex"],
    domainCategory: "Sports Marketplace",
    category: "mobile",
    platforms: ["Android", "iOS"],
    featured: false,
    priority: 16,
    tagline: "Sports complex event planning, facility booking and scheduling.",
    shortDescription:
      "Sports complex event and booking flows covering facility scheduling, registrations and operational tooling.",
    description:
      "Sports complex event and booking flows: facility scheduling, registrations, and operational tooling for staff and visitors on mobile.",
    image: "/projects/ffc.png",
    type: "React Native · Sports Events",
    icon: Trophy,
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "Firebase"],
    confirmedTechnologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Firebase",
    ],
    features: [
      "Event planning",
      "Facility booking",
      "User registration",
      "Scheduling",
    ],
    featureDetails: [
      {
        title: "Event planning",
        description: "Manage sports complex events and schedules.",
      },
      {
        title: "Facility booking",
        description: "Coordinate venue and slot bookings.",
      },
      {
        title: "User registration",
        description: "Visitor and participant registration flows.",
      },
    ],
    userJourney: [
      "Browse upcoming events",
      "Select facility or slot",
      "Register and confirm",
    ],
    caseStudy: {
      problem:
        "Sports complexes need mobile scheduling and registration tools for both visitors and staff.",
      solution:
        "React Native application managing facility bookings, event schedules and user registrations.",
      engineeringFocus:
        "Built mobile booking, scheduling and registration flows backed by Firebase.",
      engineeringConsiderations: [
        "Prevent conflicting facility slot bookings.",
        "Keep schedule updates responsive.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "React Native developer",
      description: null,
    },
    links: [],
    applications: [],
    accent: "#059669",
    tags: ["Sports", "Events", "Scheduling"],
    cover: {
      src: "/projects/ffc.png",
      alt: "FFC Sports Complex application preview",
      kind: "actual-screenshot",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/projects/ffc.png",
        alt: "FFC Sports Complex application preview",
        kind: "actual-screenshot",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "FFC Sports Complex | Zaid Rafiq – Project Portfolio",
      description:
        "Sports complex event planning, facility booking and scheduling.",
    },
    github: "",
    demo: "",
    role: "React Native developer",
    duration: "5 months",
    retainedFromExisting: true,
  },
  {
    id: "portionhunt",
    slug: "portionhunt",
    title: "PortionHunt",
    aliases: ["Portion Hunt", "PortionHunt Rental Marketplace"],
    domainCategory: "Consumer & Marketplace",
    category: "mobile",
    platforms: ["iOS", "Android", "Web"],
    featured: true,
    priority: 6,
    tagline:
      "Geospatial rental marketplace powered by React Native, Next.js, and PostGIS.",
    shortDescription:
      "Location-aware rental discovery and listing platform built with React Native, Next.js, and PostgreSQL/PostGIS spatial queries.",
    description:
      "Location-aware rental discovery and listing platform built with React Native, Next.js, and PostgreSQL/PostGIS spatial queries.",
    image: "/images/projects/portionhunt/01-portionhunt-cover.jpg",
    type: "iOS, Android & Web · Rental Marketplace",
    icon: Globe,
    technologies: ["React Native", "Next.js", "PostgreSQL", "PostGIS"],
    confirmedTechnologies: ["React Native", "Next.js", "PostgreSQL", "PostGIS"],
    features: [
      "Geospatial search",
      "Property & portion listings",
      "Cross-platform discovery",
      "Real-time availability",
    ],
    featureDetails: [
      {
        title: "Geospatial search",
        description:
          "Radius and boundary-based property discovery backed by PostGIS spatial indexing.",
      },
      {
        title: "Property & portion listings",
        description:
          "Structured listing creation, media uploads, and transparent pricing filters.",
      },
      {
        title: "Cross-platform discovery",
        description:
          "Unified experience across React Native mobile apps and the Next.js web platform.",
      },
      {
        title: "Real-time availability",
        description:
          "Synchronized listing status and direct inquiry workflows between seekers and hosts.",
      },
    ],
    userJourney: [
      "Search by location or map radius",
      "Filter by budget and portion type",
      "Inspect listing details",
      "Connect with host",
    ],
    caseStudy: {
      problem:
        "Renters looking for shared or independent portions need fast, accurate location-based filtering without sifting through stale or unverified listings.",
      solution:
        "A full-stack rental marketplace combining a React Native mobile client, Next.js web storefront, and PostGIS-powered geospatial search.",
      engineeringFocus:
        "Full-stack mobile & web engineering: PostGIS geospatial queries, responsive Next.js web experience, and React Native cross-platform delivery.",
      engineeringConsiderations: [
        "Optimize spatial bounding-box and radius queries with PostGIS indexes.",
        "Keep listing schemas consistent across mobile and web clients.",
        "Ensure fast image loading and graceful offline/empty states.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Full Stack Mobile & Web Developer",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://portionhunt.online/",
        kind: "website",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.portionhunt.mobile&hl=en",
        kind: "android",
      },
    ],
    applications: [],
    accent: "#0D9488",
    tags: ["Marketplace", "PostGIS", "Next.js", "React Native"],
    cover: {
      src: "/images/projects/portionhunt/01-portionhunt-cover.jpg",
      alt: "PortionHunt geospatial rental marketplace mobile and web showcase",
      caption: "Product showcase visual for PortionHunt (portionhunt.online).",
      kind: "approved-concept",
      width: 1376,
      height: 768,
    },
    gallery: [
      {
        src: "/images/projects/portionhunt/01-portionhunt-cover.jpg",
        alt: "PortionHunt geospatial rental marketplace mobile and web showcase",
        caption: "Product showcase visual for PortionHunt (portionhunt.online).",
        kind: "approved-concept",
        width: 1376,
        height: 768,
      },
    ],
    seo: {
      title: "PortionHunt | Zaid Rafiq – Project Portfolio",
      description:
        "Geospatial rental marketplace built with React Native, Next.js, and PostGIS.",
    },
    github: "",
    demo: "https://portionhunt.online/",
    role: "Full Stack Mobile & Web Developer",
    duration: "Live product",
  },
  {
    id: "mumly",
    slug: "mumly",
    title: "Mumly",
    aliases: ["Mumly App", "mumly.online"],
    domainCategory: "Consumer & Marketplace",
    category: "mobile",
    platforms: ["iOS", "Android", "Web"],
    featured: true,
    priority: 7,
    tagline: "Connected consumer platform built for modern mobile and web experiences.",
    shortDescription:
      "Production consumer platform with a live web presence at mumly.online and cross-platform mobile workflows.",
    description:
      "Production consumer platform with a live web presence at mumly.online and cross-platform mobile workflows.",
    image: "/images/projects/mumly/01-mumly-cover.jpg",
    type: "iOS, Android & Web · Consumer Platform",
    icon: Smartphone,
    technologies: ["React Native", "TypeScript", "Next.js"],
    confirmedTechnologies: ["React Native", "TypeScript"],
    features: [
      "Consumer onboarding",
      "Cross-platform access",
      "Real-time updates",
      "Live web presence",
    ],
    featureDetails: [
      {
        title: "Consumer onboarding",
        description: "Streamlined account setup and guided mobile-first UX.",
      },
      {
        title: "Cross-platform access",
        description: "Consistent experience across mobile and web touchpoints.",
      },
      {
        title: "Real-time updates",
        description: "Responsive notifications and synchronized user state.",
      },
      {
        title: "Live web presence",
        description: "Public landing and product portal at mumly.online.",
      },
    ],
    userJourney: [
      "Discover platform on web or mobile",
      "Create profile",
      "Engage with core workflows",
      "Receive real-time updates",
    ],
    caseStudy: {
      problem:
        "Users expect seamless continuity between web discovery and everyday mobile usage.",
      solution:
        "A cohesive consumer platform pairing a live web portal with cross-platform React Native experiences.",
      engineeringFocus:
        "Cross-platform React Native and TypeScript engineering focused on reliability, clean UI architecture, and production delivery.",
      engineeringConsiderations: [
        "Maintain consistent state and deep linking between web and mobile.",
        "Keep onboarding friction low across device sizes.",
        "Monitor production stability and release health.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Senior React Native Developer",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://mumly.online/",
        kind: "website",
      },
    ],
    applications: [],
    accent: "#7C3AED",
    tags: ["Consumer", "React Native", "Web"],
    cover: {
      src: "/images/projects/mumly/01-mumly-cover.jpg",
      alt: "Mumly mobile and web platform showcase",
      caption: "Product showcase visual for Mumly (mumly.online).",
      kind: "approved-concept",
      width: 1376,
      height: 768,
    },
    gallery: [
      {
        src: "/images/projects/mumly/01-mumly-cover.jpg",
        alt: "Mumly mobile and web platform showcase",
        caption: "Product showcase visual for Mumly (mumly.online).",
        kind: "approved-concept",
        width: 1376,
        height: 768,
      },
    ],
    seo: {
      title: "Mumly | Zaid Rafiq – Project Portfolio",
      description:
        "Connected consumer mobile and web platform. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://mumly.online/",
    role: "Senior React Native Developer",
    duration: "Live product",
  },
  {
    id: "block-puzzle-pop",
    slug: "block-puzzle-pop",
    title: "Block Puzzle Pop",
    aliases: ["Block Puzzle Pop!", "com.twt.block.puzzle.pop"],
    domainCategory: "Mobile Gaming",
    category: "mobile",
    platforms: ["Android"],
    featured: true,
    priority: 8,
    tagline: "Fast-paced block puzzle mobile game with AdMob monetization.",
    shortDescription:
      "Casual Android puzzle game built for smooth touch interactions, score progression, and integrated Google AdMob monetization.",
    description:
      "Casual Android puzzle game built for smooth touch interactions, score progression, and integrated Google AdMob monetization.",
    image: "/images/projects/block-puzzle-pop/01-block-puzzle-pop-cover.svg",
    type: "Android · Casual Puzzle Game",
    icon: Gamepad2,
    technologies: ["React Native", "AdMob", "Android"],
    confirmedTechnologies: ["AdMob", "Android"],
    features: [
      "Grid puzzle mechanics",
      "Smooth touch & drag",
      "Score & combo progression",
      "AdMob integration",
    ],
    featureDetails: [
      {
        title: "Grid puzzle mechanics",
        description:
          "Classic block placement and line-clearing gameplay tuned for quick sessions.",
      },
      {
        title: "Smooth touch & drag",
        description:
          "Responsive gesture handling and visual feedback at 60fps.",
      },
      {
        title: "Score & combo progression",
        description:
          "High-score tracking and streak bonuses to drive replayability.",
      },
      {
        title: "AdMob integration",
        description:
          "Non-intrusive banner, interstitial, and rewarded ad placements.",
      },
    ],
    userJourney: [
      "Launch game session",
      "Drag and place blocks on grid",
      "Clear rows and columns for combos",
      "Track high scores and continue",
    ],
    caseStudy: {
      problem:
        "Casual puzzle games require zero-lag touch responsiveness and balanced ad monetization that never disrupts active gameplay.",
      solution:
        "A lightweight Android puzzle game with responsive gesture controls, instant session restarts, and Google AdMob integration.",
      engineeringFocus:
        "Mobile game UX, gesture responsiveness, local score persistence, and Google Play release with AdMob.",
      engineeringConsiderations: [
        "Preload AdMob placements to avoid frame drops during transitions.",
        "Keep touch hitboxes forgiving for one-handed play.",
        "Persist game state across app backgrounding.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Mobile Application Developer",
      description: null,
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.twt.block.puzzle.pop",
        kind: "android",
      },
    ],
    applications: [],
    accent: "#F59E0B",
    tags: ["Mobile Game", "AdMob", "Puzzle"],
    cover: {
      src: "/images/projects/block-puzzle-pop/01-block-puzzle-pop-cover.svg",
      alt: "Block Puzzle Pop Android game showcase",
      caption: "Product showcase visual for Block Puzzle Pop (Google Play).",
      kind: "editorial-title-card",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/images/projects/block-puzzle-pop/01-block-puzzle-pop-cover.svg",
        alt: "Block Puzzle Pop Android game showcase",
        caption: "Product showcase visual for Block Puzzle Pop (Google Play).",
        kind: "editorial-title-card",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Block Puzzle Pop | Zaid Rafiq – Project Portfolio",
      description:
        "Casual Android block puzzle game with Google AdMob integration. Live on Google Play.",
    },
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.twt.block.puzzle.pop",
    role: "Mobile Application Developer",
    duration: "Live on Google Play",
  },
  {
    id: "martivo",
    slug: "martivo",
    title: "Martivo",
    aliases: ["martivo.online", "Martivo Commerce"],
    domainCategory: "Consumer & Marketplace",
    category: "mobile",
    platforms: ["iOS", "Android", "Web"],
    featured: false,
    priority: 11,
    tagline: "Modern commerce and marketplace experience across web and mobile.",
    shortDescription:
      "Full-stack marketplace and storefront platform at martivo.online with product discovery, cart, and order workflows.",
    description:
      "Full-stack marketplace and storefront platform at martivo.online with product discovery, cart, and order workflows.",
    image: "/images/projects/martivo/01-martivo-cover.svg",
    type: "iOS, Android & Web · Commerce",
    icon: Globe,
    technologies: ["React Native", "Next.js", "TypeScript"],
    confirmedTechnologies: ["React Native", "Next.js", "TypeScript"],
    features: [
      "Product discovery",
      "Category filtering",
      "Cart & checkout",
      "Cross-platform storefront",
    ],
    featureDetails: [
      {
        title: "Product discovery",
        description: "Fast catalog browsing and search across curated categories.",
      },
      {
        title: "Category filtering",
        description: "Structured filters and responsive product grids.",
      },
      {
        title: "Cart & checkout",
        description: "Streamlined order flow and status tracking.",
      },
      {
        title: "Cross-platform storefront",
        description: "Live web portal at martivo.online paired with mobile workflows.",
      },
    ],
    userJourney: [
      "Browse storefront categories",
      "Inspect product details",
      "Add items to cart",
      "Complete checkout",
    ],
    caseStudy: {
      problem:
        "Modern digital storefronts need fast product browsing and consistent checkout flows across mobile and web.",
      solution:
        "A unified commerce platform connecting a responsive web storefront with mobile-ready product and order APIs.",
      engineeringFocus:
        "Full-stack web and mobile engineering focused on responsive UI, clean state management, and reliable checkout flows.",
      engineeringConsiderations: [
        "Keep cart and inventory state synchronized.",
        "Optimize catalog image loading and pagination.",
        "Ensure clear order confirmation and error recovery.",
      ],
    },
    contribution: {
      evidence: "portfolio-listed",
      role: "Full Stack Mobile & Web Developer",
      description: null,
    },
    links: [
      {
        label: "Website",
        url: "https://martivo.online/",
        kind: "website",
      },
    ],
    applications: [],
    accent: "#10B981",
    tags: ["Commerce", "Next.js", "React Native"],
    cover: {
      src: "/images/projects/martivo/01-martivo-cover.svg",
      alt: "Martivo commerce platform showcase",
      caption: "Product showcase visual for Martivo (martivo.online).",
      kind: "editorial-title-card",
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/images/projects/martivo/01-martivo-cover.svg",
        alt: "Martivo commerce platform showcase",
        caption: "Product showcase visual for Martivo (martivo.online).",
        kind: "editorial-title-card",
        width: 1200,
        height: 675,
      },
    ],
    seo: {
      title: "Martivo | Zaid Rafiq – Project Portfolio",
      description:
        "Modern commerce and marketplace platform at martivo.online. Selected software engineering project by Zaid Rafiq.",
    },
    github: "",
    demo: "https://martivo.online/",
    role: "Full Stack Mobile & Web Developer",
    duration: "Live product",
  },
];
