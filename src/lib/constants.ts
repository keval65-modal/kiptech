export const siteConfig = {
  name: "KIPTECH",
  tagline: "Building Technology That Moves Businesses Forward",
  description:
    "KIPTECH designs and develops mobile applications, AI-powered solutions, web platforms, marketplaces, and custom software for startups and enterprises.",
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
    instagram: "https://instagram.com/kiptech",
  },
};

export const stats = [
  { value: 5, suffix: "+", label: "Products Built" },
  { value: 100, suffix: "%", label: "Mobile & Web Expertise" },
  { value: 100, suffix: "%", label: "AI Integration Ready" },
  { value: 7, suffix: "", label: "End-to-End Development", suffixLabel: " Phases" },
];

export const products = [
  {
    name: "Thru",
    description:
      "Marketplace platform connecting customers with local vendors through seamless ordering.",
    gradient: "from-orange-400 to-brand",
    icon: "store",
    country: "India",
    stage: "Beta",
    image: "/products/thru.png",
    links: [
      { label: "App Intro", href: "https://www.thrulife.in" },
      { label: "Merchant App", href: "https://merchant.kiptech.in" },
      { label: "Consumer App", href: "https://app.kiptech.in" },
    ],
  },
  {
    name: "VibesBNB",
    description:
      "Vacation rental platform focused on unique stays and modern hospitality experiences.",
    gradient: "from-rose-400 to-brand",
    icon: "home",
    country: "USA",
    stage: "Prod",
    image: "/products/vibesbnb.png",
    links: [{ label: "Visit Site", href: "https://www.vibesbnb.com" }],
  },
  {
    name: "DIFM",
    description:
      "Service marketplace simplifying business and consumer task management.",
    gradient: "from-amber-400 to-brand",
    icon: "tasks",
    country: "UK",
    stage: "Beta",
    image: "/products/difm.png",
    links: [{ label: "Visit Site", href: "https://difm-eight.vercel.app/" }],
  },
  {
    name: "PawsBNB",
    description:
      "Luxury pet-first accommodations platform connecting owners with curated, vet-verified stays.",
    gradient: "from-violet-400 to-brand",
    icon: "paw",
    stage: "Demo",
    image: "/products/pawsbnb.png",
    links: [{ label: "Visit Site", href: "https://pawsbnb.vercel.app/" }],
  },
  {
    name: "Gnez",
    description:
      "Esports HQ and gaming lounge platform for competitive play, custom PC builds, and session bookings.",
    gradient: "from-cyan-400 to-brand",
    icon: "gamepad",
    country: "India",
    stage: "Prod",
    image: "/products/gnez.png",
    links: [{ label: "Visit Site", href: "https://gnez.in" }],
  },
];

export const services = [
  { name: "Mobile App Development", icon: "smartphone" },
  { name: "Web Application Development", icon: "globe" },
  { name: "AI & Automation", icon: "brain" },
  { name: "Marketplace Platforms", icon: "shopping" },
  { name: "SaaS Products", icon: "cloud" },
  { name: "Custom ERP & CRM Systems", icon: "database" },
  { name: "Cloud Infrastructure", icon: "server" },
  { name: "API Development", icon: "code" },
  { name: "UI/UX Design", icon: "palette" },
  { name: "WhatsApp Business Integrations", icon: "message" },
];

export const whyChoose = [
  {
    title: "Product-first mindset",
    description: "We build products that solve real problems, not just features.",
    icon: "target",
  },
  {
    title: "Startup experience",
    description: "We've been in your shoes — we know what it takes to launch fast.",
    icon: "rocket",
  },
  {
    title: "Scalable architecture",
    description: "Built to grow with your business from day one to millions of users.",
    icon: "layers",
  },
  {
    title: "Modern technologies",
    description: "Latest frameworks and tools for performance, security, and maintainability.",
    icon: "cpu",
  },
  {
    title: "Beautiful user experiences",
    description: "Pixel-perfect interfaces that users love and remember.",
    icon: "sparkles",
  },
  {
    title: "Long-term support",
    description: "We're partners for the journey, not just the launch.",
    icon: "heart",
  },
];

export const processSteps = [
  { step: "01", title: "Discovery", description: "Understanding your vision, goals, and users." },
  { step: "02", title: "Strategy", description: "Defining roadmap, scope, and success metrics." },
  { step: "03", title: "Design", description: "Crafting intuitive interfaces and experiences." },
  { step: "04", title: "Development", description: "Building with clean, scalable code." },
  { step: "05", title: "Testing", description: "Rigorous QA across devices and scenarios." },
  { step: "06", title: "Deployment", description: "Launching to production with confidence." },
  { step: "07", title: "Growth & Support", description: "Ongoing optimization and partnership." },
];

export const technologies = [
  "React",
  "React Native",
  "Next.js",
  "Spring Boot",
  "Firebase",
  "PostgreSQL",
  "Google Cloud",
  "Docker",
  "AI APIs",
  "Node.js",
];

export const faqs = [
  {
    question: "How much does an app cost?",
    answer:
      "There is no one-size-fits-all price — it depends entirely on the complexity of your project, the features you need, integrations required, and your timeline. We provide a detailed, transparent quote after understanding your requirements during a discovery call.",
  },
  {
    question: "How long does development take?",
    answer:
      "Development timelines depend on the complexity and scope of your project. Simpler products move faster; larger platforms with custom integrations take longer. We work in agile sprints with regular deliverables so you see steady progress throughout.",
  },
  {
    question: "Do clients own the code?",
    answer:
      "Yes. Upon project completion and final payment, you receive full ownership of all source code, designs, and assets. We believe in transparent partnerships.",
  },
  {
    question: "Can existing systems be integrated?",
    answer:
      "Absolutely. We specialize in integrating with existing ERPs, CRMs, payment gateways, and third-party APIs. Our team assesses your current stack and designs seamless connections.",
  },
  {
    question: "Do you provide maintenance?",
    answer:
      "Yes. We offer ongoing maintenance plans including bug fixes, security updates, performance optimization, and feature enhancements. Many clients choose our monthly retainer for peace of mind.",
  },
  {
    question: "Can AI be added later?",
    answer:
      "Definitely. We architect systems with extensibility in mind. AI features like chatbots, recommendations, and automation can be added at any stage without rebuilding from scratch.",
  },
];

export const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export const footerLinks = [
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Technologies", href: "#technologies" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
