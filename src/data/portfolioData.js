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
  email: 'dimaszakayev@gmail.com',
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
    id: 'Pantau-Rubrik-UPITAS',
    title: 'PantauRubrik · UPI Tasikmalaya',
    year: '2026',
    image: 'assets/aistudio/image_762cec02.png',
    gallery: [
      { src: 'assets/aistudio/image_762cec02.png', label: 'HMPGSD XIII · Portal & Jenis Rubrik' },
      { src: 'assets/pantau-rubrik-home-light.jpg', label: 'Hero & Theme Showcase (Light)' },
      { src: 'assets/pantau-rubrik-cards.jpg', label: 'Rubric Cards & Workflow' },
      { src: 'assets/pantau-rubrik-filler.jpg', label: 'Live Scoring Form & Calculator' },
    ],
    summary:
      'Full-stack student committee monitoring platform for Universitas Pendidikan Indonesia featuring dynamic rubric management, real-time automated scoring, photo/PDF evidence uploads, digital signatures, centralized report archiving, and official PDF export.',
    details:
      'Built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, Express, Drizzle ORM, PostgreSQL (Supabase / Cloud SQL), Zod, and Firebase Authentication with server-side RS256 JWT verification via node:crypto. Supports weighted and safe custom arithmetic formulas (no eval), admin/pengawas role-based access, immutable rubric snapshots, dark/light theming, jsPDF + AutoTable report generation, unit tests (node:test), and Vercel serverless deployment.',
    tags: ['TypeScript', 'React', 'PostgreSQL', 'Drizzle ORM', 'Express', 'Firebase Auth'],
    demoUrl: 'https://pantau-rubrik-upitas.vercel.app',
    repoUrl: 'https://github.com/dimm26/Pantau-Rubrik-UPITAS',
  },
  {
    id: 'GTS-UPI-Tasikmalaya',
    title: 'GTS 2027 · IMT UPI Showcase',
    year: '2026',
    image: 'assets/gts-upi-cover.jpg',
    gallery: [
      { src: 'assets/gts-upi-cover.jpg', label: 'Headquarters & Emotion Deck' },
      { src: 'assets/gts-upi-faculty.jpg', label: 'Faculty & Program Explorer' },
      { src: 'assets/gts-upi-schedule.jpg', label: 'SNBP & UTBK-SNBT 2027 Schedule' },
      { src: 'assets/gts-upi-thanks.jpg', label: '7-Column Closing Slide' },
    ],
    summary:
      'Interactive web presentation for Goes To School (GTS) 2027 by Ikatan Mahasiswa Tasikmalaya (IMT) at Universitas Pendidikan Indonesia, transforming static slides into 23 animated, voice-guided screens covering 9 faculties, 5 regional campuses, 158 study programs, admission schedules, and 13 scholarships.',
    details:
      'Built with React 19, Vite 8, TypeScript, Tailwind CSS v4, Framer Motion, and GSAP. Features an Inside Out 2–inspired card-morph deck with a vertical emotion rail, real-time faculty and scholarship filtering, fullscreen lightbox galleries, official SNBP & UTBK-SNBT 2027 timelines, a localStorage Q&A board, and an Express + Gemini TTS voice console (/api/voice) with dual-layer caching and Web Speech API fallback.',
    tags: ['TypeScript', 'React', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Express'],
    demoUrl: 'https://gts-upi-tasikmalaya.vercel.app',
    repoUrl: 'https://github.com/dimm26/GTS-UPI-Tasikmalaya',
  },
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
    title: 'Prototype Raid Shield Simulator',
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
    projectIds: ['GTS-UPI-Tasikmalaya', 'Raid-Shield-Simulator'],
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
    projectIds: ['Pantau-Rubrik-UPITAS', 'POS-System'],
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
    projectIds: ['Pantau-Rubrik-UPITAS', 'GTS-UPI-Tasikmalaya', 'Raid-Shield-Simulator'],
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
    projectIds: ['Pantau-Rubrik-UPITAS', 'GTS-UPI-Tasikmalaya', 'Robot-Warehouse', 'Raid-Shield-Simulator', 'POS-System'],
  },
];

