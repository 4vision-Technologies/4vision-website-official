export const BRAND = {
  name: "4Vision Technologies",
  shortName: "4VISION",
  tagline: "Building Digital Products. Empowering Businesses.",
  email: "4visiontechinfo@gmail.com",
  phone: "+92 308 0698818",
  phoneRaw: "+923080698818",
  whatsapp: "923080698818",
  address: "Gohar Town, Bahawalpur, Pakistan",
  city: "Bahawalpur",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Gohar+Town+Bahawalpur+Pakistan",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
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
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
];

export const STATS = {
  projects: 40,
  industries: 10,
  technologies: 18,
  experience: 5,
  markets: 4,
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
      "Production-ready Flutter apps for Android and iOS — polished UI, secure auth, notifications, payments, and store submission handled end to end.",
  },
  {
    id: 2,
    title: "Web Applications",
    description:
      "Fast, responsive web platforms and admin dashboards built for real operators — clean UX, strong performance, and architecture that scales with growth.",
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
      "CRM, LMS, booking, and workflow systems designed around how your team works — scoped clearly, delivered in milestones, supported after launch.",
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
    name: "PulseFit",
    category: "Mobile · Fitness",
    description:
      "Membership management, class booking, and trainer messaging for modern gyms — built in Flutter with real-time updates and Stripe billing.",
    result: "Faster check-ins and fewer missed class bookings",
    stack: ["Flutter", "Firebase", "Stripe"],
    color: "#2B59FF",
  },
  {
    id: "02",
    name: "ClinicFlow",
    category: "Web · Healthcare",
    description:
      "Multi-clinic appointment scheduling, patient records, and staff dashboards that keep operations organized without slowing the front desk.",
    result: "Smoother scheduling across multiple locations",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    color: "#00C6FF",
  },
  {
    id: "03",
    name: "LearnNest",
    category: "Platform · Education",
    description:
      "Learning platform with courses, quizzes, certificates, and progress tracking for training providers serving students on web and mobile.",
    result: "Higher course completion with clearer progress views",
    stack: ["Flutter", "REST API", "Cloud"],
    color: "#7B5CFF",
  },
  {
    id: "04",
    name: "RouteWise",
    category: "Mobile · Logistics",
    description:
      "Live shipment tracking, driver route planning, and customer ETAs for regional delivery fleets that need visibility on every order.",
    result: "Fewer support calls and clearer delivery status",
    stack: ["Flutter", "Maps", "Node.js"],
    color: "#1E4FD6",
  },
  {
    id: "05",
    name: "NovaBook",
    category: "SaaS · Scheduling",
    description:
      "Subscription booking product with waitlists, automated reminders, and no-show reduction tools for service businesses.",
    result: "More confirmed bookings with less manual follow-up",
    stack: ["Next.js", "Stripe", "MongoDB"],
    color: "#00A8E8",
  },
  {
    id: "06",
    name: "Ledgerly",
    category: "Web · Finance Ops",
    description:
      "Lightweight invoicing and expense tracking portal for SMEs — clean reports, role access, and export-ready financial summaries.",
    result: "Faster monthly close with fewer spreadsheet errors",
    stack: ["React", "Node.js", "PostgreSQL"],
    color: "#5B6CFF",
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
    role: "Technical Founder · CTO",
    focus: "Flutter, web architecture & engineering delivery",
    initials: "AA",
  },
  {
    name: "Mahtab Randhawa",
    role: "Business & Operations Founder",
    focus: "Client success, proposals & growth partnerships",
    initials: "MR",
  },
  {
    name: "Hanan Ali",
    role: "Software Engineer",
    focus: "Mobile & web product development",
    initials: "HA",
  },
  {
    name: "Wasay Hashmi",
    role: "Software Engineer",
    focus: "Frontend systems & product interfaces",
    initials: "WH",
  },
  {
    name: "Muhammad Hassan Tariq",
    role: "Software Engineer",
    focus: "Full-stack delivery & integrations",
    initials: "HT",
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
    text: "You get written deliverables, exclusions, timeline, and milestones — no vague promises.",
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
