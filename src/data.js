// ============================================================
//  ARJUN ADURKAR — PROFESSIONAL PORTFOLIO
//  CENTRAL DATA CONFIGURATION
// ============================================================

const base = import.meta.env.BASE_URL;

// ============================================================
//  01. IMAGES & MEDIA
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
//  02. PERSONAL PROFILE
// ============================================================

export const PROFILE = {
  name: 'Arjun Adurkar',

  role: 'Frontend Developer',

  secondaryRole: 'Creative Designer & Aspiring Full-Stack Developer',

  location: 'Kolhapur, Maharashtra, India',

  education: 'B.Tech Computer Science & Engineering',

  status: 'Open to Work',

  tagline:
    'Transforming creative ideas into immersive digital experiences through design, technology and code.',
};

// ============================================================
//  03. CONTACT & SOCIAL MEDIA
// ============================================================

export const CONTACT = {
  email: 'arjunadurkar@gmail.com',

  linkedin: 'https://www.linkedin.com/in/arjunadurkar/',

  github: 'https://github.com/arjunadurkar19',

  instagram: 'https://www.instagram.com/arjunadurkar04/',
};

// ============================================================
//  04. NAVIGATION
// ============================================================

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'showreel', label: 'Showreel' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

// ============================================================
//  05. PLACEHOLDER VALIDATION
// ============================================================

export const isPlaceholder = (url) =>
  !url || /YOUR|example\.com|PLACEHOLDER/i.test(url);

// ============================================================
//  06. TECHNICAL & CREATIVE SKILLS
// ============================================================

export const SKILLS = [
  {
    name: 'React.js',
    group: 'Frontend',
    note: 'Hooks, Components & State Management',
    cls: 'c3 r2',
  },

  {
    name: 'JavaScript',
    group: 'Language',
    note: 'ES6+ & DOM Manipulation',
    cls: 'c2',
  },

  {
    name: 'HTML5',
    group: 'Markup',
    cls: 'c1',
  },

  {
    name: 'CSS3',
    group: 'Styling',
    note: 'Responsive Design & Animations',
    cls: 'c2',
  },

  {
    name: 'Bootstrap',
    group: 'CSS Framework',
    cls: 'c1',
  },

  {
    name: 'React Router',
    group: 'Navigation',
    note: 'Client-Side Routing',
    cls: 'c2',
  },

  {
    name: 'Axios',
    group: 'HTTP Client',
    cls: 'c1',
  },

  {
    name: 'REST API',
    group: 'API Integration',
    note: 'CRUD Operations',
    cls: 'c2',
  },

  {
    name: 'PHP',
    group: 'Backend',
    note: 'API Development',
    cls: 'c2',
  },

  {
    name: 'MySQL',
    group: 'Database',
    note: 'Relational Database',
    cls: 'c2',
  },

  {
    name: 'SQLite',
    group: 'Database',
    cls: 'c1',
  },

  {
    name: 'Node.js',
    group: 'Backend',
    note: 'Currently Learning',
    learning: true,
    cls: 'c2',
  },

  {
    name: 'Git & GitHub',
    group: 'Version Control',
    cls: 'c2',
  },

  {
    name: 'Vite',
    group: 'Build Tool',
    cls: 'c1',
  },

  {
    name: 'Web Deployment',
    group: 'Hosting',
    note: 'Render, Hostinger & Alwaysdata',
    cls: 'c3',
  },

  {
    name: 'Adobe After Effects',
    group: 'Motion Graphics & VFX',
    cls: 'c2',
  },

  {
    name: 'Premiere Pro',
    group: 'Video Editing',
    cls: 'c2',
  },

  {
    name: 'Photoshop',
    group: 'Graphic Design',
    cls: 'c1',
  },

  {
    name: 'Blender',
    group: '3D Design & Animation',
    cls: 'c1',
  },
];

// ============================================================
//  07. FEATURED PROJECTS
// ============================================================

