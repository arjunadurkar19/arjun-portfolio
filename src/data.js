// ============================================================
// ARJUN ADURKAR — PROFESSIONAL DEVELOPER PORTFOLIO
// CENTRAL DATA CONFIGURATION — 2026
// ============================================================

const base = import.meta.env.BASE_URL;

// ============================================================
// 01. IMAGES & MEDIA
// ============================================================

export const IMAGES = {
  portrait: `${base}images/portrait.png`,
  heroBg: `${base}images/hero-bg.jpg`,
  about: `${base}images/about.jpg`,
  poster: `${base}images/showreel-poster.jpg`,
  video: `${base}videos/showreel.mp4`,
  resume: `${base}resume.pdf`,
};

// ============================================================
// 02. PROFESSIONAL PROFILE
// ============================================================

export const PROFILE = {
  name: 'Arjun Adurkar',

  role: 'Frontend Developer',

  secondaryRole: 'React.js Developer | Aspiring Full-Stack Engineer',

  location: 'Kolhapur, Maharashtra, India',

  education: 'B.Tech Computer Science & Engineering',

  university: 'Sanjay Ghodawat University',

  experience: '11 Months Internship Experience',

  projectCount: '05',

  status: 'Open to Work',

  tagline:
    'Building responsive web applications with React.js, modern JavaScript, REST APIs and full-stack technologies.',
};

// ============================================================
// 03. CONTACT & PROFESSIONAL LINKS
// ============================================================

export const CONTACT = {
  email: 'arjunadurkar@gmail.com',

  phone: '+91 7745052030',

  linkedin: 'https://www.linkedin.com/in/arjunadurkar/',

  github: 'https://github.com/arjunadurkar19',

  portfolio: 'https://arjun-portfolio-6p0k.onrender.com',

  instagram: '',
};

// ============================================================
// 04. NAVIGATION
// ============================================================

export const NAV = [
  {
    id: 'about',
    label: 'About',
  },

  {
    id: 'skills',
    label: 'Skills',
  },

  {
    id: 'work',
    label: 'Projects',
  },

  {
    id: 'showreel',
    label: 'Showreel',
  },

  {
    id: 'experience',
    label: 'Experience',
  },

  {
    id: 'contact',
    label: 'Contact',
  },
];

// ============================================================
// 05. PLACEHOLDER VALIDATION
// ============================================================

export const isPlaceholder = (url) =>
  !url || /YOUR|example\.com|PLACEHOLDER/i.test(url);

// ============================================================
// 06. TECHNICAL SKILLS
// ============================================================

export const SKILLS = [
  {
    name: 'React.js',
    group: 'Frontend Development',
    note: 'Hooks, Components & State Management',
    cls: 'c3 r2',
  },

  {
    name: 'JavaScript',
    group: 'Programming Language',
    note: 'ES6+, DOM & Asynchronous Programming',
    cls: 'c2',
  },

  {
    name: 'HTML5',
    group: 'Web Development',
    note: 'Semantic HTML',
    cls: 'c1',
  },

  {
    name: 'CSS3',
    group: 'Frontend Styling',
    note: 'Responsive Design & Animations',
    cls: 'c2',
  },

  {
    name: 'Bootstrap',
    group: 'CSS Framework',
    note: 'Responsive UI Components',
    cls: 'c1',
  },

  {
    name: 'Tailwind CSS',
    group: 'CSS Framework',
    note: 'Utility-First Styling',
    cls: 'c2',
  },

  {
    name: 'React Router',
    group: 'Application Routing',
    note: 'Client-Side Navigation',
    cls: 'c2',
  },

  {
    name: 'React Hooks',
    group: 'State & Lifecycle',
    note: 'useState, useEffect & useContext',
    cls: 'c2',
  },

  {
    name: 'Axios',
    group: 'HTTP Client',
    note: 'API Requests & Data Integration',
    cls: 'c1',
  },

  {
    name: 'REST API',
    group: 'API Integration',
    note: 'GET, POST, PUT & DELETE',
    cls: 'c2',
  },

  {
    name: 'PHP',
    group: 'Backend Development',
    note: 'Server-Side Logic & REST APIs',
    cls: 'c2',
  },

  {
    name: 'MySQL',
    group: 'Relational Database',
    note: 'Database Management & SQL',
    cls: 'c2',
  },

  {
    name: 'SQLite',
    group: 'Database',
    note: 'Application Data Management',
    cls: 'c1',
  },

  {
    name: 'Node.js',
    group: 'Backend Development',
    note: 'Backend Fundamentals · Currently Learning',
    learning: true,
    cls: 'c2',
  },

  {
    name: 'CRUD Operations',
    group: 'Full-Stack Development',
    note: 'Create, Read, Update & Delete',
    cls: 'c2',
  },

  {
    name: 'Git & GitHub',
    group: 'Version Control',
    note: 'Repositories & Source Code Management',
    cls: 'c2',
  },

  {
    name: 'Vite',
    group: 'Build Tool',
    note: 'Modern Frontend Development',
    cls: 'c1',
  },

  {
    name: 'LocalStorage',
    group: 'Browser Storage',
    note: 'Client-Side Data Persistence',
    cls: 'c2',
  },

  {
    name: 'Responsive Design',
    group: 'Frontend Engineering',
    note: 'Desktop, Tablet & Mobile Interfaces',
    cls: 'c2',
  },

  {
    name: 'Web Deployment',
    group: 'Hosting & Deployment',
    note: 'Render, Hostinger & Alwaysdata',
    cls: 'c3',
  },
];

