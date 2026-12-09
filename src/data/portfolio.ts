export type SectionId =
  | 'home'
  | 'skills'
  | 'projects'
  | 'resume'
  | 'certificates'
  | 'documents'
  | 'google-badges'
  | 'education'
  | 'leadership'
  | 'innovation'
  | 'research'
  | 'shantivan'
  | 'contact';

export interface FortLocation {
  id: SectionId;
  fortName: string;
  portfolioTitle: string;
  subtitle: string;
  position: [number, number, number];
  interactRadius: number;
  missionOrder: number;
  bannerColor: string;
}

export const FORT_LOCATIONS: FortLocation[] = [
  {
    id: 'home',
    fortName: 'Rajmahal • Adityagad',
    portfolioTitle: 'Adityagad & Rajmahal — Personal Introduction',
    subtitle: 'Heart of Adityagad kingdom & royal personal introduction',
    position: [0, 0, 12],
    interactRadius: 4.5,
    missionOrder: 0,
    bannerColor: '#e87a1e',
  },
  {
    id: 'resume',
    fortName: 'Dastavej Mahal',
    portfolioTitle: 'Dastavej Mahal — Resume & Documents',
    subtitle: 'First Mission — Official Downloadable Resume',
    position: [0, 0.9, -15.5],
    interactRadius: 5.5,
    missionOrder: 1,
    bannerColor: '#d4a84f',
  },
  {
    id: 'skills',
    fortName: 'Yoddha Maidan',
    portfolioTitle: 'Yoddha Maidan — Technical Skills',
    subtitle: 'Programming, Web, Database, AI/ML & Core CS Skills',
    position: [-16, 0, 10],
    interactRadius: 4.8,
    missionOrder: 2,
    bannerColor: '#c95c24',
  },
  {
    id: 'projects',
    fortName: 'Ranniti Sabha',
    portfolioTitle: 'Ranniti Sabha — Projects & Missions',
    subtitle: 'AI Chat Assistant, Student Management System, Shetkari Raja & Portfolio',
    position: [16, 0, 10],
    interactRadius: 4.8,
    missionOrder: 3,
    bannerColor: '#d97706',
  },
  {
    id: 'certificates',
    fortName: 'Vijay Kaksha',
    portfolioTitle: 'Vijay Kaksha — Certificates & Achievements',
    subtitle: 'LinkedIn Learning, Kaggle, Credly, Hackathons & Workshops',
    position: [18, 0, -4],
    interactRadius: 4.6,
    missionOrder: 4,
    bannerColor: '#e09f3e',
  },
  {
    id: 'documents',
    fortName: 'Document Vault',
    portfolioTitle: 'Dastavej Vault — My Documents & Certificates',
    subtitle: 'Personal/Govt Docs, Academic Records & Achievement Certificates',
    position: [-9.5, 0, -6.5],
    interactRadius: 4.4,
    missionOrder: 5,
    bannerColor: '#ca8a04',
  },
  {
    id: 'google-badges',
    fortName: 'Google Cloud Hall',
    portfolioTitle: 'Google Skills & Builders Hub Badges',
    subtitle: 'Diamond League • 6,138 pts • 8 Google Builders Hub Badges',
    position: [14, 0, -17],
    interactRadius: 4.6,
    missionOrder: 6,
    bannerColor: '#4285f4',
  },
  {
    id: 'education',
    fortName: 'Vidya Mandir',
    portfolioTitle: 'Vidya Mandir — Education Journey',
    subtitle: 'Academic foundations in Computer Science & Engineering',
    position: [-18, 0, -4],
    interactRadius: 4.6,
    missionOrder: 7,
    bannerColor: '#b45309',
  },
  {
    id: 'leadership',
    fortName: 'Council Hall',
    portfolioTitle: 'Council Hall — Leadership & Activities',
    subtitle: 'Promotional campaigns, technical events & student engagement',
    position: [-9, 0, 21],
    interactRadius: 4.4,
    missionOrder: 8,
    bannerColor: '#9f1239',
  },
  {
    id: 'innovation',
    fortName: 'Innovation Lab',
    portfolioTitle: 'Gupt Innovation Lab — PATIL AI',
    subtitle: 'PATIL AI (Personal AI), AI/ML experiments & automation',
    position: [-14, 0, -17],
    interactRadius: 4.6,
    missionOrder: 9,
    bannerColor: '#0f766e',
  },
  {
    id: 'research',
    fortName: 'Research Hall',
    portfolioTitle: 'Research & Publications',
    subtitle: 'Verified scholarly proposal & actual publication status',
    position: [9.5, 0, -6.5],
    interactRadius: 4.4,
    missionOrder: 10,
    bannerColor: '#7c3aed',
  },
  {
    id: 'contact',
    fortName: 'Nazar Buruj',
    portfolioTitle: 'Nazar Buruj — Social & Developer Profiles',
    subtitle: 'Email, GitHub, LinkedIn, Kaggle, Credly & Google Developers',
    position: [9, 0, 21],
    interactRadius: 4.4,
    missionOrder: 11,
    bannerColor: '#d4a84f',
  },
  {
    id: 'shantivan',
    fortName: 'Shantivan',
    portfolioTitle: 'Shantivan — Garden & Exploration',
    subtitle: 'Outer village sanctuary, Knowledge Scrolls & Royal Notice Board',
    position: [-18, 0, 51],
    interactRadius: 5.0,
    missionOrder: 12,
    bannerColor: '#15803d',
  },
];

export const PERSONAL_INFO = {
  name: 'Aditya Tayde',
  title: 'ADITYAGAD – THE LEGACY OF SWARAJYA',
  tagline: 'Building the Future with Code, AI and Innovation.',
  headline: 'Integrated B.Tech CSE | Software Developer | AI/ML Enthusiast',
  location: 'Maharashtra, India',
  email: 'adityatayde111@gmail.com',
  phone: '+91 9403206007',
  careerObjective:
    'Computer Science Engineering student and quick learner with communication, leadership and teamwork skills, seeking internship opportunities.',
  aboutSummary:
    'Integrated B.Tech Computer Science and Engineering student based in Maharashtra, India, focused on full-stack web engineering, relational database systems, and applied Artificial Intelligence / Machine Learning. Hands-on builder behind Shetkari Raja, conversational AI assistants, and low-code AI automation workflows (PATIL AI / Personal AI), alongside active departmental leadership and Google Cloud Skills Boost Diamond League learning.',
  resumePdfUrl: '/resume/Aditya_Tayde_Resume.pdf',
};

export interface EducationItem {
  degree: string;
  highlight?: string;
  details: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Integrated B.Tech in Computer Science and Engineering',
    details: 'Pursuing Integrated B.Tech in CSE with focus on software development, DBMS, DSA, and AI/ML.',
  },
  {
    degree: 'Secondary School Certificate (Class X)',
    highlight: '84% • Distinction',
    details: 'Completed Secondary School Certificate examination with Distinction (84%).',
  },
];

