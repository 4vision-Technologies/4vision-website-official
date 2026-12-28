export const BRAND = {
  name: "4Vision Technologies",
  shortName: "4VISION",
  tagline: "Building Digital Products. Empowering Businesses.",
  email: "4visiontechinfo@gmail.com",
  phone: "+92 300 3727994",
  phoneRaw: "+923003727994",
  whatsapp: "923003727994",
  address: "Street No. 9, Satellite Town, Opposite Jamia Freedia, Bahawalpur",
  city: "Bahawalpur",
  mapsUrl:
     "https://www.google.com/maps/search/?api=1&query=Street+No+9+Satellite+Town+Opposite+Jamia+Freedia+Bahawalpur+Pakistan",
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
  { name: "Our Work", href: "/portfolio" },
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
  "Mobile App Development",
  "Web App Development",
  "Figma UI/UX Design",
  "Digital Marketing",
  "AI & Machine Learning",
  "Vibe Coding",
  "Shopify + Custom Coding",
  "SEO",
  "Custom Software",
  "REST APIs",
  "SaaS Products",
  "Analytics Dashboards",
];

export const HOME_SERVICES = [
  {
    id: 1,
    title: "Mobile App Development",
    description:
      "iOS and Android apps built with Flutter, with clean interfaces, secure sign-in, notifications, payments and app store submission.",
  },
  {
    id: 2,
    title: "Web App Development",
    description:
      "Modern, responsive web applications, dashboards and custom business systems, backed by reliable APIs and databases.",
  },
  {
    id: 3,
    title: "Figma UI/UX Design",
    description:
      "App and website design in Figma, with clear user flows and interfaces that are ready for development.",
  },
  {
    id: 4,
    title: "Digital Marketing",
    description:
      "Grow your brand online with digital marketing shaped around your audience and business goals.",
  },
  {
    id: 5,
    title: "AI & Machine Learning",
    description:
      "Step into the world of AI and explore how machine learning can support your product or business.",
  },
  {
    id: 6,
    title: "Vibe Coding",
    description:
      "Build apps with AI. Turn your idea into a working application through AI-assisted development.",
  },
  {
    id: 7,
    title: "Shopify + Custom Coding",
    description:
      "Build and customize Shopify online stores with custom code that fits your brand and the way you sell.",
    isNew: true,
  },
  {
    id: 8,
    title: "SEO",
    description:
      "Search engine optimization that helps your website work toward higher visibility and rankings on Google.",
  },
];

export const DETAILED_SERVICES = [
  {
    title: "Mobile App Development",
    icon: "SiFlutter",
    points: [
      "iOS and Android apps from one Flutter codebase",
      "Sign-in, payments, maps, chat and push notifications",
      "Offline-ready flows and performance tuning",
      "Google Play and App Store release support",
    ],
  },
  {
    title: "Web App Development",
    icon: "SiNextdotjs",
    points: [
      "Customer portals, admin panels and dashboards",
      "Custom CRM, LMS and booking systems",
      "Secure REST APIs, databases and integrations",
      "Responsive, accessible web interfaces",
    ],
  },
  {
    title: "Figma UI/UX Design",
    icon: "HiOutlineCube",
    points: [
      "Mobile app and website design",
      "User flows and wireframes",
      "Interactive Figma prototypes",
      "Developer-ready design handoff",
    ],
  },
  {
    title: "Digital Marketing",
    icon: "HiOutlineCube",
    points: [
      "Online brand growth",
      "Planning around your target audience",
      "Messaging aligned with business goals",
      "Consistent brand presence online",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "HiOutlineCube",
    points: [
      "Identifying practical uses for AI",
      "AI features for apps and web products",
      "Machine learning solutions for business needs",
      "Guidance for your first AI project",
    ],
  },
  {
    title: "Vibe Coding",
    icon: "HiOutlineCube",
    points: [
      "AI-assisted app development",
      "Turning ideas into working applications",
      "Prototypes and early product versions",
      "Iteration based on your feedback",
    ],
  },
  {
    title: "Shopify + Custom Coding",
    icon: "HiOutlineCube",
    points: [
      "Shopify online store setup",
      "Theme customization with code",
      "Custom storefront sections and features",
      "Responsive shopping experience",
    ],
    isNew: true,
  },
  {
    title: "SEO",
    icon: "SiNextdotjs",
    points: [
      "Keyword and search intent research",
      "On-page content and metadata optimization",
      "Technical SEO improvements",
      "Work focused on better Google visibility",
    ],
  },
];

export const PROJECTS = [
  {
    id: "01",
    name: "Better Health - BHP",
    category: "Mobile · Health & Fitness",
    description:
      "A coach-guided fitness and nutrition app with meal planning, training programs, cycle tracking, progress graphs and direct coach access.",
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
      "A gamified habit app for kids with missions, stars, rewards and streaks, plus a parent dashboard for tasks and reminders. Works offline, with no ads.",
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
      "A digital notebook for property dealers to manage leads and listings, match clients automatically, share on WhatsApp and receive match alerts.",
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
      "A carpooling app that connects drivers and passengers, with ride search, offers, in-app chat, live trip maps, profiles and rewards.",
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
      "A neon brick-breaker arcade game with 25 handcrafted rounds, endless mode, boosts, combo scoring and unlockable skins. Plays offline, with no ads.",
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
      "Book a bike, rickshaw or car, offer your fare, choose a driver, pay by cash or JazzCash and track the trip live. Passenger and driver modes in one app.",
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
  { name: "Shopify", icon: "SiShopify", color: "#7AB55C" },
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
  // {
  //   name: "Wasay Hashmi",
  //   role: "Software Engineer",
  //   focus: "Frontend systems & product interfaces",
  //   linkedin: "#", 
  //   portfolio: "#",
  //   initials: "WH",
  //   image: "/images/wasay.jpeg",
  // },
  // {
  //   name: "Muhammad Hassan Tariq",
  //   role: "Software Engineer",
  //   focus: "Full-stack delivery & integrations",
  //   linkedin: "#", // poora profile URL
  //   portfolio: "#",
  //   initials: "HT",
  //   image: "/images/hassan.jpeg",
  // },
];

// DUMMY DATA: replace with real team members before presenting them as staff.
export const TEAM_PLACEHOLDERS = [
  ["Mobile App Developer", "iOS & Android app development", "MA"],
  ["Web App Developer", "Modern web applications", "WA"],
  ["UI/UX Designer", "App & website design in Figma", "UX"],
  ["Digital Marketing Specialist", "Online brand growth", "DM"],
  ["AI & ML Engineer", "AI and machine learning solutions", "AI"],
  ["AI-Assisted App Developer", "Vibe coding: building apps with AI", "VC"],
  ["Shopify Developer", "Store builds & custom code", "SD"],
  ["SEO Specialist", "Google search visibility", "SE"],
].map(([role, focus, initials]) => ({
  name: "To Be Announced",
  role,
  focus,
  initials,
  image: null,
  isPlaceholder: true,
}));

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
    text: "We align on goals, users, constraints, budget and decision-makers before giving any estimate.",
  },
  {
    step: "02",
    title: "Propose",
    text: "You receive written deliverables, exclusions, a timeline and milestones, so the scope is clear.",
  },
  {
    step: "03",
    title: "Build",
    text: "We deliver in iterations, with demos, quality checks and your approval at every stage.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "We handle store and web releases and monitoring, with optional retainers for ongoing improvements.",
  },
];

// Projects without a "type" are treated as "mobile".
export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Web Apps" },
  { id: "shopify", label: "Shopify Stores" },
  { id: "design", label: "UI/UX Design" },
];