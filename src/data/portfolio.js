export const PROFILE = {
  name: 'Prince Predeep',
  monogram: 'PP',
  regId: '24MIS1007',
  motto: 'Carpe Diem',
  location: 'Chennai, Tamil Nadu, India',
  email: 'princepredeep666@gmail.com',
  phone: '8075327997',
  education: {
    institution: 'Vellore Institute of Technology (VIT), Chennai',
    degree: 'Integrated M.Tech, Software Engineering',
    period: 'Jul 2024 – Jul 2029 (Expected)',
    cgpa: '9.24 / 10',
  },
  links: {
    github: 'https://github.com/prince-predeep',
    linkedin: 'https://www.linkedin.com/in/princepredeep-068722299',
    leetcode: 'https://leetcode.com/u/inimitable_499/',
    codechef: 'https://www.codechef.com/users/many_noble_01',
    eqwellLive: 'https://eq-well.vercel.app',
    altairLive: 'https://altair67-three.vercel.app/',
    gesture2048Live: 'https://prince-predeep.github.io/2048-Gesture-control',
  },
};

export const COMPETITIVE_STATS = {
  leetcode: {
    handle: 'inimitable_499',
    rank: '76,441',
    totalSolved: 783,
    totalProblems: 4143,
    easy: { solved: 538, total: 980 },
    medium: { solved: 235, total: 2162 },
    hard: { solved: 10, total: 1001 },
    badges: 9,
    recentBadge: '500 Days Badge',
    maxStreak: 138,
    activeDays: 196,
    yearlySubmissions: 358,
    solutionsPosted: 174,
  },
  codechef: {
    handle: 'many_noble_01',
    rating: 1259,
    stars: '1★',
    division: 'Div 4',
    globalRank: '74,097',
    countryRank: '71,181',
    team: 'CodeChef VIT Chennai Competitive Programming Team',
  },
};

