export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  id: 'html' | 'cpp' | 'javascript' | 'php' | 'react' | 'python' | 'typescript';
  name: string;
  level: 'Intermediate';
  category: string;
}

export interface InterestArea {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  achievement: string;
  venue: string;
  verifiedTags: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface UpcomingProjectSlot {
  id: string;
  slotLabel: string;
  title: string;
  description: string;
}

export interface CapstoneInfo {
  title: string;
  partner: string;
  partnerShort: string;
  route: string;
  description: string;
  features: Array<{
    id: 'qr' | 'ai' | 'gps' | 'fare';
    title: string;
    detail: string;
  }>;
}

export interface AchievementItem {
  id: string;
  title: string;
  recognition: string;
  project: string;
  venue: string;
  date?: string;
  image?: string;
}

export interface EducationItem {
  level: string;
  school: string;
  period: string;
  status?: string;
  current?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'capstone', label: 'Capstone' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const DEVELOPER = {
  name: 'Joshua B. Eviota',
  shortName: 'Joshua Eviota',
  initials: 'JE',
  avatar: '/profile.jpg',
  titleLine: 'IT Student | Aspiring Web Developer | Networking | IT Support',
  typingTitles: [
    'IT Student',
    'Aspiring Web Developer',
    'Networking Enthusiast',
    'IT Support Specialist',
  ],
  heroDescription:
    "I'm a hardworking and determined IT student who is passionate about programming, technology, and building websites. I enjoy learning new technologies, developing creative solutions, and challenging myself to become a better developer.",
  school: 'Northern Bukidnon State College (NBSC)',
  country: 'Philippines',
  location: 'Alae, Manolo Fortich, Bukidnon, Philippines',
  coordinates: {
    lat: 8.4178,
    lng: 124.8089,
  },
  mapLinkUrl:
    'https://www.openstreetmap.org/?mlat=8.4178&mlon=124.8089#map=15/8.4178/124.8089',
  email: 'joshuaeviota60@gmail.com',
  phone: '09244700847',
  githubUrl: 'https://github.com/joshua762002',
  githubHandle: 'joshua762002',
  linkedinUrl: 'https://www.linkedin.com/in/josh-ev-8274a1392',
  linkedinHandle: 'in/josh-ev-8274a1392',
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Joshua B. Eviota, currently studying at Northern Bukidnon State College. I am a simple, hardworking, and determined person who believes that challenges are opportunities to learn and grow.",
  'I have a strong interest in programming and technology, especially in building websites and exploring how systems work. My goal is to become a professional Web Developer while continuously improving my knowledge in networking and IT support.',
  'I believe that success comes from dedication, continuous learning, and the willingness to face challenges.',
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  { id: 'html', name: 'HTML', level: 'Intermediate', category: 'Markup & Structure' },
  { id: 'cpp', name: 'C++', level: 'Intermediate', category: 'Core Programming' },
  { id: 'javascript', name: 'JavaScript', level: 'Intermediate', category: 'Web Scripting' },
  { id: 'php', name: 'PHP', level: 'Intermediate', category: 'Server-Side Web' },
  { id: 'react', name: 'React', level: 'Intermediate', category: 'Frontend UI' },
  { id: 'python', name: 'Python', level: 'Intermediate', category: 'General Purpose' },
  { id: 'typescript', name: 'TypeScript', level: 'Intermediate', category: 'Typed JavaScript' },
];

export const INTEREST_AREAS: InterestArea[] = [
  {
    title: 'Web Development',
    description: 'Building responsive, clean, and reliable websites and web applications.',
  },
  {
    title: 'Networking',
    description: 'Understanding how networks communicate, route data, and stay connected.',
  },
  {
    title: 'IT Support',
    description: 'Troubleshooting hardware, software, and system issues with patience and clarity.',
  },
  {
    title: 'Software Development',
    description: 'Writing maintainable code and continuously sharpening problem-solving skills.',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'commutai',
    title: 'CommutAI',
    tagline: 'Technology-driven exploration for commuting challenges',
    description:
      'CommutAI is a project developed to explore technology-driven solutions for commuting-related challenges. It represents my experience in working with an innovative project and developing technology-based solutions.',
    achievement: 'Selected as one of the DICT Startup Top 20 through our CommutAI project.',
    venue: 'Bukidnon State University (BukSU)',
    // Add verified tech stack tags or actual GitHub repository URL here when ready:
    verifiedTags: [],
    repoUrl: undefined,
    liveUrl: undefined,
    featured: true,
  },
];

export const CAPSTONE_PROJECT: CapstoneInfo = {
  title: 'CommutAI — Capstone Project',
  partner: 'Manolo Fortich Transportation Service Cooperative (OMANFORTSCO)',
  partnerShort: 'OMANFORTSCO',
  route: 'Manolo Fortich – Cagayan de Oro',
  description:
    'CommutAI is our capstone project, developed for the Manolo Fortich Transportation Service Cooperative (OMANFORTSCO). It is an intelligent public transportation system that uses QR-based ticketing, AI-powered passenger counting, GPS tracking, and fare irregularity detection. It aims to improve fare collection, monitor passengers, and help make transportation operations more organized, accurate, and efficient. The system was designed and tested along the Manolo Fortich–Cagayan de Oro route.',
  features: [
    {
      id: 'qr',
      title: 'QR-Based Ticketing',
      detail: 'Structured QR ticketing workflow to help make fare collection organized and accurate.',
    },
    {
      id: 'ai',
      title: 'AI-Powered Passenger Counting',
      detail: 'Automated passenger monitoring to keep track of riders throughout transit trips.',
    },
    {
      id: 'gps',
      title: 'GPS Tracking',
      detail: 'Designed and tested along the Manolo Fortich–Cagayan de Oro transportation route.',
    },
    {
      id: 'fare',
      title: 'Fare Irregularity Detection',
      detail: 'Helps identify fare discrepancies and support more reliable daily operations.',
    },
  ],
};

export const UPCOMING_PROJECT_SLOTS: UpcomingProjectSlot[] = [
  {
    id: 'future-project-1',
    slotLabel: 'Future Project · Slot 02',
    title: 'Upcoming Web Development Project',
    description:
      'Reserved space for an upcoming website or full-stack web application as I continue building and shipping.',
  },
  {
    id: 'future-project-2',
    slotLabel: 'Future Project · Slot 03',
    title: 'Upcoming Networking / Systems Project',
    description:
      'Reserved space for future networking, IT support tooling, or software development work.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'dict-startup-top-20',
    title: 'DICT Startup Top 20',
    recognition:
      'CommutAI was selected as one of the Top 20 Startups in Region 10, recognizing its innovation and potential to improve public transportation.',
    project: 'CommutAI',
    venue: 'Bukidnon State University (BukSU)',
    date: 'October 22, 2026',
    image: '/achievement-dict.jpg',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    level: 'College · IT Student',
    school: 'Northern Bukidnon State College (NBSC)',
    period: '2023–2027',
    status: 'Currently pursuing college education.',
    current: true,
  },
  {
    level: 'Senior High School',
    school: 'Alae National High School',
    period: '2021–2023',
  },
  {
    level: 'Alternative Learning System',
    school: 'ALS Manolo Fortich',
    period: '2019–2020',
  },
  {
    level: 'Elementary',
    school: 'Alae Central Elementary School',
    period: '2010–2016',
  },
];