export const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Full-Stack Web & ',
    titleAccent: 'IT Systems',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'Express'],
    desc: 'Building full-stack web applications with relational databases, role-based authentication, automated reporting, and clean architecture deployed on Vercel.',
    deliverables: [
      'React, TypeScript & Tailwind CSS UIs',
      'Express REST APIs & Drizzle ORM',
      'Firebase Auth & Role-Based Access',
      'PDF Export & Vercel Serverless',
    ],
    proofId: 'Pantau-Rubrik-UPITAS',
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
    proofId: 'Raid-Shield-Simulator',
  },
  {
    num: '05',
    title: 'Interactive Web & ',
    titleAccent: 'Storytelling',
    tags: ['Framer Motion', 'GSAP', 'Web Audio', 'TTS'],
    desc: 'Transforming static presentations into animated, multi-slide web showcases with smooth card-morph transitions, search/filter directories, and character voice narration.',
    deliverables: [
      'GSAP & Framer Motion Choreography',
      'Multi-Slide Card-Morph Navigation',
      'Express TTS & Web Speech Fallback',
      'Searchable Campus & Schedule Data',
    ],
    proofId: 'GTS-UPI-Tasikmalaya',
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
    category: 'Full-Stack Web & Database',
    org: 'PantauRubrik · UPI Tasikmalaya',
    year: '2026',
    title: 'Full-Stack Platform & Rubric Engine Builder',
    bullets: [
      'Built PantauRubrik with React 19, TypeScript, Express, Drizzle ORM, PostgreSQL (Supabase / Cloud SQL), and Firebase Auth with RS256 JWT verification.',
      'Engineered dynamic rubric scoring with a safe arithmetic parser, evidence uploads, digital signatures, immutable report snapshots, and jsPDF export.',
    ],
  },
  {
    num: '03',
    category: 'Interactive Web & Storytelling',
    org: 'GTS 2027 · IMT UPI Tasikmalaya',
    year: '2026',
    title: 'Frontend & Interactive Presentation Builder',
    bullets: [
      'Built a 23-slide interactive web showcase in React 19, TypeScript, Tailwind CSS v4, Framer Motion, and GSAP for IMT UPI’s Goes To School 2027 outreach.',
      'Integrated searchable faculty/program directories, SNBP & UTBK-SNBT 2027 schedules, a localStorage Q&A board, and an Express TTS voice console with Web Speech fallback.',
    ],
  },
  {
    num: '04',
    category: 'Web & Simulation Engineering',
    org: 'Prototype Raid Shield Simulator & Robot Warehouse',
    year: '2026',
    title: 'IT Junior & Interactive Systems Builder',
    bullets: [
      'Engineered Raid Shield Simulator in plain HTML, CSS, and JavaScript to teach RAID 0, 1, 5, and 10 fault-recovery concepts through gameplay.',
      'Developed a 2D Robot Warehouse Simulator in Java Swing & FlatLaf featuring priority-queue task scheduling and real-time grid navigation.',
    ],
  },
  {
    num: '05',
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
    num: '06',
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
    category: 'CAMPUS VISIT · BANDUNG · 2026',
    date: '2026',
    title: 'Institut Teknologi Bandung — Ganesha',
    summary:
      'A quiet morning walk through the historic ITB Ganesha campus in Bandung, taking in the iconic Sundanese-inspired roof architecture and vibrant student atmosphere.',
    caption:
      'Visiting Institut Teknologi Bandung (ITB) was a refreshing pause to soak up the academic energy, timeless architecture, and inspiration for future engineering and data projects.',
    image: 'assets/itb-campus-1.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-02',
    side: 'right',
    tilt: 2.2,
    category: 'BANDUNG · LANDMARK · 2026',
    date: '2026',
    title: 'ITB Main Gate Monument',
    summary:
      'Captured right at the iconic Institut Teknologi Bandung monument at dusk, framed by blooming bougainvillea and the calm campus boulevard.',
    caption:
      'Standing by the landmark ITB Ganesha entrance—a memorable milestone trip to Bandung that sparked fresh motivation as an Informatics student.',
    image: 'assets/itb-campus-2.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-03',
    side: 'left',
    tilt: 1.8,
    category: 'INFORMATICS · UNIVERSITAS SILIWANGI',
    date: '2025',
    title: 'Informatics Cadrization Milestone',
    summary:
      'Officially completing the Informatics student cadrization program at Universitas Siliwangi—marking the start of a deeper commitment to the department and tech community.',
    caption:
      'Wearing the blue Informatics jacket with pride after completing the cadrization journey at Universitas Siliwangi. A meaningful milestone built on resilience, teamwork, and shared growth alongside fellow Informatics students.',
    image: 'assets/unsil-informatika-kaderisasi.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-04',
    side: 'right',
    tilt: -2.0,
    category: 'ORGANIZING COMMITTEE · OMBUS · 2025',
    date: '2025',
    title: 'OMBUS Informatika — Freshman Orientation',
    summary:
      'Serving on the organizing committee for OMBUS Informatika, welcoming and guiding incoming Informatics freshmen at Universitas Siliwangi.',
    caption:
      'Behind the scenes with the OMBUS Informatika committee team—coordinating orientation sessions, mentoring new students, and fostering solidarity across cohorts.',
    image: 'assets/ombus-informatika.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-05',
    side: 'left',
    tilt: -1.8,
    category: 'ORGANIZING COMMITTEE · ICONFEST · 2025',
    date: '2025',
    title: 'ICONFEST & Dies Natalis Informatika',
    summary:
      'Part of the two-month organizing committee for ICONFEST (Informatics Conference Festival), uniting tech competitions, department anniversary celebrations, and a national seminar.',
    caption:
      'Two months of planning, coordination, and execution with the entire Informatics committee—delivering competitions, Dies Natalis festivities, and the national seminar.',
    image: 'assets/iconfest-diesnatalis.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-06',
    side: 'right',
    tilt: 2.4,
    category: 'BADMINTON CHAMPION · ICONFEST · 2026',
    date: '2026',
    title: '1st Winner — Badminton Men’s Doubles (ICONFEST 2026)',
    summary:
      'Winning 1st place in the Informatics inter-cohort Badminton Men’s Doubles tournament during ICONFEST 2026 at Universitas Siliwangi.',
    caption:
      'Competing across Informatics cohorts in ICONFEST 2026 and bringing home the 1st Winner trophy in Men’s Doubles—a proud balance of teamwork, focus, and sportsmanship outside coding.',
    image: 'assets/badminton-iconfest-2026.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-07',
    side: 'left',
    tilt: -2.1,
    category: 'FACULTY OF ENGINEERING · EFEST · 2026',
    date: '2026',
    title: 'Engineering Festival 2026 — Dual Badminton Podium',
    summary:
      'Earning two podium finishes (2nd Place Men’s Doubles & 3rd Place Mixed Doubles) against departments and cohorts across the Faculty of Engineering.',
    caption:
      'Standing on stage at Engineering Festival 2026 (INFINITY 25) with two trophies—competing against top pairs from every engineering department and cohort.',
    image: 'assets/badminton-efest-2026.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
  {
    id: 'event-08',
    side: 'right',
    tilt: 2.0,
    category: 'US · CINEMA DATE · 2026',
    date: '2026',
    title: '3,726 Meters & A Million Little Smiles',
    summary:
      'Matching shirts, a quiet movie date, and my favorite person right beside me—turning an ordinary evening into a memory worth keeping forever.',
    caption:
      'They say the climb to 3726 MDPL is steep, yet every step of life feels effortless with you next to me. Thank you for being my calm, my warmth, and my favorite adventure.',
    image: 'assets/couple-cinema-3726.jpg',
    linkUrl: '',
  },
  {
    id: 'event-09',
    side: 'left',
    tilt: -2.2,
    category: 'US · FAVORITE CHAPTER · 2026',
    date: '2026',
    title: 'You, Me & Every Quiet Moment',
    summary:
      'Behind every late-night line of code and every busy campus day, there is always you—the sweetest reason to smile and keep going.',
    caption:
      'No algorithm could ever measure how much your presence means to me. Here is to more laughter, more shared dreams, and countless chapters together.',
    image: 'assets/couple-studio.jpg',
    linkUrl: '',
  },
  {
    id: 'event-10',
    side: 'right',
    tilt: 1.9,
    category: 'COHORT 25 · INFORMATICS · UNSIL',
    date: '2025',
    title: 'Informatics Class of 2025 — Universitas Siliwangi',
    summary:
      'Gathered together in front of the Faculty of Engineering building—a timeless frame of Informatics Cohort 25 at the beginning of our university journey.',
    caption:
      'From our very first days in white-and-black shirts to surviving labs, deadlines, and campus events side by side—every face in this frame holds a memory of growth, laughter, and solidarity that will always stay with us.',
    image: 'assets/informatika-angkatan-25.jpg',
    linkUrl: 'https://www.linkedin.com/in/dimas-andrean-37345b3b3',
  },
];