export interface SkillCategory {
  category: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming',
    description: 'Core systems and algorithmic problem-solving languages',
    items: ['Python', 'C', 'C++'],
  },
  {
    category: 'Web Development',
    description: 'Modern responsive interfaces and interactive front-end engineering',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    category: 'Database and Systems',
    description: 'Relational storage, operating environments, and system administration',
    items: ['MySQL', 'DBMS', 'Linux'],
  },
  {
    category: 'Development Tools',
    description: 'Version control, collaborative workflows, and IDE tooling',
    items: ['VS Code', 'Git', 'GitHub'],
  },
  {
    category: 'AI/ML & Core CS',
    description: 'Foundational computer science and applied intelligence domains',
    items: ['Data Structures and Algorithms', 'Artificial Intelligence', 'Machine Learning'],
  },
  {
    category: 'Soft Skills',
    description: 'Cross-functional leadership, communication, and event execution',
    items: ['Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Creativity', 'Event Management'],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category?: string;
  period?: string;
  description: string;
  technologies: string[];
  features: string[];
  previewImage?: string;
  githubProfileUrl?: string;
  liveDemoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-chat-assistant',
    title: 'AI Chat Assistant',
    category: 'AI / NLP Conversational System',
    description:
      'Designed and built an intelligent conversational chat assistant capable of automated response generation, structured intent handling, and coherent multi-turn dialogue.',
    technologies: ['Python', 'AI/ML', 'NLP', 'Conversational Interface'],
    features: [
      'Intelligent conversational assistant',
      'Automated response generation',
      'Intent handling',
      'Multi-turn dialogue',
    ],
    githubProfileUrl: 'https://github.com/adityatayde111-lgtm',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Database & Academic Administration',
    description:
      'Engineered a structured relational system to manage and track student academic data, enrollment profiles, course records, and grade reporting.',
    technologies: ['Python / C++', 'MySQL', 'Relational Database Management'],
    features: [
      'Student academic data management',
      'Enrollment profiles',
      'Course records',
      'Grade reporting',
    ],
    githubProfileUrl: 'https://github.com/adityatayde111-lgtm',
  },
  {
    id: 'shetkari-raja',
    title: 'Shetkari Raja',
    category: 'Digital Agricultural Management and Mobile Platform',
    period: '2024–Present',
    description:
      'Architected a comprehensive agritech platform enabling farmers to monitor procurement queues in real-time, verify DBT/PFMS direct benefit transfers, and run AI-driven grain specimen quality analysis on mobile devices.',
    technologies: ['React', 'TypeScript', 'Capacitor', 'Supabase', 'Tailwind CSS', 'Android SDK'],
    features: [
      'Real-time procurement queue monitoring',
      'DBT/PFMS transfer verification',
      'Native camera and gallery integration',
      'AI-driven grain specimen quality analysis',
    ],
    githubProfileUrl: 'https://github.com/AdityaTayde30',
  },
  {
    id: 'portfolio-interactive-engine',
    title: 'Portfolio Website and Interactive Engine',
    category: 'Interactive Web Engineering',
    period: '2026',
    description:
      'Engineered a high-performance web portfolio featuring a custom 60FPS canvas visualizer, synthesized Web Audio API feedback, responsive mobile interface, and AI copilot integration.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canvas 60FPS Engine', 'Web Audio API'],
    features: [
      'High-performance portfolio',
      'Canvas visualizer',
      'Responsive mobile interface',
      'AI copilot integration',
    ],
    previewImage: '/certificates/portfolio_showreel_preview.jpg',
    liveDemoUrl: 'https://adityatayde111-lgtm.github.io/RESUME-/',
    githubProfileUrl: 'https://github.com/adityatayde111-lgtm',
  },
];

export interface GoogleSkillBadge {
  title: string;
  earnedDate?: string;
  category: 'Vertex AI & Prompting' | 'Transformers & Architecture' | 'Generative AI Foundations' | 'Responsible AI';
  image: string;
  verificationUrl?: string;
}

export const GOOGLE_SKILLS_PROFILE = {
  name: 'Aditya Tayde',
  league: 'Diamond League',
  points: '6,138 points',
  memberSince: 'Member since 2025',
  profileUrl: 'https://www.skills.google/public_profiles/d8672147-36ee-4625-a43f-e413edc26d3b',
  avatarImage: '/badges/profile_avatar.jpg',
  leagueImage: '/badges/diamond_league.jpg',
};

export const GOOGLE_CLOUD_BADGES: GoogleSkillBadge[] = [
  {
    title: 'Introduction to Vertex AI Studio',
    earnedDate: 'June 3, 2026',
    category: 'Vertex AI & Prompting',
    image: '/badges/vertex_ai_studio.jpg',
  },
  {
    title: 'Create Image Captioning Models',
    earnedDate: 'June 3, 2026',
    category: 'Vertex AI & Prompting',
    image: '/badges/image_captioning.jpg',
  },
  {
    title: 'Transformer Models and BERT Model',
    earnedDate: 'June 3, 2026',
    category: 'Transformers & Architecture',
    image: '/badges/transformer_bert.jpg',
  },
  {
    title: 'Encoder-Decoder Architecture',
    category: 'Transformers & Architecture',
    image: '/badges/encoder_decoder.jpg',
    verificationUrl: 'https://www.skills.google/public_profiles/d8672147-36ee-4625-a43f-e413edc26d3b/badges/24639600',
  },
  {
    title: 'Attention Mechanism',
    category: 'Transformers & Architecture',
    image: '/badges/attention_mechanism.jpg',
  },
  {
    title: 'Introduction to Image Generation',
    category: 'Generative AI Foundations',
    image: '/badges/image_generation.jpg',
  },
  {
    title: 'Prompt Design in Agent Platform',
    earnedDate: 'May 29, 2026',
    category: 'Vertex AI & Prompting',
    image: '/badges/prompt_design_agent.jpg',
  },
  {
    title: 'Responsible AI: Applying AI Principles with Google Cloud',
    earnedDate: 'May 25, 2026',
    category: 'Responsible AI',
    image: '/badges/responsible_ai_principles.jpg',
  },
  {
    title: '[DEPRECATED] Introduction to Responsible AI',
    earnedDate: 'May 24, 2026',
    category: 'Responsible AI',
    image: '/badges/intro_responsible_ai.jpg',
  },
  {
    title: 'Gen AI Agents: Transform Your Organization',
    category: 'Generative AI Foundations',
    image: '/badges/gen_ai_agents.jpg',
  },
  {
    title: 'Gen AI Apps: Transform Your Work',
    category: 'Generative AI Foundations',
    image: '/badges/gen_ai_apps.jpg',
  },
  {
    title: 'Gen AI: Navigate the Landscape',
    category: 'Generative AI Foundations',
    image: '/badges/gen_ai_landscape.jpg',
  },
  {
    title: 'Gen AI: Unlock Foundational Concepts',
    earnedDate: 'May 24, 2026',
    category: 'Generative AI Foundations',
    image: '/badges/gen_ai_concepts.jpg',
  },
  {
    title: 'Gen AI: Beyond the Chatbot',
    earnedDate: 'May 23, 2026',
    category: 'Generative AI Foundations',
    image: '/badges/gen_ai_chatbot.jpg',
  },
  {
    title: 'Introduction to Large Language Models',
    earnedDate: 'May 23, 2026',
    category: 'Generative AI Foundations',
    image: '/badges/intro_llm.jpg',
  },
  {
    title: 'Introduction to Generative AI',
    earnedDate: 'May 23, 2026',
    category: 'Generative AI Foundations',
    image: '/badges/intro_gen_ai.jpg',
  },
];

