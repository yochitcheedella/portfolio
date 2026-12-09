export interface CaseStudyTechRow {
  component: string;
  technology: string;
}

export interface CaseStudyLeadershipItem {
  org: string;
  position: string;
  program?: string;
  responsibilities: string[];
}

export interface BellatrixPlate {
  n: string;
  group: 'Overview' | 'Experience' | 'Projects' | 'Leadership';
  short: string;
  stripShort?: string;
  label: string;
  role: string;
  title: string;
  subtitle?: string;
  top: string;
  desc: string;
  bullets: string[];
  meta: [string, string][];
  tags: string;
  x: number;
  y: number;
  diagram?: 'redtag' | 'rk';
  caseStudy: {
    overview: string;
    location?: string;
    duration?: string;
    problemStatement?: string;
    proposedSolution?: string;
    highlightsTitle?: string;
    highlights?: string[];
    features?: { title: string; detail: string }[];
    techStack?: string[];
    techTable?: CaseStudyTechRow[];
    skillGroups?: { label: string; items: string }[];
    leadershipItems?: CaseStudyLeadershipItem[];
    links?: { label: string; href: string }[];
    relatedPlateIdx?: number;
  };
}

export const HERO_PLATES: BellatrixPlate[] = [
  {
    n: '01',
    group: 'Overview',
    short: 'About Me',
    label: '01 · About Me',
    role: 'Cheedella Bala Venkata Satya Yochit',
    title: 'About Me',
    subtitle: 'AI & Software Engineer · VITB (2024–2028)',
    top: '2024–2028 · CGPA 9.23 / 10 · Section 01 / 06',
    desc: 'Technology enthusiast and aspiring software engineer with experience in AI/ML, computer vision, full-stack development and business development.',
    bullets: [
      'Full name: Cheedella Bala Venkata Satya Yochit — B.Tech AI & Data Science, VIT (CGPA: 9.23/10).',
      'Hands-on engineering experience at HyperTest Inc. and Nokia (Chennai).',
      'Full-stack & AI/ML toolkit: Java, Python, JavaScript, React, FastAPI, OpenCV, MediaPipe, COCO-SSD.',
    ],
    meta: [
      ['Degree', 'B.Tech AI & DS'],
      ['Batch', '2024–2028'],
      ['CGPA', '9.23 / 10'],
    ],
    tags: 'Profile · Education · Technical Skills',
    x: 75,
    y: 230,
    caseStudy: {
      overview:
        'Cheedella Bala Venkata Satya Yochit — B.Tech in Artificial Intelligence and Data Science at Vishnu Institute of Technology (2024–2028), CGPA: 9.23/10. Technology enthusiast and aspiring software engineer with experience in AI/ML, computer vision, full-stack development and business development.',
      skillGroups: [
        { label: 'Programming', items: 'Java, Python, JavaScript, SQL' },
        { label: 'Frontend', items: 'HTML, CSS, React, Vite' },
        { label: 'Backend', items: 'FastAPI, Node.js' },
        { label: 'AI / ML', items: 'OpenCV, MediaPipe, COCO-SSD' },
        { label: 'Database', items: 'MySQL, Supabase, SQLite' },
        { label: 'Tools', items: 'Git, GitHub, VS Code, Postman' },
      ],
      links: [
        { label: 'GitHub', href: 'https://github.com/yochitcheedella' },
        {
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/in/yochit-cheedella-548530350/',
        },
      ],
    },
  },
  {
    n: '02',
    group: 'Experience',
    short: 'HyperTest',
    label: '02 · HyperTest',
    role: 'Junior Software Engineer',
    title: 'HyperTest Inc.',
    subtitle: 'Software Development & Engineering Workflows',
    top: 'Jul 2026 – Present · Engineering · Section 02 / 06',
    desc: 'Worked as a Junior Software Engineer at HyperTest Inc., gaining practical exposure to software development, engineering workflows and collaborative development.',
    bullets: [
      'Approximately 3 months of professional experience with the development team.',
      'Gained experience in practical software engineering workflows and feature delivery.',
      'Collaborated with team members on assigned development, debugging, and testing activities.',
    ],
    meta: [
      ['Role', 'Junior SWE'],
      ['Tenure', '~3 Months'],
      ['Focus', 'Workflows & QA'],
    ],
    tags: 'Engineering · Collaboration · Quality',
    x: 235,
    y: 82,
    caseStudy: {
      duration: 'Jul 2026 – Present (~3 months)',
      overview:
        'Worked as a Junior Software Engineer at HyperTest Inc., gaining practical exposure to software development, engineering workflows and collaborative development.',
      highlightsTitle: 'Experience Details',
      highlights: [
        'Approximately 3 months of professional experience.',
        'Worked directly with the development team on production deliverables.',
        'Gained hands-on experience in practical software engineering workflows.',
        'Collaborated with team members on assigned development, debugging, and testing activities.',
      ],
      techStack: ['Software Engineering', 'Application Features', 'Debugging', 'Testing', 'Git & GitHub'],
      links: [{ label: 'GitHub', href: 'https://github.com/yochitcheedella' }],
    },
  },
  {
    n: '03',
    group: 'Experience',
    short: 'Nokia Networks and Solutions',
    stripShort: 'Nokia Networks',
    label: '03 · Nokia Networks and Solutions',
    role: 'AI/ML Intern · Chennai, India',
    title: 'Nokia Networks and Solutions',
    subtitle: 'Industrial AI Workplace Safety & Surveillance',
    top: '05 Sep – 07 Oct 2026 · Chennai · Section 03 / 06',
    desc: 'Worked on an industrial AI-based monitoring solution designed to improve workplace safety through real-time CCTV surveillance and automated object detection.',
    bullets: [
      'Collaborated in a team of three AI & DS students under industry mentors.',
      'Developed the Real-Time Red Tag Area Monitoring System using Computer Vision & RFID.',
      'Tech stack: Python, OpenCV, COCO-SSD, Object Detection, RFID Integration, CCTV Video Processing.',
    ],
    meta: [
      ['Role', 'AI/ML Intern'],
      ['Location', 'Chennai, India'],
      ['Duration', 'Sep – Oct 2026'],
    ],
    tags: 'Python · OpenCV · COCO-SSD · RFID',
    x: 280,
    y: 200,
    caseStudy: {
      location: 'Chennai, India',
      duration: '05 September 2026 – 07 October 2026',
      overview:
        'Worked on an industrial AI-based monitoring solution designed to improve workplace safety through real-time CCTV surveillance and automated object detection.',
      highlightsTitle: 'Internship Highlights',
      highlights: [
        'Worked with a team of three AI & DS students.',
        'Developed a computer vision-based monitoring solution (Real-Time Red Tag Area Monitoring System).',
        'Explored real-time object detection on live CCTV video feeds.',
        'Implemented automated monitoring concepts with RFID verification.',
        'Worked under experienced Nokia industry mentors.',
      ],
      techStack: [
        'Python',
        'OpenCV',
        'COCO-SSD',
        'Computer Vision',
        'Object Detection',
        'RFID Integration',
        'CCTV Video Processing',
      ],
      links: [{ label: 'GitHub', href: 'https://github.com/yochitcheedella' }],
      relatedPlateIdx: 3,
    },
  },
  {
    n: '04',
    group: 'Projects',
    short: 'Red Tag',
    label: '04 · Red Tag Monitor',
    role: 'Real-Time Red Tag Area Monitoring System',
    title: 'Red Tag Monitor',
    subtitle: 'AI-Powered CCTV Surveillance & RFID Verification',
    top: '2026 · Case Study · Section 04 / 06',
    desc: 'An AI-powered monitoring system that uses CCTV footage to detect objects entering designated Red Tag Areas and automatically identifies suspicious stationary objects.',
    bullets: [
      'COCO-SSD real-time object detection inside polygon-based Region of Interest (ROI).',
      'RFID employee verification + 5-second stationary-object validation to prevent false alerts.',
      'Automated alerts, object-focused evidence capture, event logging, and Admin Dashboard.',
    ],
    meta: [
      ['Detector', 'COCO-SSD'],
      ['Validation', '5s Stationary'],
      ['Auth', 'RFID + ROI'],
    ],
    tags: 'Python · OpenCV · COCO-SSD · RFID',
    x: 410,
    y: 315,
    diagram: 'redtag',
    caseStudy: {
      overview:
        'Real-Time Red Tag Area Monitoring System built to automate industrial safety surveillance and eliminate manual monitoring blind spots.',
      problemStatement:
        'Industrial workplaces require continuous monitoring to identify objects placed in restricted or designated areas. Manual monitoring can be inefficient and may fail to identify potential safety violations.',
      proposedSolution:
        'An AI-powered monitoring system that uses CCTV footage to detect objects entering designated Red Tag Areas and automatically identifies suspicious stationary objects.',
      features: [
        {
          title: '1. Real-Time Object Detection',
          detail: 'Detect objects using COCO-SSD and process live CCTV video streams.',
        },
        {
          title: '2. Restricted Area Monitoring',
          detail: 'Define designated areas using polygon-based Region of Interest (ROI).',
        },
        {
          title: '3. RFID Employee Verification',
          detail: 'Integrate RFID-based employee identification for authorised access.',
        },
        {
          title: '4. Stationary Object Detection',
          detail: 'Validate objects remaining stationary for five seconds.',
        },
        {
          title: '5. Automated Alerts',
          detail: 'Generate alerts immediately when suspicious objects are detected.',
        },
        {
          title: '6. Evidence Capture',
          detail: 'Capture object-focused evidence images for audit trails.',
        },
        {
          title: '7. Event Logging',
          detail: 'Maintain structured records of all detected events.',
        },
        {
          title: '8. Admin Dashboard',
          detail: 'Provide real-time monitoring and event information.',
        },
      ],
      techTable: [
        { component: 'Programming', technology: 'Python' },
        { component: 'Computer Vision', technology: 'OpenCV' },
        { component: 'Object Detection', technology: 'COCO-SSD' },
        { component: 'Video Processing', technology: 'CCTV Streams' },
        { component: 'Area Detection', technology: 'Polygon ROI' },
        { component: 'Identification', technology: 'RFID' },
        { component: 'Validation', technology: '5-second stationary-object detection' },
      ],
      links: [{ label: 'GitHub Repository', href: 'https://github.com/yochitcheedella/RED_TAG' }],
    },
  },
  {
    n: '05',
    group: 'Projects',
    short: 'RK Furnishings',
    label: '05 · RK Furnishings',
    role: 'Digital Business Solution',
    title: 'RK Furnishings',
    subtitle: 'Customer-Facing Business & Catalogue Platform',
    top: '2025 · Web Platform · Section 05 / 06',
    desc: 'A business-oriented project focused on RK Furnishings, bringing its products and business presence into a digital environment.',
    bullets: [
      'Showcases business introduction, product catalogue, and organised product categories.',
      'Customer-facing interface with clear product presentation and responsive desktop/mobile layouts.',
      'Designed around real business requirements for effortless customer browsing.',
    ],
    meta: [
      ['Year', '2025'],
      ['Scope', 'Digital Storefront'],
      ['Layout', 'Responsive'],
    ],
    tags: 'Catalogue · Responsive UI · Business',
    x: 220,
    y: 390,
    diagram: 'rk',
    caseStudy: {
      overview:
        'A business-oriented project focused on RK Furnishings, bringing its products and business presence into a digital environment.',
      highlightsTitle: 'What Was Built & Showcased',
      highlights: [
        'Business introduction and brand overview for RK Furnishings.',
        'Structured product catalogue and organised product categories.',
        'Customer-facing interface with clear product presentation.',
        'Responsive layouts tailored to real business requirements across desktop and mobile.',
      ],
      techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Responsive Design'],
      links: [
        { label: 'GitHub Repository', href: 'https://github.com/yochitcheedella/rk_furnishings' },
        { label: 'Live Website', href: 'https://github.com/yochitcheedella/rk_furnishings' },
      ],
    },
  },
  {
    n: '06',
    group: 'Leadership',
    short: 'Leadership',
    label: '06 · Leadership',
    role: 'Campus & Marketing Leadership',
    title: 'Leadership',
    subtitle: 'E-Cell VITB · Google · DECUiSE · SSC',
    top: '2025 – Present · 4 Positions · Section 06 / 06',
    desc: 'Leading research, AI advocacy, marketing strategy, and student success initiatives across four leadership roles.',
    bullets: [
      'Entrepreneurship Cell – VITB: R&D Lead managing research initiatives and events.',
      'Google Student Ambassador (Google Gemini): promoting AI products & community engagement.',
      'DECUiSE (CMO) & Student Success Center (SSC Co-Champion).',
    ],
    meta: [
      ['E-Cell', 'R&D Lead'],
      ['DECUiSE', 'CMO'],
      ['Google', 'Ambassador'],
    ],
    tags: 'R&D · Marketing · Community · Education',
    x: 420,
    y: 112,
    caseStudy: {
      overview:
        'Four leadership positions spanning research & development, Google generative AI advocacy, marketing strategy, and student educational programs.',
      leadershipItems: [
        {
          org: 'Entrepreneurship Cell – VITB',
          position: 'R&D Lead',
          responsibilities: [
            'Leading the Research & Development team.',
            'Managing research-oriented activities.',
            'Coordinating team members.',
            'Organizing technical and entrepreneurial initiatives.',
          ],
        },
        {
          org: 'Google Student Ambassador',
          position: 'Google Gemini / Google Student Ambassador',
          responsibilities: [
            'Promoting Google products among students.',
            'Conducting product awareness activities.',
            'Creating promotional content.',
            'Engaging with the student community.',
          ],
        },
        {
          org: 'DECUiSE',
          position: 'Chief Marketing Officer (CMO)',
          responsibilities: [
            'Brand positioning.',
            'Customer acquisition.',
            'Marketing strategies.',
            'Promotional campaigns.',
            'Business growth initiatives.',
          ],
        },
        {
          org: 'Student Success Center',
          position: 'SSC Co-Champion',
          responsibilities: [
            'Supporting educational initiatives.',
            'Coordinating student activities.',
            'Contributing to educational programs.',
          ],
        },
      ],
    },
  },
];