export const CREDENTIALS = [
  {
    id: 'cred-01',
    num: '01',
    roleType: 'Teammate',
    tag: 'Clean & intuitive UI/UX',
    quote:
      'Working with Dimas was a smooth and collaborative experience. He quickly understood our game mechanics and translated RAID concepts into a clean, intuitive interface.',
    author: 'Raka Pratama',
    initials: 'RP',
    context: 'Informatics Student · Raid Shield Co-Creator',
    pos: { x: -42, y: -96, rotate: -11 },
  },
  {
    id: 'cred-02',
    num: '02',
    roleType: 'Client',
    tag: 'Detail-oriented delivery',
    quote:
      'Dimas designed our POS and inventory dashboard with real attention to daily store workflows. Every screen felt practical, clear, and easy for our staff to follow.',
    author: 'Hendra Wijaya',
    initials: 'HW',
    context: 'Owner · Rizqi Batik Tasikmalaya',
    pos: { x: 64, y: -112, rotate: 9 },
  },
  {
    id: 'cred-03',
    num: '03',
    roleType: 'Project Lead',
    tag: 'Structured systems thinking',
    quote:
      'From priority-queue logic to the 2D grid visualization in Java Swing, Dimas approaches engineering problems methodically and keeps the architecture clean.',
    author: 'Nadia Kusuma',
    initials: 'NK',
    context: 'Lab Assistant · Informatics Engineering',
    pos: { x: -64, y: -148, rotate: -6 },
  },
  {
    id: 'cred-04',
    num: '04',
    roleType: 'Teammate',
    tag: 'Smooth motion & craft',
    quote:
      'He has a sharp eye for layout rhythm and micro-interactions. Even without heavy frameworks, his interfaces feel responsive, deliberate, and polished.',
    author: 'Fajar Ramadhan',
    initials: 'FR',
    context: 'Frontend Collaborator · Campus Projects',
    pos: { x: 52, y: -162, rotate: 10 },
  },
  {
    id: 'cred-05',
    num: '05',
    roleType: 'Committee Lead',
    tag: 'Reliable execution',
    quote:
      'During two months of ICONFEST and OMBUS preparation, Dimas was always dependable—coordinating technical needs calmly and solving last-minute issues fast.',
    author: 'Siti Aulia',
    initials: 'SA',
    context: 'Event Coordinator · Himpunan Informatika',
    pos: { x: -24, y: -194, rotate: 5 },
  },
  {
    id: 'cred-06',
    num: '06',
    roleType: 'Collaborator',
    tag: 'Clean data pipelines',
    quote:
      'Whether modeling PostgreSQL schemas or writing Python & Pandas scripts, Dimas cares deeply about data accuracy and reproducible workflows.',
    author: 'Bagas Mahendra',
    initials: 'BM',
    context: 'Data Engineering Study Group',
    pos: { x: 20, y: -206, rotate: -7 },
  },
];