export interface GoogleBuilderBadge {
  title: string;
  earnedDate?: string;
  subtitle: string;
  image: string;
  badgeUrl: string;
}

export const GOOGLE_DEVELOPER_PROGRAM = {
  profileUrl: 'https://me.developers.google.com/u/101792320153173175016',
  records: [
    {
      title: 'Prompt Design in Vertex AI Skill Badge',
      issuer: 'Google Cloud (via Credly / LinkedIn)',
      description: 'Earned skill badge in Vertex AI prompt engineering and applied generative AI workflows.',
      image: '/certificates/google_prompt_design_vertex_ai.jpg',
      link: 'https://lnkd.in/gTUQ98dp',
    },
    {
      title: 'Android Studio User — Google Developer Program',
      issuer: 'Google for Developers',
      description: 'Recognized Android Studio User credential on Google Developer Program profile.',
      image: '/certificates/google_android_studio_user.jpg',
      link: 'https://me.developers.google.com/badges/activity/android/install-android-studio?u=101792320153173175016',
    },
  ],
  buildersHubBadges: [
    {
      title: 'Learning (7 Completed Activities)',
      earnedDate: 'Nov 13, 2026',
      subtitle:
        "Completed Learning Activities across Google's developer ecosystem (including Add Firebase Phone Number Verification to your Android app & Accelerated Machine).",
      image: '/badges/gdev_learning.jpg',
      badgeUrl: 'https://me.developers.google.com/badges/recognitions/learnings?u=101792320153173175016',
    },
    {
      title: 'Google Maps Platform Innovators',
      subtitle: 'Member of Google Maps Platform Innovators.',
      image: '/badges/gdev_maps_innovators.png',
      badgeUrl:
        'https://me.developers.google.com/badges/community/innovators/maps?u=101792320153173175016',
    },
    {
      title: 'Google Cloud & NVIDIA community member',
      subtitle: 'I am a Google Cloud & NVIDIA community member.',
      image: '/badges/gdev_nvidia.png',
      badgeUrl: 'https://me.developers.google.com/badges/nvidia-developer?u=101792320153173175016',
    },
    {
      title: 'Flutter Developer Community',
      subtitle: 'Member of the Flutter Developer Community.',
      image: '/badges/gdev_flutter.png',
      badgeUrl:
        'https://me.developers.google.com/badges/community/flutter/flutter-dev?u=101792320153173175016',
    },
    {
      title: 'Android Studio User',
      earnedDate: 'Sep 19, 2026',
      subtitle: 'I use Android Studio.',
      image: '/badges/gdev_android_studio.png',
      badgeUrl:
        'https://me.developers.google.com/badges/activity/android/install-android-studio?u=101792320153173175016',
    },
    {
      title: 'Google Developer Program premium tier',
      earnedDate: 'Aug 31, 2026',
      subtitle: 'I am subscribed to the Google Developer Program premium tier.',
      image: '/badges/gdev_premium_tier.png',
      badgeUrl:
        'https://me.developers.google.com/badges/community/innovators/cloud/innovators_plus?u=101792320153173175016',
    },
    {
      title: 'Gemini Agent Ready (GEAR)',
      earnedDate: 'Jun 3, 2026',
      subtitle:
        'Level up your agent building skills with GEAR — building and deploying enterprise-grade agents.',
      image: '/badges/gdev_gear.jpg',
      badgeUrl: 'https://me.developers.google.com/badges/community/gear?u=101792320153173175016',
    },
    {
      title: 'Google Skills',
      earnedDate: 'Jun 3, 2026',
      subtitle: 'Earn this badge when you start your journey on Google Skills.',
      image: '/badges/gdev_google_skills.png',
      badgeUrl:
        'https://me.developers.google.com/badges/skillsboost/earned-badge?u=101792320153173175016',
    },
  ] as GoogleBuilderBadge[],
};

export type CertificateCategory =
  | 'Professional Certificates'
  | 'Google Badges'
  | 'Online Learning'
  | 'Workshops'
  | 'Hackathons'
  | 'Participation Certificates'
  | 'Other Achievements';

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  date?: string;
  credentialId?: string;
  description: string;
  image?: string;
  verificationUrl?: string;
}

