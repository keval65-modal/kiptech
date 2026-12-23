export const siteConfig = {
  name: "KIPTECH",
  tagline: "Building Exceptional Digital Products That Scale Businesses",
  description:
    "KIPTECH is a product engineering studio that designs and develops mobile apps, AI-powered solutions, SaaS platforms, marketplaces, and enterprise software for ambitious startups and forward-thinking businesses.",
  url: "https://kiptech.io",
  email: "keval@kiptech.in",
  phone: "+917020872849",
  whatsapp: "917020872849",
  address: {
    line1: "Shop no 2, Supreme Classic",
    line2: "Salunkhe Vihar Road",
    city: "Pune 411048",
    full: "Shop no 2, Supreme Classic, Salunkhe Vihar Road, Pune 411048",
    lat: 18.4974,
    lng: 73.9019,
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Shop+no+2,+Supreme+Classic,+Salunkhe+Vihar+Road,+Pune+411048",
  },
  social: {
    linkedin: "https://linkedin.com/company/kiptech",
    instagram: "https://instagram.com/kiptech",
  },
};

export const projectTypes = [
  { value: "mobile-app", label: "Mobile App" },
  { value: "web-app", label: "Web Application" },
  { value: "saas", label: "SaaS Platform" },
  { value: "marketplace", label: "Marketplace" },
  { value: "ai-automation", label: "AI / Automation" },
  { value: "enterprise", label: "Enterprise Software" },
  { value: "erp-crm", label: "ERP / CRM System" },
  { value: "ui-ux", label: "UI/UX Design" },
  { value: "other", label: "Other" },
] as const;