export const CONSTELLATION_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 4],
  [1, 2],
  [1, 5],
  [2, 3],
  [2, 5],
  [3, 4],
  [3, 5],
  [4, 5],
];

export const CONSTELLATION_BG_STARS: [number, number][] = [
  [35, 45],
  [540, 60],
  [550, 320],
  [45, 405],
  [310, 435],
  [565, 415],
  [125, 42],
  [485, 225],
  [255, 210],
  [345, 355],
];

export const PROJECTS_LIST = [
  {
    plateIdx: 3,
    when: '2026',
    title: 'Red Tag Monitor',
    subtitle: 'Real-Time Red Tag Area Monitoring System',
    github: 'https://github.com/yochitcheedella/RED_TAG',
    points: [
      'Developed a real-time object monitoring system using computer vision (COCO-SSD) and RFID-based verification.',
      'Implemented polygon-based Region of Interest (ROI) monitoring and 5-second stationary-object validation.',
      'Integrated automated alerts, evidence capture, event logging, and an Admin Dashboard.',
    ],
  },
  {
    plateIdx: 4,
    when: '2025',
    title: 'RK Furnishings',
    subtitle: 'Digital Business Solution',
    github: 'https://github.com/yochitcheedella/rk_furnishings',
    points: [
      'Brought RK Furnishings products and business presence into a responsive digital storefront.',
      'Designed product catalogue, categories, and customer-facing product presentation.',
      'Implemented responsive layouts for seamless access across desktop and mobile devices.',
    ],
  },
];