export const PROJECTS = [
  {
    id: 'eqwell',
    index: '01',
    title: 'EqWell',
    subtitle: 'Student Wellbeing & Early Intervention Platform',
    event: 'Solve-A-Thon @ VIT Chennai',
    category: 'Full-Stack',
    role: 'Admin & Warden Dashboards · Team of 3',
    year: '2026',
    liveUrl: 'https://eq-well.vercel.app',
    stack: ['React', 'Vercel', 'Role-Based Dashboards', 'Analytics'],
    image: `${import.meta.env.BASE_URL}images/eqwell-team.png`,
    imageCaption: 'Our 3-person team hacking together EqWell during Solve-A-Thon @ VIT Chennai.',
    summary:
      'A role-based student wellbeing ecosystem connecting students, wardens, counsellors, and parents—designed to shift campus mental health from reactive crisis response to early risk detection.',
    highlights: [
      'Built the Admin and Warden dashboards for a 4-role architecture (students, wardens, counsellors, parents).',
      'Implemented hostel block analytics and risk-cluster views to spot burnout patterns and irregular wellness shifts early.',
      'Integrated separately built team modules into one cohesive application deployed on Vercel.',
    ],
    story:
      'Built with Sadwik Gorantla and Sashank Sekhar Pandey under Theme 5 (Student Well-being & Counselling). Rather than another mood tracker, our goal was actionable early intervention—combining daily lifestyle scores, passive digital-fatigue context, and clear warden/counsellor views.',
    collaborators: ['Sadwik Gorantla', 'Sashank Sekhar Pandey'],
  },
  {
    id: 'shikshamitra',
    index: '02',
    title: 'ShikshaMitra',
    subtitle: 'Offline-First Rural Learning Platform',
    event: 'Smart India Hackathon (College Round)',
    category: 'Offline & Systems',
    role: 'Coordinator · 6-Member Team',
    year: '2025',
    liveUrl: null,
    stack: ['React', 'Electron', 'Browser Local Storage', 'Hindi & Odia'],
    schematic: 'shikshamitra',
    summary:
      'A modular, gamified learning desktop & web platform engineered for rural schools in Odisha operating on low-end hardware and unreliable internet connectivity.',
    highlights: [
      'Led and coordinated a 6-member team across ER diagrams, auth flows, system architecture, and UI modules.',
      'Developed the interactive quiz and scoring engine backed by browser local storage for zero-connectivity operation.',
      'Supported bilingual localization in Hindi and Odia with cultural context, packaged as an Electron desktop app.',
    ],
    story:
      'ShikshaMitra did not advance past the college stage of SIH—and looking back a year later, sharing it publicly anyway was an important milestone. Building within strict rural hardware and connectivity constraints taught our team how to turn an ambitious idea into a complete working product.',
    collaborators: ['Sadwik Gorantla', 'Rohan Ajith', 'Sivani P Nathan', 'Aryan', 'Amal B'],
  },
  {
    id: '2048-gesture',
    index: '03',
    title: '2048 Gesture Control',
    subtitle: 'Computer-Vision Hand-Swipe Puzzle Game',
    event: 'Curiosity Build · Open Source',
    category: 'AI & CV',
    role: 'Solo Builder',
    year: '2026',
    liveUrl: 'https://prince-predeep.github.io/2048-Gesture-control',
    stack: ['React', 'MediaPipe', 'Web Audio API', 'GitHub Pages'],
    image: `${import.meta.env.BASE_URL}images/2048-gesture.png`,
    imageCaption: 'Live MediaPipe webcam tracking alongside the 2048 board.',
    summary:
      'A tactile reimagining of 2048 playable via webcam hand swipes using real-time MediaPipe landmark tracking—alongside keyboard, touch swipe, four visual themes, undo, and synthesized sound effects.',
    highlights: [
      'Integrated Google MediaPipe hand tracking in the browser to classify directional hand swipes (up, down, left, right).',
      'Added smooth tile animations, multi-step undo functionality, and 4 switchable visual themes.',
      'Built custom synthesized sound effects and fallback keyboard/touch controls for devices without a camera.',
    ],
    story:
      'Started purely out of curiosity—"nothing too serious, just a fun experiment to explore a different way of interacting with a familiar game." You can play an interactive edition right below in the Lab section, or launch the full webcam version on GitHub Pages.',
    collaborators: [],
  },
  {
    id: 'altair',
    index: '04',
    title: 'Altair',
    subtitle: 'Arcade-Themed Space Exploration Platform',
    event: 'ArcNight 2026 · 24h SpaceTech Hackathon',
    category: 'Hackathons',
    role: 'Team Coordinator · 4-Member Team',
    year: '2026',
    liveUrl: 'https://altair67-three.vercel.app/',
    stack: ['React', 'ISS Tracking', 'Interactive Star Map', 'Space Wiki'],
    image: `${import.meta.env.BASE_URL}images/altair-ui.png`,
    imageCaption: 'Altair dark-mode mission hub with live space news and sky tracking.',
    summary:
      'Built in 24 hours at ArcNight 2026 (Microcraft – Microsoft Innovations Club VITC) to make space feel immediate, personal, and interactive through mission storytelling, sky views, and minigames.',
    highlights: [
      'Coordinated a 4-member team shipping real-time ISS tracking, Sky View, Apollo 11 Mission Experience, and arcade modules.',
      'Built the interactive Space Wiki and educational minigames tailored to the arcade-inspired aesthetic.',
      'Unified real-time pass predictions, celestial exploration, and mission presentations into one platform in 24 hours.',
    ],
    story:
      'ArcNight 2026 challenged us to make space exploration tactile in a single 24-hour sprint. Beyond the features—ISS crew info, constellations, and Apollo 11—the real win was coordinating four people to ship a unified ecosystem on time.',
    collaborators: ['Sadwik Gorantla', 'Kavin Kadmiel', 'Aryan Nalla'],
  },
  {
    id: 'msme-legal',
    index: '05',
    title: 'MSME Legal Support Assistant',
    subtitle: 'RAG & Knowledge Graph Legal QA System',
    event: 'Smart India Hackathon (In Progress)',
    category: 'AI & CV',
    role: 'Team Coordinator · 6-Member Team',
    year: '2026',
    liveUrl: null,
    stack: ['RAG', 'Knowledge Graphs', 'Python', 'Data Engineering'],
    schematic: 'rag',
    summary:
      'A retrieval-augmented legal assistant combining vector retrieval and structured Knowledge Graphs to help Micro, Small, and Medium Enterprises navigate regulatory and compliance questions.',
    highlights: [
      'Coordinating a 6-member engineering team from data ingestion through graph-augmented retrieval architecture.',
      'Collected, normalized, and cleaned the domain legal source documents powering the retrieval pipeline.',
      'Designing entity-relation linking so statutory cross-references stay grounded and verifiable.',
    ],
    story:
      'Building on every lesson from ShikshaMitra, we returned to Smart India Hackathon with a sharper focus on data quality first: cleaning and structuring the legal corpus before tuning retrieval and knowledge graph traversal.',
    collaborators: ['6-Member SIH Team'],
  },
];