export const PROJECTS = [

  // ----------------------------------------------------------
  //  PROJECT 01 — OFFMODE
  // ----------------------------------------------------------

  {
    num: '01',

    short: 'OFFMODE',

    name: 'OFFMODE — Objects of Desire',

    category: 'Full-Stack E-commerce & Retail POS',

    description:
      'A premium fashion e-commerce platform combining modern retail experiences, a 150-product catalogue, advanced shopping cart, demo payments, barcode billing and inventory management.',

    stack: [
      'React.js',
      'Node.js',
      'SQLite',
      'Axios',
      'Vite',
      'REST API',
    ],

    image: `${base}images/project-1.jpg`,

    github: 'https://github.com/arjunadurkar19/OFFMODE',

    live: 'https://offmode.onrender.com',

    details: [
      'Developed a full-stack fashion e-commerce platform featuring a 150-product catalogue.',

      'Designed a premium responsive shopping interface with modern typography and visual styling.',

      'Implemented shopping cart functionality and multiple demo payment options.',

      'Developed product invoices, barcode billing and retail POS features.',

      'Integrated an admin dashboard for product and inventory management.',

      'Used React.js, Node.js and SQLite for frontend, backend and database operations.',

      'Deployed the application on Render with GitHub integration.',
    ],
  },

  // ----------------------------------------------------------
  //  PROJECT 02 — BVR INSURANCE
  // ----------------------------------------------------------

  {
    num: '02',

    short: 'BVR INSURANCE',

    name: 'BVR Insurance Broking',

    category: 'Corporate Website · Client Project',

    description:
      'A professional corporate website developed for an insurance broking business to strengthen its digital presence, customer engagement and brand credibility.',

    stack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'AOS',
    ],

    image: `${base}images/project-2.jpg`,

    github: 'https://github.com/arjunadurkar19/BVR',

    live: 'https://bvrinsurancebroking.com/',

    details: [
      'Developed a real-world corporate website for an insurance broking client.',

      'Designed a fully responsive interface optimized for desktop, tablet and mobile devices.',

      'Implemented animated hero sliders, service sections and business statistics.',

      'Integrated WhatsApp communication and customer enquiry forms.',

      'Added customer reviews, partner showcases and interactive contact sections.',

      'Implemented SEO-friendly structure and structured data.',

      'Deployed the website on Hostinger with a custom business domain.',
    ],
  },

  // ----------------------------------------------------------
  //  PROJECT 03 — ROCKSTAR CINEMA
  // ----------------------------------------------------------

  {
    num: '03',

    short: 'RØCKSTAR.',

    name: 'RØCKSTAR — Immersive Cinema Experience',

    category: 'Interactive 3D Movie Discovery Platform',

    description:
      'An immersive cinematic movie discovery platform combining bold typography, interactive 3D animations, dynamic movie collections and TMDB API integration.',

    stack: [
      'React.js',
      'JavaScript',
      'Vite',
      'TMDB API',
      'CSS3',
      'REST API',
      'LocalStorage',
    ],

    image: `${base}images/project-3.jpg`,

    github: 'https://github.com/arjunadurkar19/rockstar-cinema',

    live: 'https://rockstar-cinema.onrender.com',

    details: [
      'Designed a premium cinematic interface featuring seven immersive vertical scroll sections.',

      'Integrated TMDB REST API for dynamic movies, TV shows, posters, ratings and trailers.',

      'Implemented interactive 3D CSS animations and cinematic transitions.',

      'Developed movie search, genre filtering and mood-based movie discovery.',

      'Created a Cinema Time Machine experience for exploring movies.',

      'Implemented persistent movie watchlists using LocalStorage.',

      'Developed a responsive React interface and deployed the application on Render.',
    ],
  },

  // ----------------------------------------------------------
  //  PROJECT 04 — APPLE STORE
  // ----------------------------------------------------------

  {
    num: '04',

    short: 'APPLE STORE',

    name: 'Apple Store — Full Stack E-commerce',

    category: 'Full-Stack E-commerce Platform',

    description:
      'An Apple-inspired full-stack e-commerce platform featuring a premium responsive shopping experience, dynamic product catalogue, customer accounts, shopping cart, inventory management and an admin dashboard.',

    stack: [
      'React.js',
      'JavaScript',
      'PHP',
      'MySQL',
      'Axios',
      'Bootstrap',
      'REST API',
      'Vite',
    ],

    image: `${base}images/project-4.jpg`,

    github: 'https://github.com/arjunadurkar19/apple-store-fullstack',

    live: 'https://arjunapplestore.alwaysdata.net/',

    details: [
      'Designed a premium Apple-inspired responsive user interface with modern animations and interactive components.',

      'Developed a full-stack e-commerce architecture using React.js, PHP and MySQL.',

      'Integrated REST APIs using Axios for dynamic product listings, search, category filtering and CRUD operations.',

      'Implemented customer registration, authentication, shopping cart and checkout interfaces.',

      'Developed transactional order placement, demo payment simulation, stock validation and invoice functionality.',

      'Designed an admin dashboard for product, category, inventory, customer and order management.',

      'Deployed the React frontend, PHP backend and MySQL database on Alwaysdata using SSH and SCP.',

      'Hosted checkout currently has a demo API restriction. Online order and invoice workflows remain pending verification. No real financial transactions are processed.',
    ],
  },

  // ----------------------------------------------------------
  //  PROJECT 05 — TRAVEL RECOMMENDATION SYSTEM
  //  Temporarily hidden until project completion.
  // ----------------------------------------------------------

  /*
  {
    num: '05',

    short: 'TRAVEL RECOMMENDER',

    name: 'Travel Recommendation System',

    category: 'Final Year Academic Project',

    description:
      'An academic project exploring personalized travel destination recommendations.',

    stack: [],

    image: `${base}images/project-5.jpg`,

    github: '',

    live: '',

    details: [
      'Final year academic project focused on travel recommendations.',
    ],
  },
  */

  // ----------------------------------------------------------
  //  PROJECT 06 — CREATIVE VISUALS
  // ----------------------------------------------------------

  {
    num: '06',

    short: 'CREATIVE VISUALS',

    name: 'Creative Visuals — Beyond the Frame',

    category: 'Motion Graphics · VFX · Visual Design',

    description:
      'A creative collection exploring cinematic storytelling, motion graphics, visual effects, graphic design and 3D visual experiences.',

    stack: [
      'Adobe After Effects',
      'Premiere Pro',
      'Photoshop',
      'Blender',
    ],

    image: `${base}images/project-6.jpg`,

    github: '',

    live: '#showreel',

    details: [
      'Creative video editing and cinematic visual storytelling.',

      'Motion graphics and visual effects using Adobe After Effects.',

      'Video editing and post-production using Adobe Premiere Pro.',

      'Graphic design and visual compositions using Adobe Photoshop.',

      'Exploration of 3D modelling and animation using Blender.',

      'Combining creative design principles with modern web development.',
    ],
  },
];

