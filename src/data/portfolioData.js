export const PROFILE = {
  name: 'Suman Anand',
  role: 'Full Stack Developer | React.js | Android Development',
  headline: 'Building practical web & mobile applications for real-world users.',
  subheadline:
    'B.Tech Computer Science & Engineering student (2024–2028) at Government Engineering College, Gopalganj (Bihar Engineering University). Focused on React.js, JavaScript, Firebase, PHP, and Android Development.',
  location: 'Gopalganj / Sheikhpura, Bihar, India',
  email: 'sumanshk13@gmail.com',
  linkedin: 'https://www.linkedin.com/in/suman-beuwallah/',
  github: 'https://github.com/sumanand',
  playStore: 'https://play.google.com/store/apps/details?id=in.gecgtech.beuwallah_syllabusmockapp',
  availability: 'Open to React.js, Frontend & Full Stack Developer Internships',
};

export const SKILL_GROUPS = [
  {
    title: 'Frontend Development',
    description: 'Responsive, accessible user interfaces and component-driven web apps.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    title: 'Backend & Database',
    description: 'Server-side logic, authentication, and structured/real-time databases.',
    items: ['PHP', 'Firebase', 'Firebase Realtime Database', 'MySQL'],
  },
  {
    title: 'Programming & Android',
    description: 'Core programming languages and native Android application development.',
    items: ['Java', 'Python', 'Android (Java, XML)'],
  },
  {
    title: 'Tools & Workflow',
    description: 'Version control, IDEs, and daily development environment.',
    items: ['Git', 'GitHub', 'VS Code', 'Android Studio'],
  },
];

export const EXPERIENCE = [
  {
    period: '2026',
    role: 'Lead Core',
    organization: "TECHयुग'26 — Government Engineering College, Gopalganj",
    type: 'Leadership & Web Development',
    points: [
      'Served as Lead Core for the college’s annual technical fest, overseeing technical execution and event coordination.',
      'Built and maintained the official event website and digital event management workflows.',
      'Collaborated across student teams and organizers to manage schedules, registrations, and technical operations.',
    ],
  },
  {
    period: '2025 – Present',
    role: 'Android & Full Stack Product Developer',
    organization: 'BeuWallah & KitabWallah',
    type: 'Product Engineering',
    points: [
      'Developed and published BeuWallah on the Google Play Store for Bihar Engineering University students.',
      'Built KitabWallah, an online printout ordering platform, owning frontend development, order processing logic, and full stack integration.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'beuwallah',
    title: 'BeuWallah',
    category: 'Android',
    tagline: 'Android Academic Companion for BEU Students',
    description:
      'Production Android application published on the Google Play Store to help Bihar Engineering University students access Previous Year Questions (PYQs), syllabus, notes, results, and test series in one place.',
    highlights: [
      'Previous Year Questions (PYQs) & branch-wise syllabus',
      'Notes, study materials, results, and test series',
      'Published on Google Play Store',
    ],
    stack: ['Java', 'XML', 'Firebase', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.gecgtech.beuwallah_syllabusmockapp',
        primary: true,
      },
      {
        label: 'Syllabus Dataset',
        url: 'https://github.com/sumanand/BEUSmartPrep',
        primary: false,
      },
    ],
    visibility: 'Private Repo · Live on Play Store',
  },
  {
    id: 'kitabwallah',
    title: 'KitabWallah',
    category: 'Full Stack',
    tagline: 'Online Printout Ordering Platform',
    description:
      'Full stack web platform streamlining document printing and order fulfillment for students, reducing manual queues through structured online order submission and processing.',
    highlights: [
      'Frontend UI development for print order configuration',
      'Order processing logic and status workflow',
      'End-to-end full stack application development',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Firebase'],
    links: [],
    visibility: 'Private Repository',
  },
  {
    id: 'techyug26',
    title: "TECHयुग'26",
    category: 'Web',
    tagline: 'Technical Fest Platform — GEC Gopalganj',
    description:
      'Official digital platform and event operations suite for Government Engineering College, Gopalganj’s annual technical fest, supporting event discovery and digital coordination.',
    highlights: [
      'Served as Lead Core for the annual technical fest',
      'Event website design and digital event management workflows',
      'Core technical coordination with fest teams and organizers',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Firebase'],
    links: [],
    visibility: 'Private Repository',
  },
  {
    id: 'gecg-library',
    title: 'GECG Library Management System',
    category: 'Full Stack',
    tagline: 'Web-Based Library & Inventory Platform',
    description:
      'Web application built with PHP and Firebase to digitize book cataloging, borrowing records, and issue/return workflows for college library management.',
    highlights: [
      'Book catalog and availability tracking',
      'Issue/return transaction management',
      'PHP backend integrated with Firebase cloud storage',
    ],
    stack: ['PHP', 'Firebase', 'HTML5', 'CSS3', 'JavaScript'],
    links: [],
    visibility: 'Private Repository',
  },
  {
    id: 'shiksha-connect',
    title: 'Shiksha Connect',
    category: 'Web',
    tagline: 'Educational Web Project (Tech Fest Challenge)',
    description:
      'Educational web platform built for a technical fest challenge to connect learners with structured academic resources through a clean, responsive interface.',
    highlights: [
      'Built under technical fest challenge constraints',
      'Structured educational resource discovery',
      'Clean, mobile-responsive frontend',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    links: [],
    visibility: 'Private Repository',
  },
  {
    id: 'beusmartprep',
    title: 'BEUSmartPrep',
    category: 'Web',
    tagline: 'Academic Preparation & BEU Syllabus Dataset',
    description:
      'Open-source structured syllabus dataset for Bihar Engineering University (BEU) B.Tech students, organizing engineering branches, semesters, subjects, credits, and unit-wise topics.',
    highlights: [
      'Branch-wise and semester-wise BEU curriculum data',
      'Unit-level syllabus breakdown in structured JSON',
      'Supports BeuWallah and student academic tools',
    ],
    stack: ['JSON', 'JavaScript', 'Python'],
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/sumanand/BEUSmartPrep',
        primary: true,
      },
    ],
    visibility: 'Public Repository',
  },
  {
    id: 'yt-downloader',
    title: 'YouTube Video Downloader',
    category: 'Python',
    tagline: 'CLI Single & Batch Video Downloader',
    description:
      'Python command-line utilities using pytube and yt-dlp for downloading single videos or batch URL lists with selectable quality presets.',
    highlights: [
      'Batch URL downloading with 5 quality presets',
      'Audio-only and best video+audio stream options',
    ],
    stack: ['Python', 'yt-dlp', 'pytube'],
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/sumanand/youtube-video-downloader',
        primary: true,
      },
    ],
    visibility: 'Public Repository',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Published BeuWallah on Google Play Store',
    detail:
      'Shipped a production Android application serving Bihar Engineering University students with PYQs, syllabus, notes, results, and test series.',
    tag: 'Production Release',
  },
  {
    title: "Lead Core — TECHयुग'26",
    detail:
      'Served as Lead Core for Government Engineering College, Gopalganj’s technical fest, leading website development, digital event management, and technical coordination.',
    tag: 'Leadership',
  },
  {
    title: 'Shiksha Connect — Technical Fest Challenge',
    detail:
      'Designed and built an educational web platform for a technical fest challenge focused on accessible learning.',
    tag: 'Hackathon / Challenge',
  },
];