export const CERTIFICATE_RECORDS: CertificateRecord[] = [
  {
    id: 'nxtwave-db',
    title: 'Introduction to Databases (SQL)',
    issuer: 'NxtWave CCBP 4.0 Academy',
    category: 'Professional Certificates',
    date: '22 May 2026',
    description: 'Completion certificate covering foundational relational database concepts and Structured Query Language (SQL).',
    image: '/certificates/nxtwave_databases.jpg',
  },
  {
    id: 'linkedin-jira',
    title: 'Planning and Releasing Software with Jira',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Jul 04, 2026',
    credentialId: '4796edf79f45445ba493d9d4f18f2cc7e049c9009d20ba0f270405c7364b278e',
    description:
      'Completed 1 hour 15 minutes course. Top skills covered: Jira, Software Development Life Cycle (SDLC), Software Project Management.',
    image: '/certificates/linkedin_learning_15_4796edf7.jpg',
  },
  {
    id: 'linkedin-critical-thinking-se',
    title: 'Critical Thinking for Software Engineers: Practical Approach to Complex Software Engineering Challenges',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Oct 23, 2026',
    credentialId: '1069fa9a936893cf642ffe3b84f1a15ff0db292f280251e20e3cfd37b29ad466',
    description:
      'Completed 39 minutes course. Top skills covered: Software Engineers, Critical Thinking.',
    image: '/certificates/linkedin_learning_01_1069fa9a.jpg',
  },
  {
    id: 'linkedin-sdlc',
    title: 'Software Development Life Cycle (SDLC)',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Jul 01, 2026',
    credentialId: '5bfb772d258409583d320d545858db976bbde04eae9dd60d2535c48c8219d6a5',
    description:
      'Completed 1 hour 55 minutes course. Top skills covered: Software Development Life Cycle (SDLC).',
    image: '/certificates/linkedin_learning_03_5bfb772d.jpg',
  },
  {
    id: 'linkedin-agile-sw',
    title: 'Agile Software Development',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Oct 24, 2026',
    credentialId: '247d1addee14bf3f16135189983b31f638c10f1b6757ebe23d46594539f36a5d',
    description:
      'Completed 1 hour 53 minutes course. Top skills covered: Agile Software Development.',
    image: '/certificates/linkedin_learning_04_247d1add.jpg',
  },
  {
    id: 'linkedin-clean-coding',
    title: 'Agile Software Development: Clean Coding Practices',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Aug 31, 2026',
    credentialId: '200833e2b88b9248198179df7f2f546c88bed5c0a5532e9545364c66d1420164',
    description:
      'Completed 1 hour 4 minutes course. Top skills covered: Agile Software Development, Coding Practices.',
    image: '/certificates/linkedin_learning_07_200833e2.jpg',
  },
  {
    id: 'linkedin-effective-requirements',
    title: 'Software Design: Developing Effective Requirements',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Jul 02, 2026',
    credentialId: 'acb4b2ebb5694cde32aa06fdb8dbbe345ef6b3edb88a79ae9db41866647c3b38',
    description:
      'Completed 1 hour 45 minutes course. Top skills covered: Software Requirements.',
    image: '/certificates/linkedin_learning_09_acb4b2eb.jpg',
  },
  {
    id: 'linkedin-requirements-to-release',
    title: 'Software Design: From Requirements to Release',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Jul 04, 2026',
    credentialId: 'de4521c38aec16fca3e99909842dcb00410e527acd4818ac8bb979bafee2635b',
    description:
      'Completed 2 hours 24 minutes course. Top skills covered: Software Design, Software Development Life Cycle (SDLC).',
    image: '/certificates/linkedin_learning_13_de4521c3.jpg',
  },
  {
    id: 'linkedin-modeling-uml',
    title: 'Software Design: Modeling with UML',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Jul 04, 2026',
    credentialId: '2e86e2448a757c74406ed4e92a331c5da22237995dabf6c0f0de521700d69350',
    description:
      'Completed 1 hour 47 minutes course. Top skills covered: Software Design, Unified Modeling Language (UML).',
    image: '/certificates/linkedin_learning_14_2e86e244.jpg',
  },
  {
    id: 'linkedin-code-design-smells',
    title: 'Software Design: Code and Design Smells',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Aug 26, 2026',
    credentialId: '43c2f72b595d3ccea035ee429ba7e0040e21a54dbefb08446cd63d3f54da109b',
    description:
      'Completed 26 minutes course. Top skills covered: Software Design.',
    image: '/certificates/linkedin_learning_06_43c2f72b.jpg',
  },
  {
    id: 'linkedin-flowcharts-beginners',
    title: 'Creating Flowcharts for Beginners',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Aug 31, 2026',
    credentialId: 'bcc05b918e945ca7dcbfce12f6759ebc9c197af15c6d916d09a033118588e397',
    description:
      'Completed 28 minutes course. Top skills covered: Flow Charts.',
    image: '/certificates/linkedin_learning_10_bcc05b91.jpg',
  },
  {
    id: 'linkedin-prog-testing-qa',
    title: 'Programming Foundations: Software Testing/QA',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Oct 25, 2026',
    credentialId: '3d69b2adcfc0c54c67d933a60d46dac616e71c1889e145ff56ed8c77024036c6',
    description:
      'Completed 1 hour 55 minutes course. Top skills covered: Software Testing, Programming Foundations, Software Quality Assurance.',
    image: '/certificates/linkedin_learning_11_3d69b2ad.jpg',
  },
  {
    id: 'linkedin-testing-techniques',
    title: 'Software Testing Foundations: Test Techniques',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Sep 25, 2026',
    credentialId: 'c2f4a86bc11c481e7dc89966f754f7520d83365781395536fa5de883aedbf205',
    description:
      'Completed 1 hour 27 minutes course. Top skills covered: Software Testing.',
    image: '/certificates/linkedin_learning_05_c2f4a86b.jpg',
  },
  {
    id: 'linkedin-testing-sdlc',
    title: 'Software Testing Foundations: Testing throughout the SDLC',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Oct 25, 2026',
    credentialId: 'a9cbfcac0e15dfad1ac8595b416f6b09ed7f22b7218e98ada46bc99f26199972',
    description:
      'Completed 50 minutes course. Top skills covered: Software Development Life Cycle (SDLC), Software Testing.',
    image: '/certificates/linkedin_learning_08_a9cbfcac.jpg',
  },
  {
    id: 'linkedin-ai-software-testers',
    title: 'AI for Software Testers: Apply AI Tools and Techniques to the Software Testing Life Cycle',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Sep 26, 2026',
    credentialId: '5eb7467f721aea57ae16707287f0ab10421eed7228e014b60832bf74eb055517',
    description:
      'Completed 1 hour 17 minutes course. Top skills covered: Software Testing.',
    image: '/certificates/linkedin_learning_12_5eb7467f.jpg',
  },
  {
    id: 'linkedin-testing-preparation',
    title: 'Software Testing Foundations: Test Preparation',
    issuer: 'LinkedIn Learning',
    category: 'Online Learning',
    date: 'Oct 25, 2026',
    credentialId: '5525bd1509f35a957c0fbbf8cd857e900a3369e06ea1ce6c5d0bbf195c2d5b41',
    description:
      'Completed 1 hour 13 minutes course. Top skills covered: Software Testing.',
    image: '/certificates/linkedin_learning_02_5525bd15.jpg',
  },
  {
    id: 'google-vertex-badge',
    title: 'Prompt Design in Vertex AI Skill Badge',
    issuer: 'Google Cloud',
    category: 'Google Badges',
    description: 'Issued by Google Cloud for prompt design in Vertex AI and machine learning workflows.',
    image: '/certificates/google_prompt_design_vertex_ai.jpg',
    verificationUrl: 'https://lnkd.in/gTUQ98dp',
  },
  {
    id: 'google-android-user',
    title: 'Android Studio User — Google Developer Program',
    issuer: 'Google for Developers',
    category: 'Google Badges',
    description: 'Google Developer Program profile badge recognizing Android Studio development usage.',
    image: '/certificates/google_android_studio_user.jpg',
    verificationUrl: 'https://me.developers.google.com/u/101792320153173175016',
  },
  {
    id: 'labopstech-cloud',
    title: 'Cloud Computing E-Commerce Lab Workshop',
    issuer: 'LabOpsTech',
    category: 'Workshops',
    date: '15 October 2026',
    credentialId: 'LOT-WS-21E75FA5',
    description: 'Simulator-guided hands-on cloud computing workshop focused on practical e-commerce lab infrastructure.',
    image: '/certificates/labopstech_cloud_lab.jpg',
  },
  {
    id: 'thetechunique-cyber',
    title: 'Cyber Security Workshop',
    issuer: 'Thetechunique Academy (Powered by TTUSECURITY PVT LTD)',
    category: 'Workshops',
    date: '03 October 2026',
    description: 'Certificate of Appreciation for hands-on participation in the Cyber Security Workshop.',
    image: '/certificates/thetechunique_cybersecurity.jpg',
  },
  {
    id: 'iitb-techfest',
    title: 'Artificial Intelligence Workshop — Techfest',
    issuer: 'Techfest, IIT Bombay',
    category: 'Workshops',
    date: '22–24 December 2025',
    description: 'Certificate of Completion for participating in the Artificial Intelligence workshop conducted by Techfest, IIT Bombay.',
    image: '/certificates/iitb_techfest_ai.jpg',
  },
  {
    id: 'smart-kopargaon-hack',
    title: 'Smart Kopargaon Hackathon 2026',
    issuer: 'Sanjivani University, Kopargaon',
    category: 'Hackathons',
    date: 'September 6, 2026',
    credentialId: 'SKH26-HJMBKFSK',
    description: 'Certificate of Appreciation presented to Team Byte Me for participating in Smart Kopargaon Hackathon 2026.',
    image: '/certificates/smart_kopargaon_hackathon.jpg',
  },
  {
    id: 'adobe-hack',
    title: 'Adobe University Hackathon 2026',
    issuer: 'Adobe & Unstop',
    category: 'Hackathons',
    date: '9 August 2026',
    description: 'Certificate of Participation for Round 1 (Online Assessment: MCQ + Coding) in the Adobe University Hackathon.',
    image: '/certificates/adobe_university_hackathon.jpg',
  },
  {
    id: 'mission-upskill',
    title: 'Mission Upskill India — AI Impact Summit Pre-Summit',
    issuer: 'HCL GUVI & INDIAai',
    category: 'Participation Certificates',
    date: '24 December 2025',
    description: 'Participated in the Mission Upskill India Pre-Summit Event of the AI Impact Summit 2026.',
    image: '/certificates/hcl_guvi_ai_impact_summit.jpg',
  },
  {
    id: 'sanjivani-biodiversity',
    title: 'International Biodiversity Day Walk',
    issuer: 'School of Pharmaceutical Sciences, Sanjivani University',
    category: 'Participation Certificates',
    date: '22 May 2026',
    description: 'Certificate of Participation for actively contributing to the Biodiversity Walk on International Biodiversity Day.',
    image: '/certificates/sanjivani_biodiversity_walk.jpg',
  },
  {
    id: 'mygov-independence',
    title: 'MyGov — 80th Independence Day Participation',
    issuer: 'MyGov India',
    category: 'Participation Certificates',
    date: '15 August 2026',
    description: 'Official Independence Day commemorative poster and digital participation record via MyGov.',
    image: '/certificates/mygov_independence_ocean_mybharat.jpg',
  },
  {
    id: 'mygov-ocean',
    title: 'MyGov & INCOIS — Ocean Pledge',
    issuer: 'MyGov & Ministry of Earth Sciences (INCOIS)',
    category: 'Participation Certificates',
    date: '15 August 2026',
    description: 'Official Independence Day Ocean Pledge certificate issued by MyGov and INCOIS.',
    image: '/certificates/mygov_independence_ocean_mybharat.jpg',
  },
  {
    id: 'mybharat-records',
    title: 'MyBharat Participation Records',
    issuer: 'Ministry of Youth Affairs and Sports (MyBharat)',
    category: 'Other Achievements',
    description: 'Digital participation and recognition certificates for taking part in national quizzes and campaigns.',
    image: '/certificates/mygov_independence_ocean_mybharat.jpg',
  },
  {
    id: 'iitb-showcase',
    title: 'Techfest Campus Engineering & Industry Showcase',
    issuer: 'IIT Bombay Techfest Exhibits',
    category: 'Other Achievements',
    description: 'Engaged with Expedia Group emerging talent showcase and engineering challenge activities at IIT Bombay.',
    image: '/certificates/iitb_campus_showcase.jpg',
  },
  {
    id: 'kaggle-python-coder',
    title: 'Kaggle Badge: Python Coder',
    issuer: 'Kaggle',
    category: 'Other Achievements',
    date: 'November 13, 2026',
    description: 'Awarded to Aditya Santosh Tayde on Kaggle for verified Python programming and notebook activity.',
    image: '/certificates/kaggle_python_coder.png',
    verificationUrl: 'https://www.kaggle.com/adityasantoshtayde',
  },
  {
    id: 'kaggle-dataset-creator',
    title: 'Kaggle Badge: Dataset Creator',
    issuer: 'Kaggle',
    category: 'Other Achievements',
    date: 'November 13, 2026',
    description: 'Awarded to Aditya Santosh Tayde on Kaggle for creating and publishing datasets.',
    image: '/certificates/kaggle_dataset_creator.png',
    verificationUrl: 'https://www.kaggle.com/adityasantoshtayde',
  },
  {
    id: 'kaggle-one-year',
    title: 'Kaggle Badge: 1 Year on Kaggle',
    issuer: 'Kaggle',
    category: 'Other Achievements',
    date: 'November 13, 2026',
    description: 'Milestone badge recognizing 1 year of active membership on Kaggle.',
    image: '/certificates/kaggle_1_year.png',
    verificationUrl: 'https://www.kaggle.com/adityasantoshtayde',
  },
  {
    id: 'credly-mongodb-ai-strategy',
    title: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy',
    issuer: 'MongoDB (Verified via Credly)',
    category: 'Professional Certificates',
    description:
      'Reframes AI data infrastructure across multi-tool architectures, RAG, and AI agents using MongoDB.',
    image: '/badges/credly_mongodb_ai_strategy.png',
    verificationUrl: 'https://www.credly.com/badges/6310ea40-762a-4359-87cb-d9b2fe6e7cbb/public_url',
  },
  {
    id: 'credly-aws-serverless',
    title: 'AWS Knowledge: Serverless — Training Badge',
    issuer: 'Amazon Web Services (Verified via Credly)',
    category: 'Professional Certificates',
    description:
      'Validates technical skills and knowledge of AWS serverless concepts and services with focus on AWS Lambda and Amazon API Gateway.',
    image: '/badges/credly_aws_serverless.png',
    verificationUrl: 'https://www.credly.com/badges/1c4fb825-98fc-4aac-858a-dfda96a4c378/public_url',
  },
  {
    id: 'credly-mongodb-ai-agents',
    title: 'Building AI Agents with MongoDB',
    issuer: 'MongoDB (Verified via Credly)',
    category: 'Professional Certificates',
    description:
      'Validates knowledge in building multi-tool AI agents with decision-making capabilities and short/long-term memory backed by MongoDB.',
    image: '/badges/credly_mongodb_ai_agents.png',
    verificationUrl: 'https://www.credly.com/badges/30eda778-b917-45ba-84c5-72ea105eba00/public_url',
  },
  {
    id: 'credly-vertex-ai-prompt',
    title: 'Prompt Design in Vertex AI Skill Badge (Credly)',
    issuer: 'Google Cloud (Verified via Credly)',
    category: 'Google Badges',
    description:
      'Prompt engineering, image analysis, and multimodal generative techniques within Vertex AI using Gemini models.',
    image: '/badges/credly_badge_4.png',
    verificationUrl: 'https://www.credly.com/badges/ce3325b9-110f-4116-9728-894f5a515b4b/public_url',
  },
];