export type Product = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  gradient: string;
  icon: string;
  country?: string;
  stage: "Live" | "In Development" | "Beta" | "Demo";
  image: string;
  links: { label: string; href: string }[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "thru",
    name: "Thru",
    emoji: "🚗",
    description:
      "Hyperlocal marketplace platform connecting customers with nearby businesses through a seamless ordering experience.",
    longDescription:
      "Thru is a full-stack marketplace connecting consumers with local vendors — from discovery and ordering to fulfillment — built for scale across mobile and web.",
    problem: "Local businesses lacked a unified digital channel to reach nearby customers efficiently.",
    solution: "A hyperlocal marketplace with dedicated merchant and consumer apps, real-time ordering, and vendor management.",
    features: ["Multi-vendor marketplace", "Merchant dashboard", "Consumer mobile app", "Order tracking", "Location-based discovery"],
    technologies: ["React Native", "Next.js", "Node.js", "PostgreSQL", "Firebase"],
    gradient: "from-orange-400 to-brand",
    icon: "store",
    country: "India",
    stage: "Beta",
    image: "/products/thru.png",
    featured: true,
    links: [
      { label: "App Intro", href: "https://www.thrulife.in" },
      { label: "Merchant App", href: "https://merchant.kiptech.in" },
      { label: "Consumer App", href: "https://app.kiptech.in" },
    ],
  },
  {
    slug: "vibesbnb",
    name: "VibesBNB",
    emoji: "🏡",
    description:
      "Modern vacation rental and hospitality platform focused on unique stays and host management.",
    longDescription:
      "VibesBNB delivers a premium hospitality experience — helping hosts manage listings and guests discover distinctive stays worldwide.",
    problem: "Hosts needed a modern platform to showcase unique properties and manage bookings seamlessly.",
    solution: "A vacation rental platform with rich listing pages, booking flows, and host management tools.",
    features: ["Property listings", "Booking management", "Host dashboard", "Guest reviews", "Payment integration"],
    technologies: ["React", "Next.js", "Spring Boot", "PostgreSQL", "Google Cloud"],
    gradient: "from-rose-400 to-brand",
    icon: "home",
    country: "USA",
    stage: "Live",
    image: "/products/vibesbnb.png",
    featured: true,
    links: [{ label: "Visit Site", href: "https://www.vibesbnb.com" }],
  },
  {
    slug: "difm",
    name: "DIFM",
    emoji: "🛠️",
    description:
      "Service marketplace designed to simplify business and consumer task management.",
    longDescription:
      "DIFM connects people who need tasks done with skilled providers — streamlining discovery, booking, and fulfillment for everyday services.",
    problem: "Finding reliable service providers and managing tasks was fragmented and time-consuming.",
    solution: "A service marketplace with structured task flows, provider profiles, and end-to-end booking.",
    features: ["Service discovery", "Provider matching", "Task management", "Ratings & reviews", "In-app messaging"],
    technologies: ["React", "Next.js", "Node.js", "Firebase", "Docker"],
    gradient: "from-amber-400 to-brand",
    icon: "tasks",
    country: "UK",
    stage: "Beta",
    image: "/products/difm.png",
    featured: true,
    links: [{ label: "Visit Site", href: "https://difm-eight.vercel.app/" }],
  },
  {
    slug: "gnez",
    name: "Gamerz Nation eSports",
    emoji: "🎮",
    description:
      "Gamerz Nation eSports HQ — gaming lounge platform for competitive play, custom PC builds, and session bookings.",
    longDescription:
      "Gamerz Nation eSports (gnez.in) powers a premium esports lounge experience — from session bookings and tournaments to custom PC builds and community engagement.",
    problem: "Gaming lounges needed a digital platform to manage sessions, events, and community engagement.",
    solution: "An esports HQ platform with session booking, event management, and hardware showcase.",
    features: ["Session booking", "Tournament management", "Custom PC showcase", "Community features", "Lounge dashboard"],
    technologies: ["Next.js", "React", "Node.js", "Firebase"],
    gradient: "from-cyan-400 to-brand",
    icon: "gamepad",
    country: "India",
    stage: "Live",
    image: "/products/gnez.png",
    featured: true,
    links: [{ label: "Visit Site", href: "https://gnez.in" }],
  },
  {
    slug: "pawsbnb",
    name: "PawsBNB",
    emoji: "🐾",
    description:
      "Luxury pet-first accommodations platform connecting owners with curated, vet-verified stays.",
    longDescription:
      "PawsBNB reimagines pet-friendly travel with vet-verified hosts and curated luxury stays for pets and their owners.",
    problem: "Pet owners lacked trusted, premium accommodation options designed specifically for their pets.",
    solution: "A pet-first hospitality platform with verified hosts, detailed pet profiles, and curated stays.",
    features: ["Vet-verified hosts", "Pet profiles", "Curated listings", "Booking system", "Review platform"],
    technologies: ["React", "Next.js", "Node.js", "Firebase"],
    gradient: "from-violet-400 to-brand",
    icon: "paw",
    stage: "Demo",
    image: "/products/pawsbnb.png",
    featured: true,
    links: [{ label: "Visit Site", href: "https://pawsbnb.vercel.app/" }],
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export const services = [
  { name: "Mobile App Development", description: "Native and cross-platform apps built for performance, scale, and exceptional UX.", icon: "smartphone" },
  { name: "Web Applications", description: "Modern, responsive web platforms engineered for speed and reliability.", icon: "globe" },
  { name: "SaaS Platforms", description: "Multi-tenant SaaS products with subscription billing and admin dashboards.", icon: "cloud" },
  { name: "Marketplace Development", description: "Two-sided marketplaces with payments, discovery, and vendor management.", icon: "shopping" },
  { name: "AI Automation", description: "Intelligent workflows, chatbots, and AI-powered features integrated into your product.", icon: "brain" },
  { name: "Enterprise Software", description: "Mission-critical systems designed for security, compliance, and scale.", icon: "building" },
  { name: "ERP & CRM Systems", description: "Custom business systems that unify operations, sales, and customer data.", icon: "database" },
  { name: "API Development", description: "Robust, documented APIs that connect your product ecosystem seamlessly.", icon: "code" },
  { name: "UI/UX Design", description: "Research-driven interfaces that users love and investors notice.", icon: "palette" },
  { name: "Cloud Infrastructure", description: "Scalable cloud architecture on Google Cloud, Docker, and modern DevOps.", icon: "server" },
];

export const whyChoose = {
  title: "Built by Product Builders",
  description:
    "Unlike traditional agencies, KIPTECH actively creates and scales its own technology products. That experience allows us to engineer software with the mindset of founders, not just developers.",
  items: [
    { title: "Product-first thinking", description: "Every decision is guided by user value and business outcomes.", icon: "target" },
    { title: "Startup expertise", description: "We've launched products from zero — we know what speed and focus require.", icon: "rocket" },
    { title: "Beautiful UI/UX", description: "Interfaces that feel premium, intuitive, and conversion-optimized.", icon: "sparkles" },
    { title: "Scalable architecture", description: "Systems engineered to grow from MVP to millions of users.", icon: "layers" },
    { title: "AI-native solutions", description: "AI integrated thoughtfully — not as a gimmick, but as real leverage.", icon: "cpu" },
    { title: "Long-term partnerships", description: "We're invested beyond launch — in your growth, not just the invoice.", icon: "heart" },
  ],
};

export const processSteps = [
  { step: "01", title: "Discovery", description: "Understanding your vision, users, and market opportunity." },
  { step: "02", title: "Strategy", description: "Defining roadmap, scope, and measurable success criteria." },
  { step: "03", title: "UI/UX Design", description: "Crafting intuitive, premium interfaces and experiences." },
  { step: "04", title: "Development", description: "Building with clean, scalable, production-grade code." },
  { step: "05", title: "Testing", description: "Rigorous QA across devices, edge cases, and performance." },
  { step: "06", title: "Launch", description: "Deploying to production with confidence and monitoring." },
  { step: "07", title: "Growth & Support", description: "Ongoing optimization, features, and strategic partnership." },
];

export const industries = [
  { name: "Startups", icon: "rocket" },
  { name: "Healthcare", icon: "heart-pulse" },
  { name: "Pharmacies", icon: "pill" },
  { name: "Hospitality", icon: "hotel" },
  { name: "Real Estate", icon: "building" },
  { name: "Retail", icon: "shopping-bag" },
  { name: "Logistics", icon: "truck" },
  { name: "Service Businesses", icon: "wrench" },
  { name: "E-commerce", icon: "cart" },
  { name: "Enterprise", icon: "briefcase" },
];

export const technologies = [
  "React",
  "React Native",
  "Next.js",
  "Spring Boot",
  "Firebase",
  "PostgreSQL",
  "Docker",
  "Google Cloud",
  "AI APIs",
  "WhatsApp Business",
  "Node.js",
  "TypeScript",
];

export const caseStudies = featuredProducts.map((p) => ({
  slug: p.slug,
  name: p.name,
  image: p.image,
  problem: p.problem,
  solution: p.solution,
  features: p.features,
  technologies: p.technologies,
}));
export const blogPosts = [
  { slug: "app-development-cost", title: "How Much Does It Cost to Build an App?", excerpt: "A practical guide to understanding what drives app development costs and how to budget wisely.", date: "Coming Soon" },
  { slug: "ai-for-small-business", title: "AI for Small Businesses", excerpt: "How ambitious businesses can leverage AI without enterprise budgets or complexity.", date: "Coming Soon" },
  { slug: "mvp-vs-full-product", title: "MVP vs Full Product", excerpt: "When to ship fast, when to invest more, and how to make the right call for your stage.", date: "Coming Soon" },
  { slug: "react-native-vs-flutter", title: "React Native vs Flutter", excerpt: "An honest comparison for founders choosing a mobile stack in 2026.", date: "Coming Soon" },
  { slug: "startup-mistakes", title: "Startup Mistakes to Avoid", excerpt: "Lessons from building multiple products — and what we'd do differently.", date: "Coming Soon" },
];

export const faqs = [
  { question: "How much does an app cost?", answer: "There is no fixed price — it depends on complexity, features, integrations, and timeline. We provide a transparent, detailed quote after a discovery call where we understand your vision and requirements." },
  { question: "How long does development take?", answer: "Timelines vary by scope. MVPs can ship in weeks; complex platforms take months. We work in agile sprints with regular deliverables so you see steady, measurable progress." },
  { question: "Do clients own the source code?", answer: "Yes. Upon project completion and final payment, you receive full ownership of all source code, designs, and assets. We believe in transparent, founder-friendly partnerships." },
  { question: "Can you sign an NDA?", answer: "Absolutely. We're happy to sign NDAs before any detailed discussions. Your ideas and intellectual property are always treated with strict confidentiality." },
  { question: "Do you provide maintenance?", answer: "Yes. We offer ongoing maintenance including bug fixes, security updates, performance optimization, and feature enhancements. Many clients choose our monthly retainer for peace of mind." },
  { question: "Can AI features be added later?", answer: "Definitely. We architect systems with extensibility in mind. AI features — chatbots, recommendations, automation — can be integrated at any stage without rebuilding from scratch." },
  { question: "Do you publish apps to stores?", answer: "Yes. We handle App Store and Google Play submission, including assets, compliance, and release management as part of our mobile delivery process." },
  { question: "Can existing systems be integrated?", answer: "Absolutely. We integrate with ERPs, CRMs, payment gateways, and third-party APIs. Our team assesses your current stack and designs seamless, reliable connections." },
];

export const navLinks = [
  { label: "The road", href: "/#road" },
  { label: "Products", href: "/#products" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const footerLinks = {
  company: [
    { label: "About", href: "#why-us" },
    { label: "Process", href: "#process" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "#", badge: "Coming Soon" },
  ],
  products: [
    { label: "Thru", href: "/products#thru" },
    { label: "VibesBNB", href: "/products#vibesbnb" },
    { label: "DIFM", href: "/products#difm" },
    { label: "Gamerz Nation eSports", href: "/products#gnez" },
    { label: "PawsBNB", href: "/products#pawsbnb" },
    { label: "All Products", href: "/products" },
  ],
  services: [
    { label: "Mobile Apps", href: "#services" },
    { label: "Web Applications", href: "#services" },
    { label: "SaaS Platforms", href: "#services" },
    { label: "AI Automation", href: "#services" },
    { label: "Enterprise Software", href: "#services" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

export const stageStyles: Record<string, string> = {
  Live: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Beta: "bg-amber-50 text-amber-700 border border-amber-200",
  "In Development": "bg-sky-50 text-sky-700 border border-sky-200",
  Demo: "bg-violet-50 text-violet-700 border border-violet-200",
};

/** The five stations of the "Build the road" journey on the homepage. */
export const journeySteps = [
  {
    id: "idea",
    title: "Idea",
    heading: "Discovery & strategy",
    description:
      "We dig into your users, market and numbers, then agree on what to build first and how we'll know it's working.",
    icon: "lightbulb",
  },
  {
    id: "design",
    title: "Design",
    heading: "Interfaces that feel obvious",
    description:
      "Flows, wireframes and polished UI, tested with real people before a line of production code is written.",
    icon: "pen",
  },
  {
    id: "build",
    title: "Build",
    heading: "Clean, scalable code",
    description:
      "Mobile, web, AI and backend, built in weekly sprints you can see, click through and steer.",
    icon: "blocks",
  },
  {
    id: "launch",
    title: "Launch",
    heading: "Ship with confidence",
    description:
      "QA across devices, store submissions and monitoring. Launch day should be boring, in the best way.",
    icon: "rocket",
  },
  {
    id: "scale",
    title: "Scale",
    heading: "Grow after go-live",
    description:
      "New features, performance work and support. We stay on the road with you long after launch.",
    icon: "trending",
  },
] as const;

/** Short labels used in chips and the ticker. */
export const buildKinds = [
  "Mobile apps",
  "Web apps",
  "SaaS platforms",
  "Marketplaces",
  "AI automation",
  "Enterprise software",
  "ERP & CRM",
  "APIs",
  "UI/UX design",
  "Cloud infrastructure",
];

/** Stations shown on the journey rail, in page order. */
export const stations = [
  { id: "start", label: "Start" },
  { id: "road", label: "The road" },
  { id: "products", label: "Products" },
  { id: "night", label: "Night shift" },
  { id: "faq", label: "Questions" },
  { id: "contact", label: "Destination" },
] as const;
