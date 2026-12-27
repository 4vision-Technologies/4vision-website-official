export const BRAND = {
  name: "4Vision Technologies",
  shortName: "4VISION",
  tagline: "Building Digital Products. Empowering Businesses.",
  email: "4visiontechinfo@gmail.com",
  phone: "+92 300 3727994",
  phoneRaw: "+923003727994",
  whatsapp: "923003727994",
  address: "Satalite Town, Street No 9 Near Opposite Jamia Freedia, Bahawalpur",
  city: "Bahawalpur",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Gohar+Town+Bahawalpur+Pakistan",
  linkedin: "https://www.linkedin.com/in/4vision-technologies-7387b5456/",
  instagram: "https://www.instagram.com/4vision_technologies/",
  github: "https://github.com/4visiontechinfo-tech",
};

export const COLORS = {
  cyan: "#00C6FF",
  blue: "#2B59FF",
  purple: "#7B5CFF",
  navy: "#0B132B",
  muted: "#5A6478",
  soft: "#F4F7FC",
  gradient: "linear-gradient(135deg, #00C6FF 0%, #2B59FF 50%, #7B5CFF 100%)",
};

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
];

export const STATS = {
  projects: 25,
  industries: 8,
  technologies: 18,
  experience: 5,
  markets: 4,
  liveApps: 6,
};

export const SERVICES_MARQUEE = [
  "Flutter Apps",
  "Web Platforms",
  "REST APIs",
  "Custom Software",
  "SaaS Products",
  "UI / UX Design",
  "Cloud Backends",
  "Product Maintenance",
  "CRM Systems",
  "LMS Platforms",
  "Booking Systems",
  "Analytics Dashboards",
];

export const HOME_SERVICES = [
  {
    id: 1,
    title: "Mobile App Development",
    description:
      "Production-ready Flutter apps for Android and iOS, polished UI, secure auth, notifications, payments, and store submission handled end to end.",
  },
  {
    id: 2,
    title: "Web Applications",
    description:
      "Fast, responsive web platforms and admin dashboards built for real operators, clean UX, strong performance, and architecture that scales with growth.",
  },
  {
    id: 3,
    title: "Backend & APIs",
    description:
      "Reliable REST APIs, databases, authentication, and third-party integrations that keep your mobile and web products stable in production.",
  },
  {
    id: 4,
    title: "Custom Software",
    description:
      "CRM, LMS, booking, and workflow systems designed around how your team works, scoped clearly, delivered in milestones, supported after launch.",
  },
];

export const DETAILED_SERVICES = [
  {
    title: "Flutter Mobile Apps",
    icon: "SiFlutter",
    points: [
      "Android & iOS from one high-quality codebase",
      "Auth, payments, maps, chat & push notifications",
      "Offline-ready flows and performance tuning",
      "Play Store & App Store release support",
    ],
  },
  {
    title: "Web & Dashboards",
    icon: "SiNextdotjs",
    points: [
      "Customer portals and internal admin systems",
      "Analytics dashboards with clear reporting",
      "SEO-ready marketing and product sites",
      "Responsive, accessible interface design",
    ],
  },
  {
    title: "Backend Systems",
    icon: "SiNodedotjs",
    points: [
      "Secure REST API architecture",
      "Role-based access and authentication",
      "Database design, migrations & backups",
      "Webhooks and third-party integrations",
    ],
  },
  {
    title: "Product Engineering",
    icon: "HiOutlineCube",
    points: [
      "MVP scoping with clear estimates",
      "Milestone delivery and written approvals",
      "QA, monitoring and release discipline",
      "Post-launch maintenance retainers",
    ],
  },
];