export const CREDLY_PROFILE = {
  name: 'Aditya Tayde',
  profileUrl: 'https://www.credly.com/users/aditya-tayde.f43e24a5',
  badges: [
    {
      title: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy',
      issuer: 'MongoDB',
      image: '/badges/credly_mongodb_ai_strategy.png',
      verificationUrl: 'https://www.credly.com/badges/6310ea40-762a-4359-87cb-d9b2fe6e7cbb/public_url',
    },
    {
      title: 'AWS Knowledge: Serverless — Training Badge',
      issuer: 'Amazon Web Services (AWS)',
      image: '/badges/credly_aws_serverless.png',
      verificationUrl: 'https://www.credly.com/badges/1c4fb825-98fc-4aac-858a-dfda96a4c378/public_url',
    },
    {
      title: 'Building AI Agents with MongoDB',
      issuer: 'MongoDB',
      image: '/badges/credly_mongodb_ai_agents.png',
      verificationUrl: 'https://www.credly.com/badges/30eda778-b917-45ba-84c5-72ea105eba00/public_url',
    },
    {
      title: 'Prompt Design in Vertex AI Skill Badge',
      issuer: 'Google Cloud',
      image: '/badges/credly_badge_4.png',
      verificationUrl: 'https://www.credly.com/badges/ce3325b9-110f-4116-9728-894f5a515b4b/public_url',
    },
  ],
};

