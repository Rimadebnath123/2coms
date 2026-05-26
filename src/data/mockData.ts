export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  initials: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  bio: string;
  participationScore: number;
  funFact?: string;
  badges: string[];
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: 'HR' | 'Townhall' | 'Workshop' | 'General';
  isImportant?: boolean;
}

export interface ProjectWin {
  id: string;
  title: string;
  summary: string;
  icon: string;
  color: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  month: string;
  day: string;
  time: string;
  location: string;
  rsvps: number;
  userRsvped?: boolean;
}

export interface BusinessUpdate {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'SALES' | 'PRODUCT' | 'L&D';
  timeAgo: string;
  authorId: string;
}

export interface Recognition {
  id: string;
  senderId: string;
  receiverId: string;
  type: string;
  message: string;
  date: string;
  likes: number;
  userLiked?: boolean;
  comments: {
    id: string;
    authorId: string;
    text: string;
    date: string;
  }[];
  reactions: {
    emoji: string;
    count: number;
    userReacted?: boolean;
  }[];
}

export interface HandbookCategory {
  id: string;
  name: string;
  description: string;
  fileCount: number;
  updatedAt: string;
  files: {
    name: string;
    size: string;
    type: string;
  }[];
}

export interface ForumThread {
  id: string;
  title: string;
  authorId: string;
  repliesCount: number;
  views: number;
  category: string;
  date: string;
  replies: {
    id: string;
    authorId: string;
    text: string;
    date: string;
  }[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Album {
  id: string;
  title: string;
  photoCount: number;
  date: string;
  coverImage: string;
  photos: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  videoUrl: string;
}

export const initialEmployees: Employee[] = [
  {
    id: 'emp-jamie',
    name: 'Jamie Doe',
    role: 'Senior Product Designer',
    department: 'Product & Design',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrf8MN3r0R6-6WqqGt69i6RowMf5z191wBG_-pLa3_KaC6KJFSX2YXeNhlucgcuIhoTShYcUhn1OKsFAZKZ9ReivIxMK55l4MH1DQ34wyMFZe6laa_Vdk1zY5WlfxD0PgWMpxC8btwC-pt7Vs6BSLsSOMvhaaL5VUOuu8ku9HMBjL1eRiZ2XHEr8h2Lhan-pqqtfMmOSPvi9ONgSOa05AGicpym3c8gtcUxAIYsupcm5UQ6nbxJoXyVjM-8dzi4bZ_2oEuXrMXZC_i',
    initials: 'JD',
    email: 'jamie.doe@pulse.com',
    phone: '+1 (555) 019-2834',
    location: 'San Francisco, CA',
    skills: ['Figma', 'UI/UX Design', 'Design Systems', 'React', 'Prototyping'],
    bio: 'I believe that details make the design. Senior designer focusing on crafting elegant solutions for complex information problems.',
    participationScore: 78,
    funFact: 'I\'ve run three marathons and bake artisan sourdough bread every weekend.',
    badges: ['Design Champion', 'Peer Mentor']
  },
  {
    id: 'emp-alex',
    name: 'Alex Rivera',
    role: 'Global Operations Lead',
    department: 'Global Operations',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeuvsZuDsC8AkTlXyYDL7Xopg_veLNES0nlvtu0Adh5x-eZ45IX33Hvi9dt7MRaF2OfqzgAMN1jwv461KRjio3LurcZHMEjK7pBoMyTtRAYmrp4D0m1oFpHlhWLbhS2HfA4eWsSy6Otlgu_fTTjDtPCd3VEJVQ3DdZXJw8ps_q-pWtXdUDj8TCXWM1BPTRXZ6S6pC_I7tZTxzgY8fW9FVyoR0B6-ueNnCqEmoZFXEkyAcbT6PvynDA6afemikQUxaQYaDaei5sGeJ6',
    initials: 'AR',
    email: 'alex.rivera@pulse.com',
    phone: '+1 (555) 021-9856',
    location: 'Chicago, IL',
    skills: ['Operations', 'Agile Logistics', 'Process Optimization', 'Six Sigma'],
    bio: 'I believe that the best operations are like a heartbeat—consistent, invisible, and vital. After four years at The Pulse, my mission remains the same: streamlining processes globally.',
    participationScore: 92,
    funFact: 'I\'ve climbed Kilimanjaro twice!',
    badges: ['Innovation Star', 'Lean Six Sigma', 'Peer Mentor']
  },
  {
    id: 'emp-sarah',
    name: 'Sarah Jenkins',
    role: 'Chief Executive Officer',
    department: 'Executive Office',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx4xAxdIC2hScNKz0NYI501TOD4v7_ME5u1HCoZq5u_4WwMWCCCDMrMrp2keEC1jBDqvI36iVqmH8xq_9XfqbzDR5Wg4Fpa0myLpqR7rOgP0UKDZaW_u5-Q8d3hIrwuBcNG0ZSvCFf2fBW_u4hlYYQa3uLS4OaBWATbPNbW5ua41QQnfED0rUh4I8QDb3v9m19_TmJG1KSLdlF_uLCLkhvQt3Vp9wsikuCDM0gX25pXkCc0J6NgVuqgCbY15sLFA906qMkUkihv4zM',
    initials: 'SJ',
    email: 'sarah.jenkins@pulse.com',
    phone: '+1 (555) 001-1000',
    location: 'New York, NY',
    skills: ['Corporate Strategy', 'Public Speaking', 'Venture Capital', 'Leadership Development'],
    bio: 'Dedicated to empowering every employee to reach their peak potential through innovation, community, and open connection.',
    participationScore: 85,
    funFact: 'I speak four languages fluently.',
    badges: ['Visionary Leader', 'Community Anchor']
  },
  {
    id: 'emp-aisha',
    name: 'Aisha Mahfouz',
    role: 'Lead Developer',
    department: 'Engineering',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj2YFaEIey2lu3aItdZBKk27oLIh3ssD3GIpo7BBdGcJMTURhoC9GlOQGmljhLO8tmqKlZwzizKCwx8zr7G6NjgU3UIvJydip1jlc9Otet7dMJHxarE2CwObyxFZqbnmMlUmip5WPk577gvSPaXo35_056GW1meskJEDcT3GLDlX3RwbHfvg_VfyuxHBxDhsr-PR1T4lagFFqBYZD6n4fKud066SThJIcwJ1qSTK8xQgph7D64Z6PZVSm5OkgzRj3-PGg2GU76VZiK',
    initials: 'AM',
    email: 'aisha.m@pulse.com',
    phone: '+1 (555) 088-7711',
    location: 'London, UK',
    skills: ['Node.js', 'AWS Cloud', 'System Architecture', 'Golang', 'TypeScript'],
    bio: 'Backend tech lead focused on scaling our core sync engines. Passionate about optimization and clean architecture.',
    participationScore: 88,
    funFact: 'I own a collection of 50+ vintage vinyls.',
    badges: ['Core Architect', 'Problem Solver']
  },
  {
    id: 'emp-chen',
    name: 'Chen Li',
    role: 'Marketing Manager',
    department: 'Growth & Marketing',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm5uwsJ605RtcPbwj6lrX3brM4No9-eKrueMi578aWB_6j2gwtxCvF1BYjvpx6UmeSftOSZgKe4qxSd7plx4szuUHsU2v03lY1mR71gFWXtn1zV8U3gS8xWnVJ41_hi1H9SbTLH9uknzrkvjrklI9QG0vKFgGYVaLuYrVpFT-cs-QrGjKqcY_Isw4PdkfwgI9uAAWkYbbY-184gMTmCBHqyAooI1q9LfOB8GQuFhne8kKENaDQDz1RtolyBTaQ9fTXoz2CpkaPodRy',
    initials: 'CL',
    email: 'chen.li@pulse.com',
    phone: '+1 (555) 044-3322',
    location: 'Beijing, CN',
    skills: ['User Acquisition', 'Brand Strategy', 'Product Marketing', 'Data Analytics'],
    bio: 'Unlocking user insights to drive product strategy and revenue optimization.',
    participationScore: 74,
    funFact: 'I once participated in a professional bake-off.',
    badges: ['Market Expansion']
  },
  {
    id: 'emp-rohan',
    name: 'Rohan Verma',
    role: 'HR Operations Manager',
    department: 'Human Resources',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDew3oWyDXe79-jiIhRnG4myKINEywp5xrMyUwkoX4DXhUA2ZeH3Q-dgm_NEWZLMphfLq7zXu-eY7TSogAt8yG7O8ttPCie2I_UphsvGLOpEto_kDxRdswSLG_g0KpDYXZodGKer_L1A9HYtVqZyiu0GRb-Fpz2nqytBBqfY3WAFibm2VLA_KkXLL4Fh-QsgwLVJEVrMbkcDM8a73jRPPhLYg7qobNz2frkP5ag24g2sfPS0drjr2VeK92lX0sBYWan2tZTJGtasNbL',
    initials: 'RV',
    email: 'rohan.verma@pulse.com',
    phone: '+1 (555) 033-6622',
    location: 'Bangalore, IN',
    skills: ['Talent Operations', 'Workplace Culture', 'Benefits Design', 'Conflict Resolution'],
    bio: 'Helping create a workspace where everyone feels valued, supported, and ready to make a differences.',
    participationScore: 81,
    funFact: 'I have traveled to over 30 countries and counting.',
    badges: ['Culture Champion']
  },
  {
    id: 'emp-jordan',
    name: 'Jordan Smith',
    role: 'Senior Designer',
    department: 'UX/UI Team',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDegsS0zMIfR_VUpe_Hp6rpqfEbKe5NvrF6pyF4HkqSzrk1VOi7mgyApeaebuhXJ_qpumOVX_kg31Uplxf-0O1nLQyZYJ2i2VkjOfd8IxKTn60m7524MKXY9UktjAp6YLsBbzBouWnw8pHmTZfzuSwzIX1IPyInNg5JJYrST-7hmEF4zrP3utwwCxNiWU9RhvEuKYokTVuTp--oEnvREL4ymJsgc-jSJxgQ5e_HHPYDRcg_sA3tCLCBP5b4xQEHkJ6AwyAqRUmzgPxJ',
    initials: 'JS',
    email: 'jordan.smith@pulse.com',
    phone: '+1 (555) 024-5566',
    location: 'Austin, TX',
    skills: ['Mobile UI', 'Prototyping', 'Accessibility', 'Web Standards'],
    bio: 'Optimizing the dark mode experience and offline-first data sync for the core Pulse mobile app.',
    participationScore: 90,
    funFact: 'I can play 4 musical instruments and have an indie band.',
    badges: ['UI Wizard', 'Pixel Perfect']
  },
  {
    id: 'emp-ananya',
    name: 'Ananya Rao',
    role: 'Associate Developer',
    department: 'Engineering',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVhkVGepJsZAClyQBQbVMZQ3TMjeTHD01yahztWPolzjgXlfckkmbsWpJaW8xMCIvkX68b7uXfK2zmE6tUX5Kgmf4wzhCbw2q9D0mtLySyMhed5xHodZZfKFJ5IxC0DhsU-guNZrCX5MI3IzHMleNnM21mN91VsHnRKBMchyOh9vxOMrx2qwSuVoIRt0BtaylNbVIIMEelb19czc6_PM0gywJZmdgvS29NcMhEAsS82iKUf84LEQ9K_0l7jCdkU3DbjX18eNXgxK4y',
    initials: 'AR',
    email: 'ananya.rao@pulse.com',
    phone: '+1 (555) 077-8899',
    location: 'Bangalore, IN',
    skills: ['React Native', 'TypeScript', 'Tailwind CSS'],
    bio: 'New joinee to the mobile engineering team, excited to contribute to core frontend repositories.',
    participationScore: 10,
    funFact: 'I won a local chess tournament in high school.',
    badges: ['New Joiner']
  },
  {
    id: 'emp-julian',
    name: 'Julian Vosh',
    role: 'Growth Marketer',
    department: 'Growth & Marketing',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALxKLnAV4B6tIuENh-MOQKXBBkKDLmpsZJPhDiWV6trWpzwNVNYhCVw_Q_7eqReJgiwEvF4cyFx8IBLy6Xgbmyx_Wv0trLiI_jlRJO-xhGiL31nhBJ4m8Aj4DW7KeeGSaLxMbzAFYFweLeVoeTwI5wRdiwHPWuIlaBu8XF98TvccVQr8QAcTATtMaMmqt_4JjIiiz1HnVcyjhsB_Ptda5UF704w4sGc7XIG5uziTT9x37JWgJC5bjbb56Dz5Ya9LKudrf4p6DPyUgb',
    initials: 'JV',
    email: 'julian.vosh@pulse.com',
    phone: '+1 (555) 055-6677',
    location: 'Munich, DE',
    skills: ['SEO', 'SEM', 'Content Strategy'],
    bio: 'Joining the marketing expansion team to build Pulse brand awareness in Central Europe.',
    participationScore: 12,
    funFact: 'I speak fluent German, English, French, and Spanish.',
    badges: ['New Joiner']
  },
  {
    id: 'emp-sarahm',
    name: 'Sarah Miller',
    role: 'Enterprise Account Executive',
    department: 'Sales',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0i6zRDgb0Dhbn37lRIVl6-L5Es-5dZv2hYM3FGuzaP8Mftl6Ttdjug5FTIsBq_T3BC28xyU35UU2hImgtFO5GXd8xNeRSFw1QPCe-Hb8u6fiKaMljFpMRIkyEfYIZlZxgghpEuIvAsUCIcJWncv4vtAoPGitgvSsvTtvBEIOAEdUE8D3SQEq-HYA90HSJxeHn4k8uAM1CHZgT1LnOpreic410LXWULVR9F8sn47GKliOjh_ltILEIj2o7gzQFManqij7Z870Tl0bI',
    initials: 'SM',
    email: 'sarah.miller@pulse.com',
    phone: '+1 (555) 099-0011',
    location: 'Boston, MA',
    skills: ['B2B Sales', 'Negotiation', 'CRM Strategy'],
    bio: 'Passionate sales lead connecting enterprises with modern software infrastructure solutions.',
    participationScore: 15,
    funFact: 'I\'m a master scuba diver and love underwater photography.',
    badges: ['New Joiner']
  },
  {
    id: 'emp-kenji',
    name: 'Kenji Tanaka',
    role: 'Product Associate',
    department: 'Product & Design',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCICfyiCtGwsYyb6Geh4h8y1l1yMNaSXndUZRCVRbjqo8OoA0ggkD2-a2CYzauUMt0W_sRjuWO-cWMSxXaSa7a5fsVPk_FAHzN532hX2p3e3nfpnyzPZ7paSGbV8MbUxEa0jOD7tPyVIcxaku0yT8iCdpj-g57_deSsxikr3VoG3FZpua75PRbPq_2qsLLIKwkHPWKBNtVR0nKKW73hEfRltjZwVz3aEsLKaxSS8_zUdi4RpDcHUdzXMCM41eCFaBoHa8WJY5CEFmkF',
    initials: 'KT',
    email: 'kenji.tanaka@pulse.com',
    phone: '+1 (555) 066-7788',
    location: 'Tokyo, JP',
    skills: ['Product Lifecycle', 'User Research', 'Agile Delivery'],
    bio: 'Product generalist exploring AI integration strategies for enterprise intranets.',
    participationScore: 18,
    funFact: 'I have visited all 47 prefectures in Japan!',
    badges: ['New Joiner']
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'New Health Benefits Package 2026',
    summary: 'Review the updated packages before the open enrollment period ends next Friday.',
    content: 'Our comprehensive global health benefits packages have been updated for 2026. Changes include enhanced mental health support, lower prescription copays, and expanded wellness reimbursements (including gym memberships). Please review the enrollment portal before the deadline next Friday.',
    date: '2026-05-20',
    category: 'HR',
    isImportant: true
  },
  {
    id: 'ann-2',
    title: 'Q3 Townhall Meeting Scheduled',
    summary: 'Join us live from the auditorium or via the Pulse stream link at 10:00 AM.',
    content: 'The executive team will cover Q3 progress, key financials, product launch dates, and host an open Q&A session. Submit questions early on the Slido link inside your email invitation.',
    date: '2026-05-25',
    category: 'Townhall',
    isImportant: false
  },
  {
    id: 'ann-3',
    title: 'Diversity & Inclusion Workshop',
    summary: 'Registration is now open for the upcoming bi-annual D&I seminar.',
    content: 'Pulse is hosting its bi-annual workshop themed around "Cross-Cultural Collaborations in Hybrid Workspaces". Register today through the Learning management link. Seats are limited for physical attendees.',
    date: '2026-05-24',
    category: 'Workshop',
    isImportant: false
  }
];

export const projectWins: ProjectWin[] = [
  {
    id: 'win-1',
    title: 'Skyline Enterprise Cloud',
    summary: 'Contract signed for a 5-year multi-region cloud deployment.',
    icon: 'rocket_launch',
    color: 'secondary'
  },
  {
    id: 'win-2',
    title: 'Global Logistics Portal',
    summary: 'Successfully launched for the EMEA region with 99.9% uptime.',
    icon: 'language',
    color: 'tertiary'
  },
  {
    id: 'win-3',
    title: 'Nexus Security Protocol',
    summary: 'New internal security framework adopted by 80% of active developer teams.',
    icon: 'security',
    color: 'secondary'
  }
];

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: 'evt-1',
    title: 'Annual Gala Dinner',
    date: 'June 12, 2026',
    month: 'JUN',
    day: '12',
    time: '7:00 PM',
    location: 'Main Ballroom',
    rsvps: 245
  },
  {
    id: 'evt-2',
    title: 'L&D Workshop: GenAI',
    date: 'June 15, 2026',
    month: 'JUN',
    day: '15',
    time: '1:00 PM',
    location: 'Virtual Session',
    rsvps: 580
  },
  {
    id: 'evt-3',
    title: 'Product Sync: 2027 Strategy',
    date: 'June 18, 2026',
    month: 'JUN',
    day: '18',
    time: '10:00 AM',
    location: 'Conference Room B',
    rsvps: 45
  },
  {
    id: 'evt-4',
    title: 'Pulse Sports Day',
    date: 'June 22, 2026',
    month: 'JUN',
    day: '22',
    time: '9:00 AM',
    location: 'City Park',
    rsvps: 110
  }
];