export const FIELD_NOTES = [
  {
    id: 'note-sih',
    date: '4 mo ago',
    tag: 'Reflection · SIH',
    title: 'What not advancing at SIH taught us about building',
    excerpt:
      '"Despite putting a lot into the project, we weren\'t selected for the next stage of SIH. Looking back, though, ShikshaMitra was much more than a hackathon submission—it taught us what it takes to turn an idea into a working product."',
    detail:
      'We built Teacher & Student dashboards, Hindi and Odia localization, offline browser local storage, and an Electron desktop wrapper for rural schools in Odisha. We didn\'t post about it for a year because we moved on too fast—sharing it later reminded us that last year\'s constraints made us sharper builders for this year\'s hackathon.',
    media: null,
    meta: 'ShikshaMitra · 6-member team',
  },
  {
    id: 'note-eqwell',
    date: '8 mo ago',
    tag: 'Hackathon · VIT Chennai',
    title: 'From reacting too late to intervening early',
    excerpt:
      '"To shift student mental health systems from \'React when it\'s too late\' to \'Predict, prevent, and support early.\'"',
    detail:
      'At Solve-A-Thon @ VIT Chennai (Theme 5), Sadwik Gorantla, Sashank Sekhar Pandey, and I combined behavioral wellness scoring with role-based dashboards for students, wardens, counsellors, and parents—deployed live at eq-well.vercel.app.',
    media: '/images/eqwell-team.png',
    mediaAlt: 'EqWell hackathon team working at table',
    meta: 'EqWell · Solve-A-Thon',
  },
  {
    id: 'note-2048',
    date: 'Recent',
    tag: 'Experiment · Computer Vision',
    title: 'Play 2048 by waving at your webcam',
    excerpt:
      '"Tried building something a little different today out of curiosity—nothing too serious, just a fun experiment to explore a different way of interacting with a familiar game."',
    detail:
      'Wired Google MediaPipe directional hand tracking directly into a responsive React 2048 board, complete with 4 themes, undo, and synthesized audio. 568+ impressions from builders testing webcam gestures on their laptops.',
    media: '/images/2048-gesture.png',
    mediaAlt: '2048 Gesture Control webcam interface',
    meta: '2048 Gesture Control · Solo build',
  },
  {
    id: 'note-codechef',
    date: 'Selection',
    tag: 'Competitive Programming',
    title: 'Selected for CodeChef VIT Chennai CP Team',
    excerpt:
      '"Excited to share that I\'ve been selected as a member of the CodeChef VIT Chennai Competitive Programming Team—looking forward to sharpening problem-solving skills with an amazing community."',
    detail:
      'Listed on the official 2025–26 roster (24MIS1007) alongside fellow VIT Chennai competitive programmers. Competing weekly on CodeChef while maintaining a 138-day max streak and 783 solved problems on LeetCode.',
    media: '/images/codechef-team.png',
    mediaAlt: 'CodeChef VIT Chennai Competitive Programming Team selection list showing Prince Predeep 24MIS1007',
    meta: 'CodeChef VITC · 24MIS1007',
  },
  {
    id: 'note-altair',
    date: '6 mo ago',
    tag: '24h Sprint · SpaceTech',
    title: '24 hours to orbit with Altair',
    excerpt:
      '"What I\'m most proud of is the teamwork behind Altair. In just 24 hours, our team brought together games, AI tools, research features, tracking systems, and educational content into a unified platform."',
    detail:
      'Built at ArcNight 2026 organized by Microcraft – Microsoft Innovations Club VITC. Contributed to ISS real-time tracking, Sky View, Home Experience, Apollo 11 Mission Experience, the space wiki, and arcade minigames.',
    media: '/images/altair-ui.png',
    mediaAlt: 'Altair space exploration interface',
    meta: 'Altair · ArcNight 2026',
  },
];

export const SKILLS = [
  {
    group: 'Languages',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['React', 'Electron', 'MediaPipe', 'Tailwind CSS'],
  },
  {
    group: 'Data & Storage',
    items: ['MySQL', 'PostgreSQL (Supabase)', 'Browser Local Storage', 'RAG & Knowledge Graphs'],
  },
  {
    group: 'Tools & Foundations',
    items: ['Git & GitHub', 'Vercel', 'Data Structures & Algorithms', 'Competitive Programming'],
  },
];