// ============================================================
// 07. FEATURED DEVELOPMENT PROJECTS
// ============================================================

export const PROJECTS = [

  // ==========================================================
  // PROJECT 01 — OFFMODE
  // ==========================================================

  {
    num: '01',

    short: 'OFFMODE',

    name: 'OFFMODE — Objects of Desire',

    category: 'Full-Stack E-commerce & Retail POS',

    description:
      'A full-stack fashion e-commerce and retail POS application featuring a 150-product catalogue, shopping cart, demo payment workflows, barcode billing, inventory management and administrative controls.',

    stack: [
      'React.js',
      'JavaScript',
      'Node.js',
      'SQLite',
      'Axios',
      'REST API',
      'Vite',
    ],

    image: `${base}images/project-1.jpg`,

    github: 'https://github.com/arjunadurkar19/OFFMODE',

    live: 'https://offmode.onrender.com',

    details: [
      'Developed a full-stack fashion e-commerce application featuring a 150-product catalogue.',

      'Designed responsive shopping interfaces optimized for desktop, tablet and mobile devices.',

      'Developed reusable React components for navigation, product cards and shopping interfaces.',

      'Implemented dynamic product browsing and shopping cart functionality.',

      'Developed demo payment workflows and order management interfaces.',

      'Implemented product invoices and barcode-based billing functionality.',

      'Developed retail point-of-sale features for product billing.',

      'Created an administrative dashboard for managing products and inventory.',

      'Used Node.js for backend application development.',

      'Integrated SQLite for application data storage and management.',

      'Integrated REST APIs using Axios for frontend and backend communication.',

      'Organized the application using a modular project architecture.',

      'Managed source code using Git and GitHub version control.',

      'Deployed the application on Render using GitHub integration.',

      'Payment functionality is intended for demonstration purposes only.',
    ],
  },

  // ==========================================================
  // PROJECT 02 — BVR INSURANCE BROKING
  // ==========================================================

  {
    num: '02',

    short: 'BVR INSURANCE',

    name: 'BVR Insurance Broking',

    category: 'Corporate Website · Real-World Client Project',

    description:
      'A responsive corporate website developed for an insurance broking client, featuring interactive service sections, customer enquiries, WhatsApp integration, SEO-friendly architecture and custom-domain deployment.',

    stack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'AOS',
      'SEO',
    ],

    image: `${base}images/project-2.jpg`,

    github: 'https://github.com/arjunadurkar19/BVR',

    live: 'https://bvrinsurancebroking.com/',

    details: [
      'Developed a real-world corporate website for an insurance broking client.',

      'Designed a professional responsive interface for desktop, tablet and mobile devices.',

      'Developed interactive hero sliders and service presentation sections.',

      'Created company information and business experience sections.',

      'Implemented animated business statistics and dynamic counters.',

      'Integrated WhatsApp communication for direct customer enquiries.',

      'Developed customer enquiry and contact interfaces.',

      'Implemented customer review sections and insurance partner showcases.',

      'Integrated business location and contact information.',

      'Used Bootstrap to develop responsive and reusable interface components.',

      'Implemented scroll-based animations using AOS.',

      'Developed an SEO-friendly website structure with structured data.',

      'Managed project source code using Git and GitHub.',

      'Deployed the website on Hostinger using a custom business domain.',

      'Delivered a professional website focused on usability and business requirements.',
    ],
  },

  // ==========================================================
  // PROJECT 03 — ROCKSTAR CINEMA
  // ==========================================================

  {
    num: '03',

    short: 'RØCKSTAR.',

    name: 'RØCKSTAR — Immersive Cinema Experience',

    category: 'Interactive Movie Discovery Web Application',

    description:
      'A React-based movie discovery application powered by the TMDB API, featuring dynamic movie collections, cinematic interfaces, search, genre filtering and persistent personalized watchlists.',

    stack: [
      'React.js',
      'JavaScript',
      'CSS3',
      'Vite',
      'TMDB API',
      'REST API',
      'LocalStorage',
    ],

    image: `${base}images/project-3.jpg`,

    github: 'https://github.com/arjunadurkar19/rockstar-cinema',

    live: 'https://rockstar-cinema.onrender.com',

    details: [
      'Developed an interactive movie discovery application using React.js.',

      'Designed seven immersive vertical scroll sections with a cinematic interface.',

      'Integrated the TMDB REST API for dynamic entertainment content.',

      'Implemented dynamic movie and television show listings.',

      'Integrated movie posters, ratings, descriptions and trailer information.',

      'Developed movie search functionality for discovering entertainment content.',

      'Implemented genre-based movie filtering interfaces.',

      'Developed mood-based movie discovery functionality.',

      'Created a Cinema Time Machine experience for exploring movies across different periods.',

      'Implemented persistent movie watchlists using browser LocalStorage.',

      'Developed reusable React components for movie cards and dynamic content.',

      'Implemented interactive CSS animations and cinematic page transitions.',

      'Created responsive layouts for desktop and mobile devices.',

      'Managed source code using Git and GitHub version control.',

      'Deployed the application on Render.',
    ],
  },

  // ==========================================================
  // PROJECT 04 — APPLE STORE
  // ==========================================================

  {
    num: '04',

    short: 'APPLE STORE',

    name: 'Apple Store — Full-Stack E-commerce',

    category: 'Full-Stack E-commerce & Inventory Management',

    description:
      'An Apple-inspired e-commerce application built with React.js, PHP and MySQL, featuring dynamic product catalogues, customer accounts, shopping cart interfaces and administrative inventory management.',

    stack: [
      'React.js',
      'JavaScript',
      'PHP',
      'MySQL',
      'Axios',
      'Bootstrap',
      'REST API',
      'React Router',
      'Vite',
    ],

    image: `${base}images/project-4.jpg`,

    github: 'https://github.com/arjunadurkar19/apple-store-fullstack',

    live: 'https://arjunapplestore.alwaysdata.net/',

    details: [
      'Developed a full-stack e-commerce application inspired by modern Apple product experiences.',

      'Designed a premium responsive frontend using React.js and CSS.',

      'Developed reusable React components for product cards, navigation and shopping interfaces.',

      'Implemented dynamic product catalogues for smartphones, laptops, tablets, watches and accessories.',

      'Developed product search and category-based filtering functionality.',

      'Created individual product detail pages with dynamic product information.',

      'Implemented client-side navigation using React Router.',

      'Developed PHP REST APIs for communication between frontend and backend layers.',

      'Integrated Axios for API requests and dynamic data management.',

      'Implemented CRUD operations for application data management.',

      'Developed customer registration and login interfaces.',

      'Created shopping cart and customer account management interfaces.',

      'Developed checkout, demo payment and invoice workflows.',

      'Designed an administrative dashboard for product and category management.',

      'Developed inventory, customer and order management interfaces.',

      'Used MySQL for relational database management.',

      'Managed project source code using Git and GitHub.',

      'Deployed the React frontend, PHP backend and MySQL database on Alwaysdata using SSH and SCP.',

      'The hosted product catalogue is available for demonstration.',

      'Hosted checkout currently has a demo API restriction. Online order placement and invoice workflows remain pending verification.',

      'No real financial transactions are processed by this demonstration application.',
    ],
  },

  // ==========================================================
  // PROJECT 05 — SMART TRAVEL
  // ==========================================================

  {
    num: '05',

    short: 'SMART TRAVEL',

    name: 'SMART TRAVEL — Intelligence Meets Exploration',

    category: 'AI & ML Travel Platform · Final Year Group Project',

    description:
      'An academic travel recommendation platform exploring personalized destination discovery, machine learning, user preferences, destination comparison and interactive trip planning through a modern React-based interface.',

    stack: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Vite',
      'REST API',
      'Python',
      'Machine Learning',
      'Recommendation System',
    ],

    image: `${base}images/project-5.jpg`,

    github:
      'https://github.com/arjunadurkar19/travel-recommendation-system',

    live: '',

    details: [
      'Developed as a final-year Computer Science and Engineering group project.',

      'Focused on personalized travel recommendations and intelligent destination discovery.',

      'Designed a modern responsive frontend using React.js, JavaScript and Tailwind CSS.',

      'Developed an interactive landing page focused on travel exploration.',

      'Explored artificial intelligence and machine learning approaches for travel recommendation.',

      'Designed user preference collection interfaces for gathering travel interests and requirements.',

      'Created destination recommendation interfaces based on personalized travel preferences.',

      'Developed destination discovery interfaces for exploring travel locations.',

      'Designed detailed destination pages to present relevant travel information.',

      'Developed destination comparison interfaces for evaluating multiple travel options.',

      'Created interactive trip planning interfaces for organizing travel itineraries.',

      'Designed saved-trip management interfaces for accessing preferred travel plans.',

      'Developed user registration and login interfaces.',

      'Implemented protected route architecture for authenticated application sections.',

      'Designed a personalized user dashboard for managing travel information.',

      'Created a dedicated administrative dashboard interface.',

      'Included a weather information component to support destination exploration.',

      'Used reusable React components to maintain a modular frontend architecture.',

      'Used context-based state management for application-level functionality.',

      'Designed responsive layouts using Tailwind CSS.',

      'Organized the project into separate frontend and backend architectures.',

      'Explored Python-based backend and recommendation system integration.',

      'Collaborated within an academic development team.',

      'Maintained source code and project updates using Git and GitHub.',

      'Preserved the original project contribution history and upstream repository relationship.',

      'Successfully launched the frontend landing page in the local development environment.',

      'Complete backend integration, recommendation accuracy and end-to-end functionality remain pending verification.',

      'Currently presented as an academic project showcase through interface screenshots and GitHub source code.',

      'Public live deployment is not currently available.',
    ],
  },
];