export const businessUpdates: BusinessUpdate[] = [
  {
    id: 'upd-1',
    title: 'Record Breaking Q3 Numbers',
    summary: 'The enterprise sales team has exceeded the Q3 target by 14%, setting a new record for the department...',
    content: 'An incredible effort from our global sales team. By securing key partnerships in European and Asian markets, the team exceeded initial forecasts, hitting record revenue milestones. Onboarding of 5 new Tier-1 enterprise clients contributed heavily to this success.',
    category: 'SALES',
    timeAgo: '2h ago',
    authorId: 'emp-sarah'
  },
  {
    id: 'upd-2',
    title: 'AI Integration Phase 1 Alpha',
    summary: 'Internal testing for the AI-powered search assistant begins this week. Sign up for the alpha program now...',
    content: 'The core product and AI engineering squads are rolling out the alpha test of the unified knowledge AI assistant. It indexes policies, handbooks, and documents to provide instant summaries. Interested staff can sign up via the internal testing portal.',
    category: 'PRODUCT',
    timeAgo: '5h ago',
    authorId: 'emp-jordan'
  },
  {
    id: 'upd-3',
    title: 'Soft Skills Certification',
    summary: 'New modular leadership training courses are now available on the Pulse Learning portal for all managers...',
    content: 'Leadership starts from within. A collection of modular self-paced learning courses covering empathetic leadership, feedback mechanisms, and cross-functional task management is now live for directors and team managers.',
    category: 'L&D',
    timeAgo: '1d ago',
    authorId: 'emp-rohan'
  }
];

