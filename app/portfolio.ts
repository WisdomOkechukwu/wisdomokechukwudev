// Résumé content and technology stacks confirmed by Wisdom.
export const site = {
  url: "https://wisdom-okechukwu-portfolio.flourishingblueberry6.chatgpt.site",
  name: "Wisdom Okechukwu",
  jobTitle: "Fullstack Software Engineer",
  description: "Wisdom Okechukwu is a fullstack software engineer with 5+ years building secure payment systems, fraud prevention, and fullstack web platforms with Laravel, Node.js, TypeScript, React, and Go.",
  location: "Nigeria",
  specialties: "Secure payment systems, API architecture, microservices, data protection, fraud prevention, CI/CD, Scrum and Kanban",
  education: { degree: "B.Sc. Computer Science", school: "Covenant University", dates: "Aug 2015 – Jul 2019" },
};

export const profile = {
  email: "thewisdomokechukwu@gmail.com",
  whatsappUrl: "https://wa.me/2349068982486",
  resume: "/wisdom-okechukwu-resume.pdf",
};

export const roles = [
  {
    id: "dantown", company: "Dantown", title: "Backend Developer", dates: "Nov 2021 – Present",
    headline: "Keeping every wallet in balance",
    story: "At Dantown, I build the Laravel services that keep wallet balances dependable. I reconcile internal records with each payment provider and built fraud and anomaly checks that cut transaction inconsistencies by over 60%.",
    focus: "Payment processing & wallet infrastructure", tools: ["Laravel", "PHP", "TypeScript", "Node.js", "Docker", "MySQL", "Redis"],
    contributions: [
      "Built fraud detection and anomaly tracking that reduced transaction inconsistencies by over 60%.",
      "Engineered and maintained high-volume financial systems and integrated multiple payment gateways.",
      "Built automated wallets with reconciliation and optimized the APIs handling transactions and balances.",
      "Collaborated across teams on payment experiences and PCI-compliant handling of sensitive data.",
    ],
  },
  {
    id: "tribe", company: "Tribe", title: "Lead Engineer", dates: "Feb 2025 – Aug 2025",
    headline: "Turning identity checks into safer accounts",
    story: "At Tribe, I led the system behind face-matching verification and behavioural analytics. It gave the team a clearer signal when account activity looked suspicious and helped reduce fraudulent activity by 92%.",
    focus: "Fraud prevention & identity verification", tools: ["Laravel", "TypeScript", "Node.js", "React Native", "Next.js", "AWS", "DigitalOcean", "Go", "Docker", "MySQL", "Redis"],
    contributions: [
      "Designed a fraud prevention and behavioral analytics system that reduced fraudulent activity by 92%.",
      "Architected Laravel and Node.js microservices with AWS integration.",
      "Added face detection and matching to user verification, working with product and design on account security.",
    ],
  },
  {
    id: "open-policy", company: "Open Policy", title: "Lead Engineer", dates: "Jan 2025 – Jul 2025",
    headline: "Making public data faster to use",
    story: "At Open Policy, I led the build from Laravel APIs through to React dashboards. Caching and background processing improved backend performance by 80%, while the Azure delivery pipeline held the platform at 99.9% uptime. I also integrated OpenAI to bring AI-assisted interactions into the platform.",
    focus: "Government information platform", tools: ["Laravel", "React", "TypeScript", "Node.js", "React Native", "Next.js", "Azure", "GitHub Actions", "Docker", "PostgreSQL", "Redis", "OpenAI"],
    contributions: [
      "Improved backend performance by 80% through caching and asynchronous processing.",
      "Led fullstack development of a government information platform with Laravel APIs and React dashboards.",
      "Implemented authentication and role-based access control following OWASP guidelines.",
      "Managed Azure delivery pipelines and maintained 99.9% uptime.",
      "Integrated OpenAI to support AI-assisted platform interactions.",
    ],
  },
  {
    id: "tapol", company: "Tapol", title: "Lead Engineer", dates: "Oct 2023 – Nov 2023",
    headline: "One workspace for every kind of user",
    story: "At Tapol, I led the team building a Laravel and Vue administration platform for multiple user roles. I improved slow API paths, introduced caching, and helped junior developers ship with confidence.",
    focus: "Multi-role administration", tools: ["Laravel", "Vue.js", "TypeScript", "Node.js", "Docker", "MySQL", "Redis"],
    contributions: [
      "Improved responsiveness and data reliability through API optimization and caching.",
      "Directed development of a multi-role administration and management platform.",
      "Mentored junior developers and maintained collaborative code quality standards.",
    ],
  },
  {
    id: "hara", company: "HARA", title: "Full Stack Developer", dates: "Feb 2022 – Jan 2023",
    headline: "Making digital assets easier to run",
    story: "At HARA, I built the backend for user operations and the admin experience for a digital asset platform. My performance work improved the system by 20%, making day-to-day asset management smoother for its users.",
    focus: "Digital asset management", tools: ["Laravel", "React", "TypeScript", "Node.js", "Docker", "MySQL", "Redis"],
    contributions: [
      "Developed digital asset management systems and improved performance by 20%.",
      "Built backend modules for user operations and administrative dashboards.",
      "Worked in an Agile team to deliver user-focused product enhancements.",
    ],
  },
];

export const toolkit = [
  {
    group: "Languages & frameworks",
    skills: [
      { name: "Go", logo: "go" },
      { name: "PHP", logo: "php" },
      { name: "Laravel", logo: "laravel" },
      { name: "Livewire", logo: "livewire" },
      { name: "Inertia.js", logo: "inertia" },
      { name: "JavaScript (ES6+)", logo: "javascript" },
      { name: "React.js", logo: "react" },
      { name: "React Native", logo: "react" },
      { name: "Next.js", logo: "nextdotjs" },
      { name: "Vue.js", logo: "vuedotjs" },
      { name: "Node.js", logo: "nodedotjs" },
      { name: "Flutter", logo: "flutter" },
      { name: "TypeScript", logo: "typescript" },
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
    group: "DevOps & cloud",
    skills: [
      { name: "AWS", logo: "aws" },
      { name: "Azure", logo: "azure" },
      { name: "DigitalOcean", logo: "digitalocean" },
      { name: "Docker", logo: "docker" },
      { name: "GitHub Actions", logo: "githubactions" },
    ],
  },
  {
    group: "AI & automation",
    skills: [
      { name: "OpenAI", logo: "openai" },
    ],
  },
];

export const highlights = [
  { icon: "payments", role: "dantown", name: "Payment gateway integrations", description: "Multi-channel payment APIs with real-time verification and automated refunds." },
  { icon: "fraud", role: "tribe", name: "Fraud detection & behavioral analytics", description: "Machine-learning-assisted transaction tracking that flags anomalies." },
  { icon: "security", role: "open-policy", name: "Secure API systems", description: "Tokenized, role-based gateways for communication between microservices." },
] as const;