export const EXPERIENCE_LIST = [
  {
    plateIdx: 1,
    when: 'Jul 2026 – Present',
    org: 'HyperTest Inc.',
    role: 'Junior Software Engineer (~3 months)',
    points: [
      'Worked with the development team on assigned application features and workflows.',
      'Gained practical exposure to software engineering workflows, debugging, and testing.',
      'Collaborated with team members to improve application functionality and software quality.',
    ],
  },
  {
    plateIdx: 2,
    when: '05 Sep – 07 Oct 2026',
    org: 'Nokia Networks and Solutions',
    role: 'AI/ML Intern · Chennai, India',
    points: [
      'Worked with a team of three AI & DS students under industry mentors on workplace safety.',
      'Developed the Real-Time Red Tag Area Monitoring System using Python, OpenCV, COCO-SSD, and CCTV streams.',
      'Integrated RFID verification and automated monitoring concepts.',
    ],
  },
  {
    plateIdx: 0,
    when: 'Sep – Oct 2026',
    org: 'HireDude',
    role: 'Campus Ambassador Intern',
    points: [
      'Promoted career opportunities and organisational initiatives among college students.',
      'Supported campus outreach, student engagement and promotional activities.',
      'Encouraged student participation in internship and career development opportunities.',
    ],
  },
];