// ============================================================
//  08. EDUCATION, INTERNSHIPS & EXPERIENCE
// ============================================================

export const TIMELINE = [

  // ----------------------------------------------------------
  //  EDUCATION
  // ----------------------------------------------------------

  {
    type: 'Education',

    title: 'B.Tech Computer Science & Engineering',

    org: 'Sanjay Ghodawat University',

    period: '2022 — 2026',

    text:
      'Academic foundation in computer science, programming, database management, software development, problem-solving and modern web technologies.',
  },

  // ----------------------------------------------------------
  //  FIRST INTERNSHIP
  // ----------------------------------------------------------

  {
    type: 'Internship',

    title: 'Web Development Intern',

    org: 'Web Development Internship',

    period: '',

    text:
      'Developed an online jersey store using HTML5, CSS3, JavaScript, Bootstrap and PHP. Gained practical experience in responsive web development, database integration, product management and e-commerce functionality.',
  },

  // ----------------------------------------------------------
  //  SECOND INTERNSHIP
  // ----------------------------------------------------------

  {
    type: 'Internship',

    title: 'React.js Development Intern',

    org: 'React.js Development Internship',

    period: '',

    text:
      'Worked with React.js, React Hooks, component-based architecture, Bootstrap, Axios, REST API integration and CRUD operations while developing backend knowledge using Node.js.',
  },

  // ----------------------------------------------------------
  //  CREATIVE EXPERIENCE
  // ----------------------------------------------------------

  {
    type: 'Experience',

    title: 'Graphic Designer & Video Editor',

    org: 'Independent Creative Work',

    period: '3 Years',

    text:
      'Created graphic designs, cinematic video edits, motion graphics, visual effects and creative visual content using Adobe After Effects, Premiere Pro, Photoshop and Blender.',
  },

  // ----------------------------------------------------------
  //  LEADERSHIP EXPERIENCE
  // ----------------------------------------------------------

  {
    type: 'Leadership',

    title: 'Social Media Executive Head',

    org: 'Sanjay Ghodawat University',

    period: 'Academic Experience',

    text:
      'Contributed to social media management, creative content development, team coordination, digital promotion and college event organization.',
  },
];

// ============================================================
//  END OF PORTFOLIO DATA
// ============================================================