export const PROJECTS = [
  {
    id: "01",
    name: "Better Health - BHP",
    category: "Mobile · Health & Fitness",
    description:
      "Coach-guided fitness and nutrition app with meal planning, training programs, cycle tracking, progress graphs, and direct coach access, live on Play Store and App Store.",
    result: "Live on Google Play & Apple App Store",
    stack: ["Flutter", "iOS", "Android"],
    color: "#1DB954",
    image: "/projects/better-health.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.jkhealth.betterhealth.app",
    appStore: "https://apps.apple.com/us/app/better-health-bhp/id6761171342",
  },
  {
    id: "02",
    name: "Kids Daily Routine",
    category: "Mobile · Family & Habits",
    description:
      "Gamified daily habits app for kids, missions, stars, rewards, streaks, with a parent dashboard for tasks, reminders, and progress. Fully offline, no ads.",
    result: "Live on Google Play · 100+ downloads",
    stack: ["Flutter", "Android", "Local Storage"],
    color: "#FF6B35",
    image: "/projects/kids-routine.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.ayaazaslam.kidsroutine",
  },
  {
    id: "03",
    name: "Propertybook",
    category: "Mobile · Real Estate",
    description:
      "Digital notebook for property dealers, client leads, smart auto-matching, listings manager, dealer network, WhatsApp sharing, and real-time match alerts.",
    result: "Live on Google Play · 100+ downloads",
    stack: ["Flutter", "Android", "Matching Engine"],
    color: "#2B59FF",
    image: "/projects/propertybook.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.propertybook.app",
  },
  {
    id: "04",
    name: "Survy",
    category: "Mobile · Mobility",
    description:
      "Carpooling app connecting drivers and passengers, ride search, offers, in-app chat, live trip maps, profiles, and rewards for safer shared travel.",
    result: "Live on Google Play",
    stack: ["Flutter", "Maps", "Chat", "Android"],
    color: "#00C6FF",
    image: "/projects/survy.png",
    playStore: "https://play.google.com/store/apps/details?id=com.survy.app",
  },
  {
    id: "05",
    name: "Midnight Circuit Arcade",
    category: "Mobile · Games",
    description:
      "Neon brick-breaker arcade, 25 handcrafted rounds, endless mode, boosts, combo scoring, unlockable skins, and 100% offline play with no ads.",
    result: "Live on Google Play",
    stack: ["Flutter", "Game UI", "Android"],
    color: "#7B5CFF",
    image: "/projects/arcade.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.midnightcircuit.arcade",
  },
  {
    id: "06",
    name: "Fast Ride",
    category: "Mobile · Ride Hailing",
    description:
      "Local ride booking for bike, rickshaw, and car, set your fare offer, choose drivers, pay with Cash or JazzCash, and track trips live on the map. Passenger and driver mode in one app.",
    result: "Live on Google Play",
    stack: ["Flutter", "Maps", "Payments", "Android"],
    color: "#FF3B30",
    image: "/projects/fastride.png",
    playStore:
      "https://play.google.com/store/apps/details?id=com.fastridelive.app",
  },
];

export const TECH_ROW_1 = [
  { name: "Flutter", icon: "SiFlutter", color: "#02569B" },
  { name: "React", icon: "SiReact", color: "#61DAFB" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#000000" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
  { name: "Docker", icon: "SiDocker", color: "#2496ED" },
];

export const TECH_ROW_2 = [
  { name: "Dart", icon: "SiDart", color: "#0175C2" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "Google Cloud", icon: "SiGooglecloud", color: "#4285F4" },
  { name: "Git", icon: "SiGit", color: "#F05032" },
  { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
  { name: "Tailwind", icon: "SiTailwindcss", color: "#06B6D4" },
  { name: "GraphQL", icon: "SiGraphql", color: "#E10098" },
  { name: "Redis", icon: "SiRedis", color: "#DC382D" },
];

export const TEAM = [
  {
    name: "Muhammad Ayaz Aslam",
    role: "CEO",
    focus: "Vision, product direction & company leadership",
    initials: "AA",
    image: "/images/ceo.jpeg",
  },
  {
    name: "Mahtab Randhawa",
    role: "COO",
    focus: "Operations, client success & growth partnerships",
    initials: "MR",
    image: "/images/mahtab.jpeg",
  },
  {
    name: "Hanan Ali",
    role: "CTO",
    focus: "Engineering leadership, architecture & delivery",
    initials: "HA",
    image: "/images/hanan.jpeg",
  },
  {
    name: "Wasay Hashmi",
    role: "Software Engineer",
    focus: "Frontend systems & product interfaces",
    initials: "WH",
    image: "/images/wasay.jpeg",
  },
  {
    name: "Muhammad Hassan Tariq",
    role: "Software Engineer",
    focus: "Full-stack delivery & integrations",
    initials: "HT",
    image: "/images/hassan.jpeg",
  },
];


export const TESTIMONIALS = [
  {
    quote:
      "4Vision delivered our Flutter app on time with clear milestones. The team communicated like partners, not a black-box vendor.",
    name: "James Whitmore",
    title: "Founder, ClearPath Apps · Australia",
  },
  {
    quote:
      "They rebuilt our clinic portal without interrupting daily operations. Our staff adopted the new workflow within the first week.",
    name: "Dr. Nadia Rahman",
    title: "Operations Lead, CareBridge Clinics",
  },
  {
    quote:
      "Strong engineering judgment. They challenged scope that would have wasted budget and still shipped what mattered most.",
    name: "Omar Farooq",
    title: "CEO, TransitGrid Logistics",
  },
  {
    quote:
      "From proposal to launch, every milestone was transparent. Post-launch support has been fast and dependable.",
    name: "Elena Brooks",
    title: "Product Manager, Northline Education",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    text: "We align on goals, users, constraints, budget, and decision-makers before any estimate.",
  },
  {
    step: "02",
    title: "Propose",
    text: "You get written deliverables, exclusions, timeline, and milestones, no vague promises.",
  },
  {
    step: "03",
    title: "Build",
    text: "We ship in iterations with demos, quality checks, and approvals at every stage.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "Store and web release, monitoring, and optional retainers for ongoing improvements.",
  },
];
