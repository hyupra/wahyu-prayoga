// ============================================================
// Portfolio Data — Wahyu Prayoga
// ============================================================

export const personal = {
    name: "Wahyu Prayoga",
    role: "IT Application Operations",
    taglines: [
        "Ensuring Production Application Availability",
        "Administering SQL Server Always On Availability Groups",
        "Planning DC–DRC Disaster Recovery",
        "Operating Docker Swarm & SharePoint Infrastructure",
    ],
    bio: `IT Application Operations professional at Lembaga Penjamin Simpanan (LPS) responsible for the availability of production applications. Hands-on experience in SQL Server database administration (Always On Availability Groups, instance migration, performance analysis), SharePoint/ECM on-premises administration, Docker Swarm container operations, production deployment management, and DC–DRC disaster recovery planning and simulation. Proven track record in root cause analysis of critical production incidents and in producing operational runbooks and change documentation. Bachelor of Informatics Engineering (GPA 3.9/4.0) with a full-stack development background.`,
    email: "wahyuyoga459@gmail.com",
    phone: "+62 857-8393-1695",
    location: "South Jakarta, Indonesia",
    linkedin: "https://www.linkedin.com/in/wahyuuprygg/",
    portfolio: "https://portofolio-wahyu-flax.vercel.app/",
    availability: "Open to professional opportunities",
    resumeUrl: "/Wahyu-Prayoga-CV.pdf",
};

export const skills = [
    { name: "SQL Server (Always On AG, Backup/Restore, SSIS, Profiler)", icon: "database" },
    { name: "Docker Swarm & Portainer", icon: "boxes" },
    { name: "SharePoint / ECM (StoragePoint, HCP, RBS)", icon: "folder" },
    { name: "IIS & Windows Server Administration", icon: "server" },
    { name: "DC–DRC Disaster Recovery Planning", icon: "shield" },
    { name: "GitLab CI/CD & Nexus Registry", icon: "git-branch" },
    { name: "PowerShell & Bash Scripting", icon: "terminal" },
    { name: "Full-Stack Development (ASP.NET, React, Laravel)", icon: "code" },
];

export type ProjectCategory = "All" | "Web" | "IoT";

export const projects = [
    {
        id: 1,
        title: "PANTAUIN",
        description: "IoT fire monitoring system — fully responsible for a React.js dashboard and Node.js RESTful API monitoring fire-sensor data in real time; integrated microcontroller sensor streams into MongoDB.",
        category: "IoT" as ProjectCategory,
        tech: ["React.js", "Node.js", "MongoDB", "REST API", "Microcontroller"],
        color: "from-red-500 to-orange-600",
        live: "#",
        github: "#",
    },
    {
        id: 2,
        title: "Socio-Cultural",
        description: "Web-based regional language game — implemented Node.js, Express.js, React.js, Socket.io, MongoDB, Redis, and Docker with RESTful API and WebSocket architecture; also built a mobile version with Kotlin.",
        category: "Web" as ProjectCategory,
        tech: ["Node.js", "Express.js", "React.js", "Socket.io", "Redis", "Docker", "Kotlin"],
        color: "from-emerald-500 to-teal-600",
        live: "#",
        github: "#",
    },
    {
        id: 3,
        title: "DB Health Center",
        description: "Internal database health-check and monitoring dashboard built for LPS's Database & Application team — tracks SQL Server Always On AG sync status, connection latency, and uptime across 20+ production database warehouses, raises real-time warning notifications when latency exceeds threshold, and doubles as a searchable documentation knowledge base for the team.",
        category: "Web" as ProjectCategory,
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "SQL Server", "Docker"],
        color: "from-blue-600 to-indigo-600",
        cover: "/projects/db-health-center/dashboard-overview.png",
        live: "#",
        github: "#",
        caseStudy: "/projects/db-health-center",
    },
];