export const initialRecognitions: Recognition[] = [
  {
    id: 'rec-1',
    senderId: 'emp-sarahm',
    receiverId: 'emp-jordan',
    type: 'Outstanding Collaboration',
    message: 'Jordan went above and beyond during the logistics migration last week. A true asset to the Pulse! His frontend support made our launch seamless.',
    date: '2026-05-24',
    likes: 24,
    comments: [
      {
        id: 'c-1',
        authorId: 'emp-alex',
        text: 'Agreed! Jordan was key in fixing critical layout issues during testing.',
        date: '2026-05-24'
      }
    ],
    reactions: [
      { emoji: '🚀', count: 8 },
      { emoji: '❤️', count: 12 },
      { emoji: '👏', count: 4 }
    ]
  },
  {
    id: 'rec-2',
    senderId: 'emp-rohan',
    receiverId: 'emp-aisha',
    type: 'Problem Solver',
    message: 'Major shoutout to @Aisha for finding that obscure bug in the checkout flow. Your persistent deep-dive saved the release cycle!',
    date: '2026-05-25',
    likes: 18,
    comments: [],
    reactions: [
      { emoji: '🔥', count: 5 },
      { emoji: '🙌', count: 6 }
    ]
  },
  {
    id: 'rec-3',
    senderId: 'emp-chen',
    receiverId: 'emp-alex',
    type: 'Innovation Leadership',
    message: 'The feedback from the Global Logistics summit was incredible. Alex went above and beyond to tailor the demo for our biggest client yet. Proud of your leadership!',
    date: '2026-05-23',
    likes: 32,
    comments: [
      {
        id: 'c-2',
        authorId: 'emp-sarah',
        text: 'Outstanding representation of Pulse values on the global stage, Alex!',
        date: '2026-05-23'
      }
    ],
    reactions: [
      { emoji: '🌟', count: 15 },
      { emoji: '💪', count: 4 }
    ]
  }
];