export const EDUCATION_LIST = [
  {
    when: '2024 – 2028',
    org: 'Vishnu Institute of Technology, Bhimavaram',
    role: 'B.Tech – Artificial Intelligence and Data Science',
    points: ['CGPA: 9.23 / 10'],
  },
  {
    when: '2022 – 2024',
    org: 'Tirumala Junior College, Visakoderu',
    role: 'Intermediate – MPC (Mathematics, Physics, Chemistry)',
    points: ['Percentage: 95.7%', 'Mathematics, Physics, and Chemistry (MPC) stream.'],
  },
  {
    when: '2021 – 2022',
    org: 'Tirumala School, Visakoderu',
    role: 'Secondary School Education (SSC)',
    points: ['Percentage: 92.8%'],
  },
];

export const LEADERSHIP_LIST = [
  {
    when: '2025 – Present',
    org: 'Entrepreneurship Cell – VITB',
    role: 'R&D Lead',
    points: [
      'Leading the Research & Development team and managing research-oriented activities.',
      'Coordinating team members and organizing technical and entrepreneurial initiatives.',
    ],
  },
  {
    when: 'Nov 2026 – Present',
    org: 'Google Student Ambassador',
    role: 'Google Gemini / Google Student Ambassador',
    points: [
      'Promoting Google products among students and conducting product awareness activities.',
      'Creating promotional content and engaging with the student community.',
    ],
  },
  {
    when: 'Active',
    org: 'DECUiSE',
    role: 'Chief Marketing Officer (CMO)',
    points: [
      'Leading brand positioning, customer acquisition, and marketing strategies.',
      'Executing promotional campaigns and business growth initiatives.',
    ],
  },
  {
    when: 'Active',
    org: 'Student Success Center',
    role: 'SSC Co-Champion',
    points: [
      'Supporting educational initiatives and coordinating student activities.',
      'Contributing to educational programs across campus.',
    ],
  },
];