export const INNOVATION_HIGHLIGHTS = [
  {
    title: 'PATIL AI (Personal AI) — n8n Telegram Chatbot Workflow',
    category: 'AI Agents & Workflow Automation',
    description:
      'Built an automated multi-branch AI workflow in n8n connecting Telegram triggers, AI intent classifiers, conversational memory, JavaScript code nodes, and structured FAQ/timetable query routing.',
    tags: ['PATIL AI', 'n8n', 'Telegram Bot', 'OpenAI Chat Model', 'Memory & Routing'],
    image: '/certificates/n8n_personal_ai_workflow.jpg',
  },
  {
    title: 'Shetkari Raja — Applied Mobile Agritech & AI Vision',
    category: 'Mobile & Edge Intelligence',
    description:
      'Combines Capacitor native camera/gallery pipelines with AI-driven grain specimen quality analysis and real-time procurement queue telemetry backed by Supabase.',
    tags: ['React', 'TypeScript', 'Capacitor', 'Supabase', 'AI Specimen Analysis'],
  },
  {
    title: 'Google Cloud Generative AI & Vertex AI Experiments',
    category: 'Prompt Engineering & Transformers',
    description:
      'Hands-on experimentation across Vertex AI Studio, prompt design in Agent Platform, image captioning models, encoder-decoder architectures, attention mechanisms, and BERT transformers.',
    tags: ['Vertex AI', 'Prompt Design', 'Transformers', 'BERT', 'Responsible AI'],
  },
];

export interface ResearchRecord {
  title: string;
  publisherSystem: string;
  status: string;
  statusNote: string;
  affiliation: string;
  authors: { name: string; roleNote?: string }[];
  evidenceImage: string;
}

export const RESEARCH_RECORDS: ResearchRecord[] = [
  {
    title: 'Collaborative Scholarly Project Proposal — IGI Global eEditorial Discovery®',
    publisherSystem: 'IGI Global Scientific Publishing (eEditorial Discovery® System)',
    status: 'Proposal / Editorial Review Stage — Not Yet Published',
    statusNote:
      'Verified from LinkedIn submission record: associated as a proposal/project in the IGI Global Scientific Publishing eEditorial Discovery® system. No final publication, DOI, or acceptance is claimed.',
    affiliation:
      "Department of Integrated Bachelor's of Technology, Sanjivani University, Kopargaon, 423601, India",
    authors: [
      { name: 'Aditya Santosh Tayde', roleNote: 'Co-Author (Integrated B.Tech)' },
      { name: 'Pratik Santosh Dhotre', roleNote: 'Co-Author (Integrated B.Tech)' },
      { name: 'Vaishnavi Subhas Shelke', roleNote: 'Co-Author (Integrated B.Tech)' },
      { name: 'Sharayu Vijay Turakane', roleNote: 'Co-Author (Integrated B.Tech)' },
      { name: 'Sachin Babulal Jadhav', roleNote: 'Faculty / HOD Co-Author' },
    ],
    evidenceImage: '/certificates/igi_global_proposal.jpg',
  },
];

export const LEADERSHIP_ITEMS = [
  {
    title: 'Department Promotional Campaigns & Branding',
    description:
      'Managed department-wide promotional campaigns, designing impactful posters and digital reels that elevated visibility across campus initiatives.',
    skills: ['Branding', 'Posters', 'Reels', 'Communication'],
  },
  {
    title: 'Technical Events & Cultural Festivals',
    description:
      'Coordinated and executed technical events and cultural festivals, driving student engagement and seamless event operations.',
    skills: ['Technical Events', 'Cultural Festivals', 'Event Management', 'Student Engagement'],
  },
  {
    title: 'Cross-Functional Team Collaboration',
    description:
      'Strengthened public communication, leadership, and cross-functional teamwork while collaborating across student organizers and faculty coordinators.',
    skills: ['Leadership', 'Cross-functional Teamwork', 'Communication'],
  },
];

export interface SocialProfile {
  name: string;
  handle: string;
  url: string;
  category: string;
}

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    name: 'LinkedIn',
    handle: 'aditya-tayde-02a030383',
    url: 'https://www.linkedin.com/in/aditya-tayde-02a030383',
    category: 'Professional Network',
  },
  {
    name: 'GitHub (Primary)',
    handle: 'adityatayde111-lgtm',
    url: 'https://github.com/adityatayde111-lgtm',
    category: 'Code Repositories',
  },
  {
    name: 'GitHub (Secondary)',
    handle: 'AdityaTayde30',
    url: 'https://github.com/AdityaTayde30',
    category: 'Code Repositories',
  },
  {
    name: 'Google Cloud Skills Boost',
    handle: 'Diamond League • 6,138 pts',
    url: 'https://www.skills.google/public_profiles/d8672147-36ee-4625-a43f-e413edc26d3b',
    category: 'Cloud & AI Badges',
  },
  {
    name: 'Google Builders Hub / Developer Program',
    handle: '8 Builders Hub Badges',
    url: 'https://me.developers.google.com/u/101792320153173175016',
    category: 'Developer Profile',
  },
  {
    name: 'Kaggle',
    handle: 'adityasantoshtayde',
    url: 'https://www.kaggle.com/adityasantoshtayde',
    category: 'Data Science & ML',
  },
  {
    name: 'Credly',
    handle: '4 Verified Badges (AWS, MongoDB, Google Cloud)',
    url: 'https://www.credly.com/users/aditya-tayde.f43e24a5',
    category: 'Verified Credentials',
  },
  {
    name: 'GUVI',
    handle: 'adityatayde11163023',
    url: 'https://www.guvi.in/adityatayde11163023',
    category: 'Coding Profile',
  },
  {
    name: 'X (Twitter)',
    handle: '@AdityaTayde013',
    url: 'https://x.com/AdityaTayde013',
    category: 'Social',
  },
  {
    name: 'Instagram',
    handle: '@aditya_tayde_96',
    url: 'https://www.instagram.com/aditya_tayde_96',
    category: 'Social',
  },
];

export interface DocumentArchiveItem {
  id: string;
  title: string;
  institutionOrAuthority: string;
  marksOrResult?: string;
  issueDate?: string;
  referenceNumber?: string;
  details: string;
  image: string;
}