export const handbookCategories: HandbookCategory[] = [
  {
    id: 'cat-ethics',
    name: 'Employee Ethics & Conduct',
    description: 'The primary guidelines for professional behavior and integrity across all global offices and divisions.',
    fileCount: 4,
    updatedAt: '2d ago',
    files: [
      { name: 'Code_of_Business_Conduct_2026.pdf', size: '2.4 MB', type: 'pdf' },
      { name: 'Anti-Bribery_and_Corruption_Policy.pdf', size: '1.8 MB', type: 'pdf' },
      { name: 'Whistleblower_Protection_Guidelines.pdf', size: '940 KB', type: 'pdf' }
    ]
  },
  {
    id: 'cat-security',
    name: 'IT Information Security',
    description: 'Mandatory security protocols for hardware, remote access, and sensitive data handling.',
    fileCount: 12,
    updatedAt: '1w ago',
    files: [
      { name: 'Data_Classification_Policy_v4.pdf', size: '3.1 MB', type: 'pdf' },
      { name: 'Remote_Work_Security_Standard.pdf', size: '1.2 MB', type: 'pdf' },
      { name: 'Access_Control_and_Password_Requirements.pdf', size: '780 KB', type: 'pdf' }
    ]
  },
  {
    id: 'cat-travel',
    name: 'Global Travel & Expense',
    description: 'Reimbursement procedures and booking limits for corporate business travel and accommodation.',
    fileCount: 8,
    updatedAt: '3w ago',
    files: [
      { name: 'Travel_and_Entertainment_Policy_EMEA.pdf', size: '4.2 MB', type: 'pdf' },
      { name: 'Expense_Submission_Guidelines_2026.pdf', size: '2.0 MB', type: 'pdf' }
    ]
  },
  {
    id: 'cat-benefits',
    name: 'Health & Wellness Benefits',
    description: 'Summary of global health coverage, mental health support, and gym reimbursement programs.',
    fileCount: 14,
    updatedAt: '2d ago',
    files: [
      { name: 'Health_Benefits_Summary_US.pdf', size: '5.5 MB', type: 'pdf' },
      { name: 'Mental_Health_Resources_and_EAP.pdf', size: '1.1 MB', type: 'pdf' },
      { name: 'Gym_Reimbursement_Form_2026.docx', size: '420 KB', type: 'doc' }
    ]
  }
];