export const SKILLS_LIST = [
  { title: 'Programming', items: 'Java · Python · JavaScript · SQL' },
  { title: 'Frontend', items: 'HTML · CSS · React · Vite' },
  { title: 'Backend', items: 'FastAPI · Node.js' },
  { title: 'AI / ML', items: 'OpenCV · MediaPipe · COCO-SSD' },
  { title: 'Database & Tools', items: 'MySQL · Supabase · SQLite · Git · GitHub · VS Code · Postman' },
];

export const JOURNAL_POSTS = [
  {
    n: '01',
    angle: 'Process Note',
    date: 'Oct 2026',
    readTime: '3 min read',
    title: "How Red Tag Monitor detects what doesn't belong",
    summary:
      'Why COCO-SSD was paired with polygon Region of Interest (ROI) boundaries, RFID employee verification, and 5-second stationary-object validation.',
    context:
      'Industrial workplaces require continuous monitoring of restricted Red Tag Areas. Manual CCTV supervision is error-prone and misses brief or subtle object placements.',
    approach:
      'We built a real-time computer vision pipeline in Python and OpenCV using COCO-SSD to detect objects in live CCTV streams, constrained to custom polygon Region of Interest (ROI) zones. To prevent false positives from workers passing through, the system integrates RFID employee authentication and requires a 5-second stationary-object validation window before flagging an event.',
    takeaways: [
      'Polygon ROI masking focuses inference strictly on restricted floor zones.',
      '5-second stationary validation + RFID checks eliminate transient false alerts.',
      'Automated evidence frame capture, structured event logging, and an Admin Dashboard provide complete auditability.',
    ],
    stack: ['Python', 'OpenCV', 'COCO-SSD', 'Polygon ROI', 'RFID'],
  },
  {
    n: '02',
    angle: 'Case Study',
    date: '2025',
    readTime: '2 min read',
    title: 'Building RK Furnishings for a real business',
    summary:
      'Translating physical furniture collections and bespoke interior services into a clear, responsive storefront for desktop and mobile customers.',
    context:
      'RK Furnishings needed a digital presence where customers could quickly browse furniture categories, inspect product offerings, and understand available services without friction.',
    approach:
      'Designed and built a clean, responsive business website with structured product sections, intuitive category navigation, and mobile-first layouts so customers get a consistent experience on both desktop and mobile devices.',
    takeaways: [
      'Clear product hierarchy helps customers locate furniture categories immediately.',
      'Responsive grid layouts adapt seamlessly between mobile phones and widescreen desktops.',
      'Direct business presentation bridges offline showroom trust with online discovery.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Responsive Design'],
  },
  {
    n: '03',
    angle: 'Community & R&D',
    date: '2025 – 2026',
    readTime: '2 min read',
    title: 'Leading R&D at E-Cell VITB & Google Gemini outreach',
    summary:
      'Coordinating student research teams, technical initiatives, and generative AI awareness across Vishnu Institute of Technology.',
    context:
      'Student builders often have strong ideas but need structured technical mentorship, community events, and exposure to modern AI tooling to ship real projects.',
    approach:
      'Across E-Cell VITB (R&D Lead), Google Student Ambassador (Google Gemini), DECUiSE (Chief Marketing Officer), and the Student Success Center (SSC Co-Champion), I coordinate research teams, organize hackathons and product awareness sessions, and drive campus community engagement.',
    takeaways: [
      'Led R&D initiatives and technical coordination at Entrepreneurship Cell – VITB.',
      'Promoted Google Gemini and generative AI workflows for student productivity and innovation.',
      'Combined technical leadership with marketing strategy (DECUiSE CMO) and educational support (SSC).',
    ],
    stack: ['R&D Leadership', 'Google Gemini', 'Hackathons', 'Marketing Strategy'],
  },
];