export const PERSONAL_GOVT_DOCUMENTS: DocumentArchiveItem[] = [
  {
    id: 'birth-certificate',
    title: 'Birth Certificate (Form-5)',
    institutionOrAuthority:
      'Government of Maharashtra, Health Department — Gram Panchayat Devli (Tq. Gangapur, Dist. Aurangabad)',
    issueDate: '12/06/2012',
    referenceNumber: 'Reg. No. 04 • Registered 30/06/2008',
    details:
      'Recorded Name: Aditya Santosh Tayde • Sex: Male • Date of Birth: 20/06/2008 • Place of Birth: Devli • Mother: Rohini Santosh Tayde • Father: Santosh Subhash Tayde.',
    image: '/documents/doc_personal_p1.jpg',
  },
  {
    id: 'caste-ncl-certificate',
    title: 'Caste Certificate (Part-A) & Non-Creamy Layer Certificate (Part-B)',
    institutionOrAuthority: 'Sub Divisional Officer, Vaijapur (Dist. Chhatrapati Sambhajinagar)',
    issueDate: '12/06/2025',
    referenceNumber: 'Outward No. 41393699948',
    details:
      'Caste: Maratha (SEBC Act 2024) • Non-Creamy Layer Certificate (Part-B) valid up to 31-Mar-2027 • Resident of Devli, Tq. Gangapur.',
    image: '/documents/doc_personal_p2.jpg',
  },
  {
    id: 'age-nationality-domicile',
    title: 'Certificate of Age, Nationality and Domicile',
    institutionOrAuthority: 'Office of the Tehsildar, Gangapur (Dist. Chhatrapati Sambhajinagar)',
    issueDate: '16/06/2025',
    referenceNumber: 'Serial No. 41403586261',
    details:
      'Certifies Aditya Santosh Tayde (DOB: 20/06/2008, Devli, Tq. Gangapur) is a Citizen of India and domiciled in the State of Maharashtra.',
    image: '/documents/doc_personal_p3.jpg',
  },
  {
    id: 'aadhaar-card',
    title: 'Aadhaar Card (Identity Document)',
    institutionOrAuthority: 'Government of India (UIDAI)',
    issueDate: '08/07/2015',
    referenceNumber: 'UID: •••• •••• 3803',
    details:
      'Official identity record in the name of Aditya Santosh Tayde • Date of Birth: 20/06/2008 • Gender: Male.',
    image: '/documents/doc_personal_p6.jpg',
  },
  {
    id: 'iitb-campus-visit',
    title: 'Personal Academic Visit Photograph — IIT Bombay Campus',
    institutionOrAuthority: 'Personal Document Archive (Uploaded PDF)',
    details:
      'Campus visit photograph at Indian Institute of Technology Bombay (IIT Bombay) included in the uploaded personal document PDF.',
    image: '/documents/doc_personal_p7.jpg',
  },
];

export const EDUCATION_ACADEMIC_CERTIFICATES: DocumentArchiveItem[] = [
  {
    id: 'san-sem1-2-gradesheet',
    title: 'Statement of Grades — First Year (Sem I & II, April 2026)',
    institutionOrAuthority: 'Sanjivani University — School of Engineering & Technology',
    marksOrResult: 'Sem I SGPA: 7.95 • Sem II SGPA: 7.09 • Cumulative CGPA: 7.52 (44/44 Credits, PASS)',
    issueDate: '21 May 2026',
    referenceNumber: 'PRN: 2125UIDM1030 • Serial No. 008305',
    details:
      'Pattern 2025 First Year cumulative grade statement covering Semester I and Semester II.',
    image: '/documents/doc_school_college_p7.jpg',
  },
  {
    id: 'san-sem1-gradesheet',
    title: 'Statement of Grades — First Year (Sem I, November 2025)',
    institutionOrAuthority: 'Sanjivani University — School of Engineering & Technology',
    marksOrResult: 'SGPA: 7.95 • CGPA: 7.95 (22/22 Credits, PASS)',
    issueDate: '27 Nov 2025',
    referenceNumber: 'PRN: 2125UIDM1030 • Serial No. 003028',
    details:
      'Pattern 2025 First Year Semester I examination grade statement.',
    image: '/documents/doc_school_college_p6.jpg',
  },
  {
    id: 'school-leaving-certificate',
    title: 'School Leaving Certificate (Class X Completion)',
    institutionOrAuthority:
      'National Vidyamandir & Junior College, Ranjangaon (Pol), Tq. Gangapur, Dist. Chhatrapati Sambhajinagar',
    marksOrResult: 'Std. 10th (June 2024, Seat No. K037247) • Progress & Conduct: Good',
    issueDate: '21/05/2025',
    referenceNumber: 'Cert No. 240 • Gen Reg No. 363',
    details:
      'Admitted 21/06/2022 (8th A) • Left 21/05/2025 after completing Std. 10th • Student ID: 2015271902053100015.',
    image: '/documents/doc_personal_p5.jpg',
  },
  {
    id: 'mscit-certificate',
    title: 'MS-CIT Certificate (Maharashtra State Certificate in Information Technology)',
    institutionOrAuthority:
      'Maharashtra State Board of Technical Education (MSBTE), Mumbai & MKCL',
    marksOrResult: '73 / 100 (73%) • Learning Process: 39/50 • Final Exam: 34/50',
    issueDate: '10 July 2023',
    referenceNumber: 'Sr. No. 23-6005155 • Exam: May 2023',
    details:
      'Official MS-CIT state IT certification awarded to Aditya Santosh Tayde.',
    image: '/documents/doc_personal_p4.jpg',
  },
];

export const KAGGLE_PROFILE = {
  name: 'Aditya Santosh Tayde',
  username: 'adityasantoshtayde',
  profileUrl: 'https://www.kaggle.com/adityasantoshtayde',
  badges: [
    {
      title: '1 Year on Kaggle',
      earnedDate: 'November 13, 2026',
      image: '/certificates/kaggle_1_year.png',
    },
    {
      title: 'Python Coder',
      earnedDate: 'November 13, 2026',
      image: '/certificates/kaggle_python_coder.png',
    },
    {
      title: 'Dataset Creator',
      earnedDate: 'November 13, 2026',
      image: '/certificates/kaggle_dataset_creator.png',
    },
  ],
};