export const initialForumThreads: ForumThread[] = [
  {
    id: 'thr-1',
    title: 'How do I request temporary VPN access for offshore contractors?',
    authorId: 'emp-alex',
    repliesCount: 4,
    views: 120,
    category: 'IT Support',
    date: '2026-05-22',
    replies: [
      {
        id: 'rep-1',
        authorId: 'emp-aisha',
        text: 'You need to raise a ticket in IT Service Desk under the "Access Management > External Vendor VPN" catalog. Standard approvals take 24-48 hours.',
        date: '2026-05-22'
      },
      {
        id: 'rep-2',
        authorId: 'emp-alex',
        text: 'Thanks Aisha! Raised the ticket now. Will follow up with the manager approval.',
        date: '2026-05-23'
      }
    ]
  },
  {
    id: 'thr-2',
    title: 'What are the specific ISO requirements for the new data center audits?',
    authorId: 'emp-aisha',
    repliesCount: 1,
    views: 85,
    category: 'Security',
    date: '2026-05-24',
    replies: [
      {
        id: 'rep-3',
        authorId: 'emp-jordan',
        text: 'The checklist is located in the IT Security folder under "ISO-27001_Data_Center_Audit_2026". We need to double check physical locks and visitor logging.',
        date: '2026-05-25'
      }
    ]
  },
  {
    id: 'thr-3',
    title: 'Timeline for the rollout of the new Pulse internal mobile app?',
    authorId: 'emp-jordan',
    repliesCount: 2,
    views: 145,
    category: 'Product Feedback',
    date: '2026-05-21',
    replies: [
      {
        id: 'rep-4',
        authorId: 'emp-chen',
        text: 'Marketing is planning a teaser rollout early next month. Can\'t wait to test!',
        date: '2026-05-21'
      }
    ]
  }
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I update my payroll direct deposit details?',
    answer: 'You can update your banking information directly through the HR Portal under "My Finance > Payroll Settings". Changes submitted after the 20th of the month will apply to the following pay cycle.',
    category: 'Finance'
  },
  {
    id: 'faq-2',
    question: 'Can I carry forward unused annual leave?',
    answer: 'Employees can carry forward up to 5 days of unused annual leave into the next calendar year. These days must be utilized by March 31st of the new year, or they will lapse.',
    category: 'HR'
  },
  {
    id: 'faq-3',
    question: 'Is personal use of corporate laptops permitted?',
    answer: 'Yes, reasonable personal use of corporate hardware is permitted (such as studying, browsing, or personal emails), provided it does not violate Information Security guidelines or distract from core duties.',
    category: 'IT'
  },
  {
    id: 'faq-4',
    question: 'What should I do if I suspect a security breach?',
    answer: 'Immediately contact the IT Security Hotline at extension 999 or email "incident-report@pulse.com". Do not attempt to investigate, reboot, or delete files on the affected hardware yourself.',
    category: 'Security'
  }
];