export const dbHealthCenter = {
    title: "DB Health Center",
    tagline: "Database Health-Check & Monitoring Dashboard",
    screenshots: [
        { src: "/projects/db-health-center/login.png", alt: "DB Health Center login screen" },
        { src: "/projects/db-health-center/dashboard-connections.png", alt: "Connected applications and health check history" },
        { src: "/projects/db-health-center/dashboard-overview.png", alt: "Dashboard overview with database warehouse status" },
    ],
    description:
        "An internal monitoring and knowledge-base platform built for LPS's Database & Application team. It continuously health-checks production database warehouses, tracks SQL Server Always On Availability Group sync status, and surfaces latency, uptime, and connection issues in real time — replacing manual, ad-hoc checks with a single operational source of truth.",
    deployment:
        "Deployed as a containerized service on Docker Swarm — the same production container platform used to run LPS's core applications, with GitLab CI/CD pushing images to a private Nexus registry.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "SQL Server", "Docker Swarm"],
    features: [
        {
            title: "Health Dashboard",
            icon: "gauge",
            description: "At-a-glance status cards — Total, Healthy, Warning, and Critical — summarizing the health of every monitored database warehouse.",
        },
        {
            title: "Database Warehouse Directory",
            icon: "database",
            description: "Searchable list of all monitored databases with host, environment, latency, uptime, and Always On AG sync status per instance.",
        },
        {
            title: "Real-Time Health Check History",
            icon: "history",
            description: "Timestamped log of automated health checks with latency readings and a healthy/warning verdict for every run.",
        },
        {
            title: "Issue Notifications",
            icon: "alert",
            description: "Automatic warning alerts when connection latency exceeds the configured threshold, with per-database detail for fast triage.",
        },
        {
            title: "Connected Applications Snapshot",
            icon: "plug",
            description: "Live view of which applications and services are actively connected to each database, by login account and session count.",
        },
        {
            title: "Connection Configuration",
            icon: "settings",
            description: "Centralized management of the database connection configs used by the health-check engine.",
        },
        {
            title: "Documentation Search",
            icon: "search",
            description: "Searchable internal knowledge base for the Database & Application team's runbooks and references.",
        },
        {
            title: "User Management",
            icon: "users",
            description: "Role-based access control for Admin/IT team members using the platform.",
        },
    ],
};

export const experiences = [
    {
        company: "Lembaga Penjamin Simpanan (LPS)",
        role: "IT Application Operations",
        period: "Sep 2025 — Present",
        bullets: [
            "Maintain the stability and availability of production applications running on IIS and Docker Swarm across the corporate environment, covering core systems such as ICS, BPM, eCorrespondence, E-Reporting, and internal portals.",
            "Administer production SQL Server databases: Always On Availability Group operations, backup/restore, linked server management, SQL Agent job remediation, and performance analysis using DMVs and SQL Profiler.",
            "Planned and executed DC–DRC disaster recovery simulations (failover/failback) for nine core LPS applications using Always On AG — including clusterless (CLUSTER_TYPE=NONE) manual T-SQL failover procedures — and authored the complete step-by-step runbooks for each application.",
            "Executed a production SQL Server instance migration end-to-end, including linked server re-pointing, SQL Agent job repair, and SSISDB redeployment, with verified data and job integrity post-migration.",
            "Administer SharePoint on-premises and ECM infrastructure (StoragePoint/HCP BLOB storage, RBS, content database restore); led root cause analysis of a company-wide document access outage and an Office Online Server outage, restoring both services.",
            "Operate Docker Swarm production clusters via Portainer: application deployments, service troubleshooting (crash-loop recovery), and a full DC–DRC image-parity audit of 50 production services.",
            "Deploy releases from development teams to production on IIS and Docker platforms, integrated with GitLab and a private Nexus registry, following change management procedures.",
            "Support application-level troubleshooting with development teams (ASP.NET, Entity Framework, CodeIgniter), including reverse-engineering application data layers via SQL Profiler; produce change request documents, RCA reports, and operational runbooks.",
        ],
        type: "work",
    },
    {
        company: "PT Kinema Systrans Multimedia (Infinite Studios)",
        role: "Full-Stack Developer, Intern",
        period: "Aug 2023 — Feb 2024",
        bullets: [
            "Designed the system architecture and UI/UX for a web-based regional language game platform.",
            "Built the front-end using React.js and Tailwind CSS, integrated with a RESTful API and WebSocket backend.",
        ],
        type: "work",
    },
    {
        company: "Universitas Bandar Lampung — Mechatronics Laboratory",
        role: "Laboratory Assistant",
        period: "Aug 2022 — Feb 2025",
        bullets: [
            "Coordinated technical training for the programming and electronics divisions and managed laboratory equipment, inventory, and lending administration.",
        ],
        type: "work",
    },
    {
        company: "Universitas Bandar Lampung",
        role: "Bachelor of Informatics Engineering — GPA 3.9 / 4.0",
        period: "Sep 2021 — Aug 2025",
        bullets: [
            "Focused on full-stack development, IoT systems, embedded systems, and system architecture design. Developed multiple academic and real-world projects.",
        ],
        type: "education",
    },
];

export const achievements = [
    {
        title: "Participant — Techniscope x tiket.com Hackathon 3.0",
        org: "BINUS University",
        year: "2023",
    },
    {
        title: "2nd Place — LKS Mobile Robotics",
        org: "Metro City, Lampung",
        year: "2019",
    },
    {
        title: "1st Place — KWARCAB Appropriate Technology",
        org: "Metro City, Lampung",
        year: "2019",
    },
];

export const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/wahyuuprygg/", icon: "linkedin" },
    { name: "Portfolio", href: "https://portofolio-wahyu-flax.vercel.app/", icon: "globe" },
    { name: "Email", href: "mailto:wahyuyoga459@gmail.com", icon: "message" },
];