// ============================================================
// 08. PROFESSIONAL EXPERIENCE & EDUCATION
// ============================================================

export const TIMELINE = [

  // ==========================================================
  // INTERNSHIP 01 — SOFT TECH INNOVATIONS
  // ==========================================================

  {
    type: 'Internship',

    title: 'React.js & Node.js Development Intern',

    org: 'Soft Tech Innovations',

    period: '6 Months · Completed',

    text:
      'Gained hands-on experience in React.js, Node.js, React Hooks, reusable components, state management, Bootstrap, Axios, REST API integration and CRUD operations. Developed practical web applications while strengthening frontend and backend development fundamentals.',
  },

  // ==========================================================
  // INTERNSHIP 02 — PLATO MINDS
  // ==========================================================

  {
    type: 'Internship',

    title: 'Full-Stack Web Development Intern',

    org: 'Plato Minds',

    period: '5 Months · Completed',

    text:
      'Worked on an online jersey e-commerce application using HTML5, CSS3, JavaScript, Bootstrap and PHP. Gained practical experience in responsive web development, database integration, product management and shopping workflows.',
  },

  // ==========================================================
  // REAL-WORLD CLIENT PROJECT
  // ==========================================================

  {
    type: 'Client Project',

    title: 'Corporate Website Development',

    org: 'BVR Insurance Broking',

    period: 'Real-World Client Project',

    text:
      'Developed and deployed a responsive corporate website featuring interactive service sections, customer enquiry interfaces, WhatsApp integration, SEO-friendly architecture and production deployment using Hostinger.',
  },

  // ==========================================================
  // EDUCATION
  // ==========================================================

  {
    type: 'Education',

    title: 'B.Tech Computer Science & Engineering',

    org: 'Sanjay Ghodawat University',

    period: '2022 — 2026',

    text:
      'Academic foundation in computer science, programming, database management, software engineering and modern web development. Applied theoretical knowledge through practical software development projects.',
  },

  // ==========================================================
  // FINAL YEAR ACADEMIC PROJECT
  // ==========================================================

  {
    type: 'Academic Project',

    title: 'Travel Recommendation System',

    org: 'Sanjay Ghodawat University',

    period: 'Final Year Group Project',

    text:
      'Collaborated on an intelligent travel recommendation platform exploring personalized destination discovery, recommendation algorithms, responsive interfaces and interactive trip planning.',
  },

  // ==========================================================
  // LEADERSHIP EXPERIENCE
  // ==========================================================

  {
    type: 'Leadership',

    title: 'Social Media Executive Head',

    org: 'Sanjay Ghodawat University',

    period: 'Academic Experience',

    text:
      'Developed leadership, communication, teamwork and organizational skills through college event coordination and team management responsibilities.',
  },
];

// ============================================================
// END OF PORTFOLIO DATA
// ============================================================