export const albums: Album[] = [
  {
    id: 'alb-1',
    title: 'Annual Team Offsite',
    photoCount: 420,
    date: 'Oct 12, 2025',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIPFBtktFRp5ggKplo55T1O5mTVMB7QAs-utP3ZRGePWw3bkKMuvn4o-zQpYlVyZ_N6D8Y7HdBOYt0M53fSxrxe-UqLy_aCIkhnGHG-bEfHf7aIrUbK9V4bmfq4-SMdL9wQ0izhi7KJNJ16uZMkIR6mLEQPlVxLt3NVCU09aHkamoAxoSHN_GQPlOZQkwXpVV2ResDvRtm7Jv3Dvv4Wu-VHKmMloxF8jAToyui2nPpAdwau81L58BfELznynAPjBxiGTaBzFW-QtFC',
    photos: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIPFBtktFRp5ggKplo55T1O5mTVMB7QAs-utP3ZRGePWw3bkKMuvn4o-zQpYlVyZ_N6D8Y7HdBOYt0M53fSxrxe-UqLy_aCIkhnGHG-bEfHf7aIrUbK9V4bmfq4-SMdL9wQ0izhi7KJNJ16uZMkIR6mLEQPlVxLt3NVCU09aHkamoAxoSHN_GQPlOZQkwXpVV2ResDvRtm7Jv3Dvv4Wu-VHKmMloxF8jAToyui2nPpAdwau81L58BfELznynAPjBxiGTaBzFW-QtFC',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2du1dgqHBHcLxb5PsudbBlWSEyR9fiRzhNRy601aNrWjmab_xrL6K2-wUmIcFAhTbjMaszQ3IfwLXLjawUV7nuJaHXNQFQsCN67TKr9gpY6tdT9jcGuYdkstfQbhPPO2eAWHpBjCQcwHT1SO0SXwrudfW1t-X8Ip0Py6ewUDJNM_el30JDw-3Y5LqYi6BI5mYHbaapdQKS4wq4vQWH5J_T96vaDumzf8xUlp9XrV8FT6hCED_GjC1_EHg0B58edz2Oa5S-5SuPaOf',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAlvbppL35P4KoqhV91tJUOuyT2Xa9vWDXd8WlKRE1eZSBOKlqQJzk1TFP8eaRL55QkG3zahaPzG8LATSSNjKMcaJ35KeGcUsAjNt4oEkeCuf4h_IFbiasR1NmxFr1xfOJCSjCiAqEynX-NJvpuCeRdfwdYoWJOBx8Uh7wJ4DqvueClA00VENQWu2lBIlMFDuuYhpuzmWZQzH8QJtZJ27g3I0NRJ86MUli_S5Lke6bxkNaajZ-A28Gcdl7q49GRv3X-WEP7-c1Fux46',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNj7hg1eSMZcOOZFc0x2Zut6MdkQXh_17gLoyZ1MgZkVTIQ3C--N3IgfNtrII8go8n_FIkTK6KKZfb8Wtwy1IpkSZ4zOvCLr7HzbYuWBoTzq0C-jix6Lk9qD4SHJzOlMCRirhfbCDJKwUGcmt8p3HRFEdV4TsYW3X7LpXy7DdCo3nVCB6Nvmrd40axUkZL9w7v7xwUfVtoQNrE8qTzqfMRUnWqchidFumwDd5malNfs08fmS2FHtaApaTT7WqIS5Jy2NF1SlK5__9N'
    ]
  },
  {
    id: 'alb-2',
    title: 'Summer Gala',
    photoCount: 180,
    date: 'Jul 14, 2025',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2du1dgqHBHcLxb5PsudbBlWSEyR9fiRzhNRy601aNrWjmab_xrL6K2-wUmIcFAhTbjMaszQ3IfwLXLjawUV7nuJaHXNQFQsCN67TKr9gpY6tdT9jcGuYdkstfQbhPPO2eAWHpBjCQcwHT1SO0SXwrudfW1t-X8Ip0Py6ewUDJNM_el30JDw-3Y5LqYi6BI5mYHbaapdQKS4wq4vQWH5J_T96vaDumzf8xUlp9XrV8FT6hCED_GjC1_EHg0B58edz2Oa5S-5SuPaOf',
    photos: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2du1dgqHBHcLxb5PsudbBlWSEyR9fiRzhNRy601aNrWjmab_xrL6K2-wUmIcFAhTbjMaszQ3IfwLXLjawUV7nuJaHXNQFQsCN67TKr9gpY6tdT9jcGuYdkstfQbhPPO2eAWHpBjCQcwHT1SO0SXwrudfW1t-X8Ip0Py6ewUDJNM_el30JDw-3Y5LqYi6BI5mYHbaapdQKS4wq4vQWH5J_T96vaDumzf8xUlp9XrV8FT6hCED_GjC1_EHg0B58edz2Oa5S-5SuPaOf',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIPFBtktFRp5ggKplo55T1O5mTVMB7QAs-utP3ZRGePWw3bkKMuvn4o-zQpYlVyZ_N6D8Y7HdBOYt0M53fSxrxe-UqLy_aCIkhnGHG-bEfHf7aIrUbK9V4bmfq4-SMdL9wQ0izhi7KJNJ16uZMkIR6mLEQPlVxLt3NVCU09aHkamoAxoSHN_GQPlOZQkwXpVV2ResDvRtm7Jv3Dvv4Wu-VHKmMloxF8jAToyui2nPpAdwau81L58BfELznynAPjBxiGTaBzFW-QtFC'
    ]
  },
  {
    id: 'alb-3',
    title: 'Q3 Town Hall',
    photoCount: 95,
    date: 'Sept 22, 2025',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlvbppL35P4KoqhV91tJUOuyT2Xa9vWDXd8WlKRE1eZSBOKlqQJzk1TFP8eaRL55QkG3zahaPzG8LATSSNjKMcaJ35KeGcUsAjNt4oEkeCuf4h_IFbiasR1NmxFr1xfOJCSjCiAqEynX-NJvpuCeRdfwdYoWJOBx8Uh7wJ4DqvueClA00VENQWu2lBIlMFDuuYhpuzmWZQzH8QJtZJ27g3I0NRJ86MUli_S5Lke6bxkNaajZ-A28Gcdl7q49GRv3X-WEP7-c1Fux46',
    photos: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAlvbppL35P4KoqhV91tJUOuyT2Xa9vWDXd8WlKRE1eZSBOKlqQJzk1TFP8eaRL55QkG3zahaPzG8LATSSNjKMcaJ35KeGcUsAjNt4oEkeCuf4h_IFbiasR1NmxFr1xfOJCSjCiAqEynX-NJvpuCeRdfwdYoWJOBx8Uh7wJ4DqvueClA00VENQWu2lBIlMFDuuYhpuzmWZQzH8QJtZJ27g3I0NRJ86MUli_S5Lke6bxkNaajZ-A28Gcdl7q49GRv3X-WEP7-c1Fux46',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNj7hg1eSMZcOOZFc0x2Zut6MdkQXh_17gLoyZ1MgZkVTIQ3C--N3IgfNtrII8go8n_FIkTK6KKZfb8Wtwy1IpkSZ4zOvCLr7HzbYuWBoTzq0C-jix6Lk9qD4SHJzOlMCRirhfbCDJKwUGcmt8p3HRFEdV4TsYW3X7LpXy7DdCo3nVCB6Nvmrd40axUkZL9w7v7xwUfVtoQNrE8qTzqfMRUnWqchidFumwDd5malNfs08fmS2FHtaApaTT7WqIS5Jy2NF1SlK5__9N'
    ]
  },
  {
    id: 'alb-4',
    title: 'Design Sprint Week',
    photoCount: 142,
    date: 'Aug 05, 2025',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNj7hg1eSMZcOOZFc0x2Zut6MdkQXh_17gLoyZ1MgZkVTIQ3C--N3IgfNtrII8go8n_FIkTK6KKZfb8Wtwy1IpkSZ4zOvCLr7HzbYuWBoTzq0C-jix6Lk9qD4SHJzOlMCRirhfbCDJKwUGcmt8p3HRFEdV4TsYW3X7LpXy7DdCo3nVCB6Nvmrd40axUkZL9w7v7xwUfVtoQNrE8qTzqfMRUnWqchidFumwDd5malNfs08fmS2FHtaApaTT7WqIS5Jy2NF1SlK5__9N',
    photos: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNj7hg1eSMZcOOZFc0x2Zut6MdkQXh_17gLoyZ1MgZkVTIQ3C--N3IgfNtrII8go8n_FIkTK6KKZfb8Wtwy1IpkSZ4zOvCLr7HzbYuWBoTzq0C-jix6Lk9qD4SHJzOlMCRirhfbCDJKwUGcmt8p3HRFEdV4TsYW3X7LpXy7DdCo3nVCB6Nvmrd40axUkZL9w7v7xwUfVtoQNrE8qTzqfMRUnWqchidFumwDd5malNfs08fmS2FHtaApaTT7WqIS5Jy2NF1SlK5__9N'
    ]
  }
];

