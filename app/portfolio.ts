// Résumé content and technology stacks confirmed by Wisdom. Keep this in step with public/wisdom-okechukwu-resume.pdf.
export const site = {
  url: "https://wisdomokechukwu.vercel.app",
  name: "Wisdom Okechukwu",
  jobTitle: "Full Stack Software Engineer",
  description: "Wisdom Okechukwu is a full stack software engineer with 5+ years building payment, wallet, crypto, and fraud-prevention systems for fintech and government platforms with Laravel, Node.js, TypeScript, React, and Vue.",
  availability: "Open to remote work",
  specialties: "Payment systems, fraud prevention, API architecture, data protection, PCI DSS and OWASP practices, Agile (Scrum and Kanban)",
  education: { degree: "B.Sc. Computer Science", school: "Covenant University", dates: "Aug 2015 – Jul 2019" },
};

export const profile = {
  email: "thewisdomokechukwu@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/wisdom-okechukwu/",
  resume: "/wisdom-okechukwu-resume.pdf",
};

// The first contribution is summarised by `story` on the homepage card, so the card lists the rest; role pages list them all.
export const roles = [
  {
    id: "dantown", company: "Dantown", title: "Backend Developer", dates: "Nov 2021 – Present",
    headline: "Keeping every wallet in balance",
    story: "At Dantown, I build the payment, wallet, and crypto systems behind millions in daily transactions, with multiple payment gateways and automated reconciliation. I integrate new crypto tokens and blockchain networks with Fireblocks and built fault-tolerant webhook delivery for business customers.",
    focus: "Payments, wallets & crypto infrastructure", tools: ["PHP", "Laravel", "TypeScript", "Node.js", "Vue.js", "Fireblocks", "Tatum", "PostgreSQL", "MySQL", "Redis", "WebSockets", "Docker"],
    contributions: [
      "Build and maintain high-volume payment, wallet, and crypto systems handling millions in daily transactions, with multiple payment gateways and automated reconciliation.",
      "Integrated new crypto tokens and blockchain networks into the Dantown crypto system for business customers, using Fireblocks.",
      "Built a fault-tolerant webhook delivery system for business customers using the Dantown crypto system.",
      "Built user tracking and engagement features that brought in ~$200,000 in revenue between Q1 and Q3 2023.",
      "Built fraud detection and anomaly tracking that reduced transaction inconsistencies by over 60%.",
      "Built a user data visualizer that helped the company win back 35% of churned users.",
      "Automated internal business operations, improving operational efficiency by 70%.",
      "Analyzed transaction data to find user behavior patterns; the resulting improvements raised engagement and satisfaction by 40%.",
    ],
  },
  {
    id: "tribe", company: "Tribe", title: "Lead Engineer · Contract", dates: "Feb 2025 – Aug 2025",
    headline: "Turning identity checks into safer accounts",
    story: "At Tribe, I designed and led a fraud-prevention and behavioral analytics system, backed by face detection and matching in user verification. It reduced fraudulent activity by 92%.",
    focus: "Fraud prevention & identity verification", tools: ["Laravel", "Node.js", "TypeScript", "Go", "Next.js", "React Native", "AWS", "DigitalOcean", "MySQL", "Redis"],
    contributions: [
      "Designed and led a fraud-prevention and behavioral analytics system that reduced fraudulent activity by 92%.",
      "Architected Laravel and Node.js microservices on AWS.",
      "Added face detection and matching to user verification, working with product and design on account security.",
    ],
  },
  {
    id: "open-policy", company: "Open Policy", title: "Lead Engineer · Contract", dates: "Jan 2025 – Jul 2025",
    headline: "Making public data faster to use",
    story: "At Open Policy, I led full stack development of a government information platform, from Laravel APIs to React dashboards. Caching and asynchronous processing improved backend performance by 80%, and the Azure pipelines kept the platform at 99.9% uptime.",
    focus: "Government information platform", tools: ["Laravel", "React", "Next.js", "TypeScript", "PostgreSQL", "Redis", "Azure", "GitHub Actions", "OpenAI"],
    contributions: [
      "Led full stack development of a government information platform, from Laravel APIs to React dashboards.",
      "Improved backend performance by 80% through caching and asynchronous processing.",
      "Ran the Azure CI/CD pipelines and kept the platform at 99.9% uptime.",
      "Implemented authentication and role-based access control following OWASP guidelines.",
      "Integrated OpenAI to add AI-assisted interactions to the platform.",
    ],
  },
  {
    id: "tapol", company: "Tapol", title: "Full Stack Developer · Contract", dates: "Oct 2023 – Nov 2023",
    headline: "One workspace for every kind of user",
    story: "At Tapol, I built the Vue and Inertia interface for a Laravel platform with multiple user roles and integrated it with the backend APIs, then optimized those APIs and set up application performance monitoring.",
    focus: "Multi-role administration", tools: ["Laravel", "Vue.js", "Inertia.js", "Alpine.js", "Node.js", "PostgreSQL", "Redis"],
    contributions: [
      "Built the UI in Vue.js and Inertia.js and integrated it with the backend APIs.",
      "Built an admin dashboard for user approval and management.",
      "Optimized backend APIs for performance and set up application performance monitoring.",
    ],
  },
  {
    id: "yaocrypt", company: "YaoCrypt", title: "Software Developer · Contract", dates: "Oct 2022 – Jan 2023",
    headline: "Crypto payments that stay secure",
    story: "At YaoCrypt, I built a secure crypto payment system for Web2 platforms. Security measures cut fraudulent transactions and unauthorized access by 85%, and performance work made internal transfers 90% faster.",
    focus: "Crypto payments", tools: ["PHP", "Laravel", "JavaScript", "PostgreSQL", "Tatum"],
    contributions: [
      "Built a secure crypto payment system for Web2 platforms.",
      "Added security measures that reduced fraudulent transactions and unauthorized access by 85%.",
      "Built internal and external transfers, making internal transfers 90% faster.",
      "Performance fixes increased transaction speed by 40% and cut server load by 60%.",
    ],
  },
  {
    id: "hara", company: "HARA", title: "Full Stack Developer · Contract", dates: "Feb 2022 – Jan 2023",
    headline: "Making gift cards easier to run",
    story: "At HARA, I built the admin dashboard for a gift card management platform. Operational fixes made the system 20% more efficient and cut customer complaints by 15%.",
    focus: "Gift card management", tools: ["PHP", "Laravel", "Vue.js", "JavaScript", "PostgreSQL", "Bootstrap"],
    contributions: [
      "Built the admin dashboard for a gift card management platform, covering transactions, system monitoring, and customer behavior analysis.",
      "Operational fixes made the system 20% more efficient and cut customer complaints by 15%.",
      "Worked with design and marketing on campaigns and referral programs that grew revenue and customer acquisition by 10%.",
    ],
  },
];

