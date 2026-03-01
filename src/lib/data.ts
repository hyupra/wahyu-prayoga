// ============================================================
// Portfolio Data — Wahyu Prayoga
// ============================================================

export const personal = {
    name: "Wahyu Prayoga",
    role: "Network & Infrastructure Operations Engineer | Full-Stack Developer | Database Administrator",
    taglines: [
        "Designing Scalable Enterprise Networks",
        "Building Full-Stack Web Applications",
        "Securing Infrastructure & Data Systems",
        "Bridging Network, System & Development",
    ],
    bio: `I am a Bachelor of Information Technology majoring in Informatics Engineering with over 5 years of hands-on experience as an IT enthusiast and intern professional. 
I specialize in enterprise network infrastructure, full-stack development, and database administration. 
My expertise includes system architecture design, Cisco-based network deployment, firewall security management, RESTful API development, and database performance optimization. 
I am highly committed to continuous learning, operational excellence, and building resilient, scalable systems that support mission-critical environments.`,
    email: "wahyuyoga459@gmail.com",
    phone: "+62-8578-3931695",
    location: "Bandar Lampung, Lampung, Indonesia",
    linkedin: "https://www.linkedin.com/in/wahyuuprygg/",
    portfolio: "https://portofolio-wahyu-flax.vercel.app/",
    availability: "Open to professional opportunities",
};

export const skills = [
    { name: "Enterprise Network (Cisco, Nexus, OSPF, VLAN)", level: 95, icon: "🌐" },
    { name: "Firewall & Security (ASA, FTD, FMC, VPN)", level: 92, icon: "🧱" },
    { name: "React.js / Next.js", level: 90, icon: "⚛️" },
    { name: "Node.js / Express.js", level: 88, icon: "🟢" },
    { name: "Database (MySQL, PostgreSQL, MongoDB)", level: 85, icon: "🗄️" },
    { name: "Laravel / PHP", level: 82, icon: "🔺" },
    { name: "System Monitoring (PRTG, NetFlow)", level: 87, icon: "📊" },
    { name: "RESTful API & WebSocket Architecture", level: 90, icon: "🔗" },
];

export type ProjectCategory = "All" | "Web" | "Mobile" | "IoT";

export const projects = [
    {
        id: 1,
        title: "SITASIS",
        description: "Student Savings web application with digital transaction logging and reward points system.",
        category: "Web" as ProjectCategory,
        tech: ["React.js", "Node.js", "REST API", "MongoDB"],
        color: "from-blue-600 to-indigo-600",
        live: "#",
        github: "#",
    },
    {
        id: 2,
        title: "PANTAUIN",
        description: "IoT-based fire monitoring system with real-time sensor tracking and MongoDB integration.",
        category: "IoT" as ProjectCategory,
        tech: ["React.js", "Node.js", "MongoDB", "Microcontroller"],
        color: "from-red-500 to-orange-600",
        live: "#",
        github: "#",
    },
    {
        id: 3,
        title: "Socio-Cultural",
        description: "Website-based regional language educational game with WebSocket and mobile integration.",
        category: "Web" as ProjectCategory,
        tech: ["Node.js", "Express.js", "React.js", "Socket.io", "Redis", "Docker"],
        color: "from-emerald-500 to-teal-600",
        live: "#",
        github: "#",
    },
    {
        id: 4,
        title: "PENGKAT",
        description: "Public complaints management system with RESTful API and real-time communication.",
        category: "Web" as ProjectCategory,
        tech: ["Laravel", "Vue.js", "Node.js", "WebSocket"],
        color: "from-purple-600 to-pink-600",
        live: "#",
        github: "#",
    },
    {
        id: 5,
        title: "Backup Multi Configuration Switch Cisco",
        description: "Public complaints management system with RESTful API and real-time communication.",
        category: "Web" as ProjectCategory,
        tech: ["Python", "Cisco Config", "Node.js", "WebSocket"],
        color: "from-purple-600 to-pink-600",
        live: "#",
        github: "#",
    },
];

export const experiences = [
    {
        company: "Lembaga Penjamin Simpanan",
        role: "Network & Infrastructure Operations Engineer",
        period: "Dec 2025 — Present",
        description:
            "Designed and maintained enterprise network infrastructure across DC, DRC, headquarters, and branch offices. Implemented Cisco switching (Access, Distribution, Nexus), VLAN segmentation, OSPF routing, firewall security (ASA/FTD), VPN site-to-site, PRTG monitoring, NetFlow analysis, and multi-ISP failover with Fortinet. Reduced MTTR through deep packet analysis and proactive monitoring.",
        type: "work",
    },
    {
        company: "Lembaga Penjamin Simpanan",
        role: "Application Database Administrator",
        period: "Sep 2025 — Dec 2025",
        description:
            "Executed DC-DRC simulation for 20+ critical applications and 3 enterprise databases. Managed 200+ user access lifecycle processes. Maintained 100+ production websites (Windows IIS). Performed database backup/restore and SQL performance tuning using SQL Server profiling.",
        type: "work",
    },
    {
        company: "PT. Kinema Systrans Multimedia",
        role: "Full-Stack Developer Intern",
        period: "Aug 2023 — Jan 2024",
        description:
            "Developed regional language game system using React.js and Tailwind. Designed UI/UX and ensured application performance and deployment readiness.",
        type: "work",
    },
    {
        company: "Bandar Lampung University",
        role: "Laboratory Assistant (Mechatronics)",
        period: "Aug 2022 — Present",
        description:
            "Conducted monthly facility inspections, managed equipment inventory, coordinated robotics lab training, and supported embedded system development activities.",
        type: "work",
    },
    {
        company: "Bandar Lampung University",
        role: "Bachelor of Informatics Engineering (GPA 3.9 / 4.0)",
        period: "Sep 2021 — Present",
        description:
            "Focused on full-stack development, IoT systems, embedded systems, and system architecture design. Developed multiple academic and real-world projects.",
        type: "education",
    },
];

export const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/wahyuuprygg/", icon: "linkedin" },
    { name: "Portfolio", href: "https://github.com/hyupra", icon: "globe" },
    { name: "Email", href: "mailto:wahyuyoga459@gmail.com", icon: "message" },
];