export const videos: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'CEO Address: The Next Horizon',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc6qnE4P7Fnui6F1ilpLHoevWuPdPx2xA0noQ-MzyVE9pQK5DZPLGMoALTE_n-zqc5_9PUfgMK_4rxGsOhjU9-yLAtnw9gMF0HQ2WI6Q7hFvq0Q8YlNGnEHuD7NNenUx9y5qxnv_li8WPYZse1-XhbS8ZNhHWjGn0-unpDlqRmHQBXjoa0GXIbcmIjXvlzjRq2JN3W01aNkpOuYaK9xhGyPs7g5v7WDuCDdnPmAjWwsf1qIiWBUSqYmnCQTkUkK_ClS6RmoEwxtK1M',
    duration: '14:20',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'vid-2',
    title: 'Pulse Product Launch Showcase',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgFR2E3oybNxp0Ax4JSrTDhOVxdDyfyE9L9-S3vxOUOO2dpI58TnY8HDDkHWeYrpBOd1WDfnj_3Cf8crRhqse-dfuDXftgmwcPfl7DiwNdiLPKSlPJ1mM3_CBUHlxPzTYKmyHgUfDdzLBHfGcssBd1-_0fpD8mdMF7D0hcB4IrCIDGIPR5u3uVldbxCUwKy9cfPxF3t51FAyOhE6Q5MQCRaWL3pIfub3sqMu4mLfTRW5T4-2EZahNHNKGNY175JE3MWyceF2oMkFps',
    duration: '08:45',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'vid-3',
    title: 'December Celebration Montage',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2sOhNWvtN2m0LRACJ4Y0pz4hzCtZX4-YzR_3QCIFpFOYd8zTzHSiSfnosdMDrMAPx5QJhfst-Cf0srfzwxRCO8HlUgsUhdY_qIvvQG4R-6xia3RYpdBca7dOnZ33MJ8IenQdw61KARSOvbg4NT7wDbjD92F1OnZ5uDk4hIvFBg-JBnrw96jKaU2-e-fhfRM2_7RfwXtw6C_hdkoBCn6yAUjWzQPHcTnNo8JyiepI5RexOL0RLigYUgw1ar4S5girOx6SSfQqVcStg',
    duration: '03:15',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  }
];

