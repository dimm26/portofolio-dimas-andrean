export const PROFILE = {
  collection: "COLLECTION '26",
  name: 'Dimas Andrean',
  username: '@Aint In LA',
  roles: ['IT Junior', 'Data Engineer', 'UI/UX Enthusiast'],
  location: 'Tasikmalaya, Indonesia',
  timezone: 'Asia/Jakarta',
  description:
    'Informatics student building full-stack web apps, thoughtful UI/UX, and the data pipelines that power them',
  portraitPath: 'assets/portrait.png',
  email: 'hello@example.com',
  formEndpoint: '',
  resumeUrl: 'assets/resume-sample.txt',
  socials: [
    { label: 'GitHub', url: 'https://github.com/dimm26' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3' },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/ndimmqt_?hvrq=MXYxbjgzbWN2ZWV0Yw%3D%3D&utm_source=qr',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'Robot-Warehouse',
    title: 'Robot Warehouse Simulator',
    year: '2026',
    image: 'assets/Screenshot 2026-12-08 024831.png',
    summary:
      'A 2D simulation of warehouse robots that can carry pallets and move them to the destination.',
    details:
      'The project is a 2D warehouse robot simulation built with Java Swing and FlatLaf. It features autonomous robots that carry pallets, follow priority queues, and navigate a grid warehouse to their destinations.',
    tags: ['Java', 'Java Swing', 'FlatLaf'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/dimm26/simulasi-sistem-gudang-robot-otomatis',
  },
  {
    id: 'Raid-Shield-Simulator',
    title: 'Raid Shield Simulator',
    year: '2026',
    image: 'assets/Raid Shield Simualtor.png',
    gallery: [
      { src: 'assets/Raid Shield Simualtor.png', label: 'Main Menu & Overview' },
      { src: 'assets/raid-shield-sim.jpg', label: 'Disk Visualization & Recovery' },
      { src: 'assets/raid-shield-xor.jpg', label: 'XOR Rescue Mini-Game' },
    ],
    summary:
      "A browser-based educational game that wraps RAID concepts into gameplay. It's built with plain HTML, CSS, and JavaScript, with no framework and no build step.",
    details:
      'Simulator RAID yang dibungkus jadi game. Kamu berperan sebagai sysadmin yang harus menjaga data server tetap aman selama 30 hari. Disk bisa rusak kapan saja, dan tugasmu adalah menggantinya lalu memulihkan datanya sebelum semuanya hilang. Tipe RAID yang tersedia: RAID 0, 1, 5, dan 10.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    demoUrl: 'https://raid-shield-game.vercel.app/',
    repoUrl: 'https://github.com/iluviatwilight/RAID-Shield-Simulator',
  },
  {
    id: 'POS-System',
    title: 'POS Online & Kasir Sederhana',
    year: '2026',
    image: 'assets/figma.png',
    summary:
      'A UI/UX design project focused on developing an integrated Point of Sale (POS) and inventory management system for Rizqi Batik Tasikmalaya. The project aims to streamline online and offline sales transactions, simplify product and inventory management, and provide a centralized dashboard for monitoring business operations.',
    details:
      'Rizqi Batik is a UI/UX design project focused on creating an integrated Point of Sale (POS) and inventory management system for Rizqi Batik Tasikmalaya. The project was developed to address operational challenges related to sales transactions, order management, and inventory monitoring while providing a centralized dashboard that helps business owners and staff monitor sales activities and product availability more efficiently.',
    tags: ['Figma'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/username/mono-ui',
  },
];

export const TECH_STACK = [
  { name: 'HTML5 / Semantic', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3 / Architecture', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'TypeScript', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'React / Next.js', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'GSAP / Lenis', category: 'frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'Node.js', category: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Go', category: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg' },
  { name: 'PostgreSQL', category: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Redis', category: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'GraphQL / REST', category: 'backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg' },
  { name: 'Docker', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Git / GitHub Actions', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'Figma', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
  { name: 'Linux / Neovim', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'Vercel / Cloudflare', category: 'tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
];

export const EXPERTISE = [
  {
    id: 'web-core',
    name: 'HTML5, CSS3 & Vanilla JS',
    discipline: 'IT Junior & Web',
    category: 'it-web',
    context: 'Interactive Web & DOM Systems',
    core: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    summary:
      'Semantic markup, modular CSS architectures, and framework-free JavaScript for fast, responsive interfaces.',
    details:
      'Building clean, zero-dependency web applications with modular ES6+ JavaScript, responsive CSS Grid/Flexbox layouts, and smooth client-side state handling.',
    projectIds: ['Raid-Shield-Simulator'],
  },
  {
    id: 'figma-uiux',
    name: 'Figma & Design Systems',
    discipline: 'UI/UX & Design',
    category: 'ui-ux',
    context: 'Wireframing & Interactive Prototypes',
    core: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
    summary:
      'User flows, component libraries, and high-fidelity prototypes translating business needs into clear interfaces.',
    details:
      'Designing structured UI/UX systems in Figma with reusable auto-layout components, consistent typography scales, and end-to-end POS and web prototypes.',
    projectIds: ['POS-System', 'Raid-Shield-Simulator'],
  },
  {
    id: 'python-data',
    name: 'Python & Pandas',
    discipline: 'Data Engineering',
    category: 'data-eng',
    context: 'ETL Scripts & Data Transformation',
    core: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    summary:
      'Automated data ingestion, cleaning, and transformation scripts turning raw datasets into structured outputs.',
    details:
      'Writing Python workflows with Pandas and SQL connectors to extract, validate, normalize, and load structured datasets for analytics and operational reporting.',
    projectIds: ['Robot-Warehouse'],
  },
  {
    id: 'postgresql-sql',
    name: 'PostgreSQL & SQL',
    discipline: 'Data Engineering',
    category: 'data-eng',
    context: 'Relational Modeling & Querying',
    core: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
    summary:
      'Normalized database schemas, indexing strategies, and analytical SQL queries for reliable data integrity.',
    details:
      'Designing relational schemas, foreign-key constraints, and optimized SQL aggregations supporting transactional POS records and warehouse telemetry.',
    projectIds: ['POS-System'],
  },
  {
    id: 'java-swing',
    name: 'Java, Swing & FlatLaf',
    discipline: 'IT Junior & Web',
    category: 'it-web',
    context: 'Desktop Simulation & OOP',
    core: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
    summary:
      'Object-oriented desktop applications and 2D real-time simulations with modern FlatLaf UI styling.',
    details:
      'Implementing priority-queue scheduling, state machines, and interactive 2D grid rendering in Java Swing enhanced with FlatLaf themes.',
    projectIds: ['Robot-Warehouse'],
  },
  {
    id: 'react-nextjs',
    name: 'React & Next.js',
    discipline: 'IT Junior & Web',
    category: 'it-web',
    context: 'Component Architecture & SSR',
    core: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    summary:
      'Reusable component hierarchies, state management, and modern full-stack web workflows.',
    details:
      'Structuring modular React UIs with clean props/state boundaries, responsive layouts, and fast deployment pipelines on Vercel.',
    projectIds: ['Raid-Shield-Simulator'],
  },
  {
    id: 'docker-linux',
    name: 'Docker & Linux',
    discipline: 'Data Engineering',
    category: 'data-eng',
    context: 'Containers & Local Environments',
    core: false,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
    summary:
      'Reproducible development containers, CLI tooling, and isolated database/pipeline services.',
    details:
      'Containerizing local PostgreSQL instances, Python ETL runners, and web services so environments behave consistently across machines.',
    projectIds: ['Robot-Warehouse'],
  },
  {
    id: 'airflow-pipelines',
    name: 'Data Pipelines & ETL',
    discipline: 'Data Engineering',
    category: 'data-eng',
    context: 'Orchestration & Schema Validation',
    core: false,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg',
    summary:
      'Scheduled batch workflows, data quality checks, and clean staging-to-warehouse transformations.',
    details:
      'Building modular DAG-style data pipelines with idempotent loads, retry handling, and clear lineage from source tables to reporting views.',
    projectIds: [],
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    discipline: 'IT Junior & Web',
    category: 'it-web',
    context: 'Version Control & Collaboration',
    core: false,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    summary:
      'Clean branching workflows, pull-request reviews, and repository management across team and solo builds.',
    details:
      'Managing feature branches, resolving merge conflicts, and documenting project architectures clearly across GitHub repositories.',
    projectIds: ['Robot-Warehouse', 'Raid-Shield-Simulator', 'POS-System'],
  },
];

export const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Full-Stack Web & ',
    titleAccent: 'IT Systems',
    tags: ['HTML5 / CSS3', 'JavaScript', 'Java Swing', 'Git'],
    desc: 'Building responsive web applications, interactive browser simulations, and structured desktop tools with clean architecture, predictable state management, and reliable deployment.',
    deliverables: [
      'Modular Vanilla JS & React UIs',
      'Interactive 2D Simulations & Games',
      'Java Swing & FlatLaf Desktop Apps',
      'Version Control & Vercel Deployment',
    ],
    proofId: 'Raid-Shield-Simulator',
  },
  {
    num: '02',
    title: 'Interactive UI/UX & ',
    titleAccent: 'Design',
    tags: ['Figma', 'Design Systems', 'Prototyping', 'A11y'],
    desc: 'Translating complex operational workflows into intuitive interfaces, component libraries, and interactive prototypes that balance visual clarity with usability.',
    deliverables: [
      'End-to-End Wireframes & Flows',
      'Reusable Auto-Layout Components',
      'POS & Inventory Dashboards',
      'Micro-Interactions & Motion',
    ],
    proofId: 'POS-System',
  },
  {
    num: '03',
    title: 'Data Engineering & ',
    titleAccent: 'Pipelines',
    tags: ['Python', 'Pandas', 'PostgreSQL', 'ETL'],
    desc: 'Designing structured relational schemas, automated ingestion scripts, and clean transformation workflows that turn raw operational records into reliable datasets.',
    deliverables: [
      'Python & Pandas ETL Scripts',
      'PostgreSQL Relational Modeling',
      'Schema Validation & Data Cleaning',
      'Containerized Local Pipelines',
    ],
    proofId: 'Robot-Warehouse',
  },
  {
    num: '04',
    title: 'Automation & ',
    titleAccent: 'Simulation',
    tags: ['Algorithms', 'Priority Queue', 'Docker', 'Linux'],
    desc: 'Modeling real-world logistics, scheduling queues, and fault-tolerance concepts into visual simulations and reproducible engineering environments.',
    deliverables: [
      'Task Scheduling & Path Simulation',
      'RAID & Fault-Recovery Logic',
      'Dockerized Dev Environments',
      'Clean Technical Documentation',
    ],
    proofId: 'Robot-Warehouse',
  },
];

export const JOURNEY_STACK = [
  {
    num: '01',
    category: 'Academic Foundation',
    org: 'Informatics Student · Tasikmalaya, Indonesia',
    year: '2024 — 2026',
    title: 'Informatics & Systems Engineering Student',
    bullets: [
      'Building strong fundamentals in data structures, algorithms, object-oriented programming, and relational database design.',
      'Translating academic concepts into practical software simulations, interactive web tools, and structured system architectures.',
    ],
  },
  {
    num: '02',
    category: 'Web & Simulation Engineering',
    org: 'Raid Shield Simulator & Robot Warehouse',
    year: '2026',
    title: 'IT Junior & Interactive Systems Builder',
    bullets: [
      'Engineered Raid Shield Simulator in plain HTML, CSS, and JavaScript to teach RAID 0, 1, 5, and 10 fault-recovery concepts through gameplay.',
      'Developed a 2D Robot Warehouse Simulator in Java Swing & FlatLaf featuring priority-queue task scheduling and real-time grid navigation.',
    ],
  },
  {
    num: '03',
    category: 'UI/UX & Product Design',
    org: 'Rizqi Batik Tasikmalaya · POS System',
    year: '2026',
    title: 'UI/UX Designer & Prototype Architect',
    bullets: [
      'Designed an integrated Point of Sale (POS) and inventory management interface in Figma tailored for online and in-store retail operations.',
      'Crafted reusable auto-layout components, centralized analytics dashboards, and streamlined cashier workflows for daily usability.',
    ],
  },
  {
    num: '04',
    category: 'Data Engineering & Pipelines',
    org: 'Python, Pandas, PostgreSQL & Docker',
    year: '2025 — 2026',
    title: 'Data Pipeline & Backend Learner',
    bullets: [
      'Developing automated Python & Pandas ETL scripts to clean, validate, and transform raw operational records into structured datasets.',
      'Modeling normalized PostgreSQL schemas and containerized local environments with Docker for reproducible data workflows.',
    ],
  },
];

export const EVENTS_MILESTONES = [
  {
    id: 'event-01',
    side: 'left',
    tilt: -2.5,
    category: 'TECH COMMUNITY · 2026',
    date: '2026',
    title: 'Event & Milestone 01',
    summary: 'Placeholder frame ready for your event, seminar, or community workshop photo.',
    caption:
      'Replace this caption with your story or LinkedIn post notes once you attach your event photo.',
    image: 'assets/gallery-1.svg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-02',
    side: 'right',
    tilt: 2.2,
    category: 'WORKSHOP & BUILD · 2026',
    date: '2026',
    title: 'Event & Milestone 02',
    summary: 'Placeholder frame ready for your hackathon, bootcamp, or campus tech session.',
    caption:
      'Share key takeaways, collaborators, and what you built or learned during this milestone.',
    image: 'assets/gallery-2.svg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-03',
    side: 'left',
    tilt: 1.8,
    category: 'CAMPUS & LAB · 2025',
    date: '2025',
    title: 'Event & Milestone 03',
    summary: 'Placeholder frame ready for your Informatics project presentation or lab moment.',
    caption:
      'Highlight your team collaboration, system demo, or technical presentation details here.',
    image: 'assets/gallery-3.svg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-04',
    side: 'right',
    tilt: -2.0,
    category: 'DATA & ENGINEERING · 2025',
    date: '2025',
    title: 'Event & Milestone 04',
    summary: 'Placeholder frame ready for your data engineering or UI/UX showcase moment.',
    caption:
      'Document the problem, tools used, and impact of this event or milestone.',
    image: 'assets/gallery-4.svg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-05',
    side: 'left',
    tilt: -1.8,
    category: 'COLLABORATION · 2025',
    date: '2025',
    title: 'Event & Milestone 05',
    summary: 'Placeholder frame ready for your team meetup or developer community gathering.',
    caption:
      'Add notes about the people you met and memorable moments from this gathering.',
    image: 'assets/gallery-1.svg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-06',
    side: 'right',
    tilt: 2.4,
    category: 'ACHIEVEMENT · 2024',
    date: '2024',
    title: 'Event & Milestone 06',
    summary: 'Placeholder frame ready for your certification, award, or early tech milestone.',
    caption:
      'Capture the story behind this achievement and how it shaped your engineering journey.',
    image: 'assets/gallery-2.svg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
];

export const CREDENTIALS = [
  {
    date: '2025 — PRESENT',
    title: 'Full-Stack Software Engineer',
    org: 'Independent Studio · Remote',
    desc: 'Designing and shipping custom web platforms, design systems, and cloud-backed SaaS products.',
  },
  {
    date: '2024',
    title: 'Cloud & Distributed Systems Certification',
    org: 'Google Cloud / Linux Foundation',
    desc: 'Focused on container orchestration, observability, and zero-downtime deployment pipelines.',
  },
  {
    date: '2022 — 2026',
    title: 'B.S. in Information Technology',
    org: 'University of Technology',
    desc: 'Specialization in Software Engineering, Human-Computer Interaction, and Distributed Systems.',
  },
];