// Skills mirror the résumé's Skills section. `logo` names an SVG in public/tool-logos; skills without one are listed but left out of the logo marquee.
type Skill = { name: string; logo?: string };
export const toolkit: { group: string; skills: Skill[] }[] = [
  {
    group: "Backend",
    skills: [
      { name: "PHP", logo: "php" },
      { name: "Laravel", logo: "laravel" },
      { name: "Livewire", logo: "livewire" },
      { name: "Node.js", logo: "nodedotjs" },
      { name: "Express.js", logo: "express" },
      { name: "Go", logo: "go" },
      { name: "Java" },
      { name: "Eloquent ORM" },
      { name: "Sequelize", logo: "sequelize" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "Microservices" },
    ],
  },
  {
    group: "Frontend and mobile",
    skills: [
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript (ES6+)", logo: "javascript" },
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextdotjs" },
      { name: "Vue.js", logo: "vuedotjs" },
      { name: "Inertia.js", logo: "inertia" },
      { name: "Alpine.js", logo: "alpinedotjs" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "Bootstrap", logo: "bootstrap" },
      { name: "React Native", logo: "react" },
      { name: "Flutter", logo: "flutter" },
    ],
  },
  {
    group: "Databases",
    skills: [
      { name: "MySQL", logo: "mysql" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "Redis", logo: "redis" },
    ],
  },
  {
    group: "Cloud and DevOps",
    skills: [
      { name: "AWS", logo: "aws" },
      { name: "Azure", logo: "azure" },
      { name: "DigitalOcean", logo: "digitalocean" },
      { name: "Docker", logo: "docker" },
      { name: "CI/CD" },
      { name: "GitHub Actions", logo: "githubactions" },
      { name: "Git", logo: "git" },
    ],
  },
  {
    group: "Testing and monitoring",
    skills: [
      { name: "PHPUnit" },
      { name: "Pest" },
      { name: "Jest", logo: "jest" },
      { name: "Sentry", logo: "sentry" },
      { name: "Laravel Telescope" },
    ],
  },
  {
    group: "Payments and crypto",
    skills: [
      { name: "Payment gateway integration" },
      { name: "Fireblocks" },
      { name: "Tatum" },
      { name: "Webhooks" },
      { name: "Wallets and reconciliation" },
    ],
  },
  {
    group: "AI",
    skills: [
      { name: "OpenAI API", logo: "openai" },
    ],
  },
];

export const highlights = [
  { icon: "payments", role: "dantown", name: "Payment, wallet & crypto infrastructure", description: "Fireblocks token and network integrations, and fault-tolerant webhook delivery for business customers." },
  { icon: "fraud", role: "tribe", name: "Fraud prevention & behavioral analytics", description: "Behavioral analytics and face matching that cut fraudulent activity by 92%." },
  { icon: "security", role: "open-policy", name: "Secure government platform", description: "OWASP-aligned authentication and role-based access, kept at 99.9% uptime on Azure." },
] as const;