export const polaroids = [
  { id: 'pol-1', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUyRvA9Lt-w6E-DZ8PInIDC84xWtECLg98Eb-MdbYy7yI4cqN0O42HOiLli0Yl0t1qmZppo-QckshpGxfVBr989FUV2_qQxuEUrpBvQKs4hEvnHmsneTxynhOmxzyR5ccUc-o-AFkx8St4ihZ8Ozp1nZqdlMIMhJa6Mzjyt2QOYvIBFdbIPt6-7wd4tvoon9IpFYmGpM_VTNd0Dl1Pqt0aPpyjOJAHqEkxcw0zeBet9RjeXN9D8mDvT5qT5zRNLMThijCUG44IWa-_', caption: 'Best pizza Friday yet! 🍕' },
  { id: 'pol-2', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxy7wB_hyQILAEpzznbNxVe-Q9iXRrQW2gBoAmJ0xchWhOmoGaMqXH24xAv0ohI8Pc-gsC5C7ZOslinDBJNZmAWVzSnhTvqKYmcZcV3gbL8uwzxrjNDW51QPoIqG9RFndVs7lz_--aB6PdZSGGfnknnLELWnMYS1_kSHcjnDLIZcwpaKoWemNOsyq_IiG42ONJEcqjr6OoZ1wUepVzk9uIRL9urjh3iY7MHH5OdXXX02fb6XQ1veRcHHJRpSO23STCTOt_YlXSegoO', caption: 'Morning coffee crew ☕️' },
  { id: 'pol-3', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhVoqn-z1QZfiBqnLSyn41UjYy8wDXw6bSLgXGrzA25jbEGjWvN_-bblwspy9YFUsUFf1jCgr4VphaQWl6zRuKStJNbqQaNejiovJTLIqCPLgrRoCIFwGeuq_QZn2KLKLg4hEcgcl16FmWTBE1-JQAIfWLlALZDo8kachlegCSZAfw1J9RFq09HV94y0Vnvox-Hp5kGxvylunx6w8DGRvsM0PW8K02ktunjcgdpC4vEoyYDYXZwQdOoMFxtXWCaHa94N2mvrgq72ZP', caption: 'New intern is a bit... hairy 🐶' },
  { id: 'pol-4', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXSig8hiRIAtni1M1XqJvL731Kfbr3q-qrUauusXQrp-pnXWuU3QQI61dN6oe_A9UAROyEsY46yzTDsmrUzTwTA1bEo3SGEnKatrXmFolt1rhuqX5sLj8gZcmjx8AXGUVhvVjS4ffOgC8l4SRCOm46RoGm3bxyoHToSQEWOE-7F0IxQgN3HYJmdDCQGa_DMCjgG_r0NHYLcjdNqhmYxpaR7L0_agHeJgALskdinBP-qYP_fOcUuIgyqMxvDa63y04IIPcLMA5GffgD', caption: 'Project Alpha is DONE! 🚀' }
];