export const ACHIEVEMENT_PARTICIPATION_DOCS: DocumentArchiveItem[] = [
  {
    id: 'satkaam-campus-to-corporate',
    title: 'Satkaam Foundation – Campus to Corporate Program, Set B',
    institutionOrAuthority: 'Satkaam Foundation (Sanjivani College of Engineering)',
    issueDate: '3 July 2026',
    referenceNumber: 'Set B Completion',
    details:
      "Certificate of Completion awarded to TAYDE ADITYA SANTOSH for successfully completing Set B of Satkaam's Campus to Corporate Program.",
    image: '/documents/doc_satkaam_p1.jpg',
  },
  {
    id: 'sih-2026-nomination',
    title: 'Smart India Hackathon 2026 — Team Shetkari Raja Nomination',
    institutionOrAuthority: 'Sanjivani University — School of Engineering & Technology',
    issueDate: '16/09/2026',
    referenceNumber: 'Ref. SU/SIH26/SET/05 • AICTE/UGC Reg. U-1355',
    details:
      'Official university team nomination letter for Smart India Hackathon 2026 listing Aditya Tayde (Integrated B.Tech CSE SY, 2026-27) in Team Shetkari Raja.',
    image: '/documents/doc_school_college_p4.jpg',
  },
  {
    id: 'sibsa-appreciation',
    title: 'SIBSA — Certificate of Appreciation',
    institutionOrAuthority: 'Sanjivani University (School of Engineering & Technology) — SIBSA',
    details:
      'Certificate of Appreciation presented to Aditya Santosh Tayde by SIBSA, SOET, Sanjivani University (signed by Faculty Coordinator and HOD).',
    image: '/documents/doc_school_college_p5.jpg',
  },
  {
    id: 'motion-mtse-certificate',
    title: 'Motion Talent Search Exam (MTSE 2025-26) — Certificate of Participation',
    institutionOrAuthority: 'Motion Education (Bajaj Nagar, Chh. Sambhajinagar)',
    issueDate: '2025-26',
    details:
      'Certificate of Participation awarded for taking part in the Motion Talent Search Exam (MTSE 2025-26).',
    image: '/documents/doc_school_college_p2.jpg',
  },
  {
    id: 'motion-mtse-trophy',
    title: 'Motion Talent Search Exam (MTSE) — Recognition Trophy',
    institutionOrAuthority: 'Motion Education',
    issueDate: '2025-26',
    details:
      'Achievement memento / trophy awarded in recognition of Motion Talent Search Exam (MTSE) participation.',
    image: '/documents/doc_school_college_p3.jpg',
  },
  {
    id: 'intermediate-drawing-exam',
    title: 'Intermediate Grade Drawing Examination (2024)',
    institutionOrAuthority:
      'Government of Maharashtra — Maharashtra State Board of Art Education, Mumbai',
    marksOrResult: 'Grade C',
    issueDate: '11 Jan 2025',
    referenceNumber: 'Ref. I127038/20240751',
    details:
      'Passed the Government of Maharashtra Intermediate Grade Drawing Examination (2024) with Grade C.',
    image: '/documents/doc_school_college_p1.jpg',
  },
  {
    id: 'kaggle-python-coder-doc',
    title: 'Kaggle Achievement Badge — Python Coder',
    institutionOrAuthority: 'Kaggle (kaggle.com/adityasantoshtayde)',
    issueDate: 'November 13, 2026',
    details:
      'Official Kaggle badge certificate awarded to Aditya Santosh Tayde for Python Coder.',
    image: '/certificates/kaggle_python_coder.png',
  },
  {
    id: 'kaggle-dataset-creator-doc',
    title: 'Kaggle Achievement Badge — Dataset Creator',
    institutionOrAuthority: 'Kaggle (kaggle.com/adityasantoshtayde)',
    issueDate: 'November 13, 2026',
    details:
      'Official Kaggle badge certificate awarded to Aditya Santosh Tayde for Dataset Creator.',
    image: '/certificates/kaggle_dataset_creator.png',
  },
  {
    id: 'kaggle-1-year-doc',
    title: 'Kaggle Achievement Badge — 1 Year on Kaggle',
    institutionOrAuthority: 'Kaggle (kaggle.com/adityasantoshtayde)',
    issueDate: 'November 13, 2026',
    details:
      'Official Kaggle milestone badge certificate recognizing 1 Year on Kaggle.',
    image: '/certificates/kaggle_1_year.png',
  },
];

export interface CollectibleScroll {
  id: string;
  title: string;
  locationName: string;
  position: [number, number, number];
  category: string;
  fact: string;
  targetSection: SectionId;
}

export const COLLECTIBLE_SCROLLS: CollectibleScroll[] = [
  {
    id: 'scroll-engineering-stack',
    title: 'Scroll of Engineering Arsenal',
    locationName: 'Yoddha Maidan Approach',
    position: [-10, 0.85, 9],
    category: 'Technical Skills',
    fact: 'Full-stack foundation in Python, C, C++, React, TypeScript, Tailwind CSS, MySQL, Linux & Git workflows.',
    targetSection: 'skills',
  },
  {
    id: 'scroll-shetkari-raja',
    title: 'Scroll of Shetkari Raja',
    locationName: 'Ranniti Sabha Terrace',
    position: [10, 0.85, 9],
    category: 'Flagship Project',
    fact: 'Agricultural queue monitoring, DBT/PFMS verification & AI grain analysis built with React, TypeScript, Capacitor, Supabase & Android SDK — nominated for Smart India Hackathon 2026.',
    targetSection: 'projects',
  },
  {
    id: 'scroll-google-diamond',
    title: 'Scroll of Cloud & AI Mastery',
    locationName: 'East Rampart Battlement',
    position: [26.8, 7.05, 4],
    category: 'Cloud & Builders Hub',
    fact: 'Google Cloud Skills Boost Diamond League (6,138 pts) with 16 cloud badges + 8 Google Builders Hub badges including Gemini Agent Ready & Android Studio User.',
    targetSection: 'google-badges',
  },
  {
    id: 'scroll-credly-kaggle',
    title: 'Scroll of Verified Credentials',
    locationName: 'Maha Dwar Gatehouse',
    position: [0, 0.85, 27.5],
    category: 'Certifications',
    fact: 'Verified credentials across 15 LinkedIn Learning software engineering & QA courses, 4 Credly badges (MongoDB AI & AWS Serverless), and 3 Kaggle badges.',
    targetSection: 'certificates',
  },
  {
    id: 'scroll-shantivan-patil',
    title: 'Scroll of Shantivan & PATIL AI',
    locationName: 'Shantivan Garden Grove',
    position: [-14, 0.85, 50],
    category: 'AI Innovation Lab',
    fact: 'Built PATIL AI (Personal AI) in n8n connecting Telegram triggers, AI intent classifiers, memory, and timetable routing.',
    targetSection: 'innovation',
  },
  {
    id: 'scroll-gupt-bhuyar-secret',
    title: 'Secret Scholar Scroll — Gupt Bhuyar',
    locationName: 'Hidden Chamber (East Passage)',
    position: [37, 0.85, -18],
    category: 'Secret Room Discovery',
    fact: 'Discovered hidden Gupt Bhuyar! Verified IGI Global eEditorial Discovery chapter proposal submission (Under Review / Editorial Proposal).',
    targetSection: 'research',
  },
];

export interface RoyalNoticeItem {
  tag: string;
  title: string;
  detail: string;
  section: SectionId;
}

export const ROYAL_NOTICES: RoyalNoticeItem[] = [
  {
    tag: 'Hackathon Nomination',
    title: 'Smart India Hackathon 2026 — Team Shetkari Raja',
    detail: 'Official institutional nomination (Ref: SU/SIH26/SET/05) from Sanjivani University for Team Shetkari Raja.',
    section: 'documents',
  },
  {
    tag: 'Cloud & AI',
    title: 'Google Cloud Diamond League • 6,138 pts + 8 Builders Hub Badges',
    detail: 'Earned 16 Google Cloud Skills Boost badges alongside 8 Google Developer Builders Hub community & learning recognitions.',
    section: 'google-badges',
  },
  {
    tag: 'Verified Credentials',
    title: '15 LinkedIn Learning + 4 Credly + 3 Kaggle Badges',
    detail: 'Completed SDLC, Agile, Clean Coding, UML, QA Testing, MongoDB AI Agents, AWS Serverless, and Kaggle Python/Dataset badges.',
    section: 'certificates',
  },
  {
    tag: 'Internship Readiness',
    title: 'Seeking Software Engineering & AI/ML Internships',
    detail: 'Integrated B.Tech CSE developer open to full-stack, mobile, and applied AI/ML engineering collaborations.',
    section: 'contact',
  },
];
