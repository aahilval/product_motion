import { pmAsset } from '@/lib/pm-site';

export interface Alumni {
  name: string;
  company: string;
  role: string;
  graduation_year: number;
  email: string;
  phone: string;
  linkedin_url: string;
  cohort: string;
  /** Headshot from product-motion.com or external URL */
  photo_url?: string;
}

export interface MentorResource {
  title: string;
  type: 'doc' | 'sheet' | 'pdf' | 'link' | 'notion';
  url: string;
  description: string;
}

export interface Mentor {
  name: string;
  title: string;
  company: string;
  linkedin_url: string;
  resources: MentorResource[];
}

export interface InterviewEntry {
  company: string;
  role: string;
  round: string;
  type: 'Behavioral' | 'Product Sense' | 'Estimation' | 'Technical' | 'Case';
  question: string;
  tips: string;
  submitted_by: string;
  date: string;
}

export interface Project {
  id?: string;
  title: string;
  member_name: string;
  cohort: string;
  description: string;
  tags: string[];
  cover_image_url: string;
  link: string;
  date_added: string;
  /** Set when using Supabase; submissions start as pending until an admin approves. */
  approval_status?: 'pending' | 'approved' | 'rejected';
}

/** Same resource stack for every mentor profile (member portal spec). */
function mentorToolkit(): MentorResource[] {
  return [
    {
      title: 'Networking Tracker',
      type: 'sheet',
      url: '#',
      description:
        'Track networking outreach, follow-ups, and coffee chats in one place.',
    },
    {
      title: 'Microsoft First Round Prep',
      type: 'doc',
      url: '#',
      description:
        'Notes and frameworks for Microsoft PM first-round interviews.',
    },
    {
      title: 'Product Sense Handouts',
      type: 'pdf',
      url: '#',
      description:
        'Teardown examples, metrics, and structure for product sense.',
    },
    {
      title: 'Storybank',
      type: 'notion',
      url: '#',
      description:
        'Behavioral stories organized by theme (leadership, conflict, impact).',
    },
  ];
}

export const mentorsData: Mentor[] = [
  {
    name: 'Sarah Kim',
    title: 'Senior PM at Google',
    company: 'Google',
    linkedin_url: 'https://www.linkedin.com/in/',
    resources: mentorToolkit(),
  },
  {
    name: 'James Chen',
    title: 'Product Lead at Capital One',
    company: 'Capital One',
    linkedin_url: 'https://www.linkedin.com/in/',
    resources: mentorToolkit(),
  },
  {
    name: 'Anika Patel',
    title: 'PM at Microsoft',
    company: 'Microsoft',
    linkedin_url: 'https://www.linkedin.com/in/',
    resources: mentorToolkit(),
  },
  {
    name: 'Michael Torres',
    title: 'Group PM at Ford',
    company: 'Ford',
    linkedin_url: 'https://www.linkedin.com/in/',
    resources: mentorToolkit(),
  },
];

/**
 * Alumni directory: company groupings + real emails / LinkedIns / photos from
 * https://www.product-motion.com/our-team where available. Phone numbers are
 * placeholders — replace in Supabase Table Editor when you publish real contacts.
 */
export const alumniData: Alumni[] = [
  {
    name: 'Jerusha Manoj',
    company: 'Google',
    role: 'Associate Product Manager',
    graduation_year: 2025,
    email: 'jerusham@umich.edu',
    phone: '(734) 764-2101',
    linkedin_url: 'https://www.linkedin.com/in/jerusha-manoj-ba830023b/',
    cohort: 'Fall 2024',
    photo_url: pmAsset('images/JerushaM.jpg'),
  },
  {
    name: 'Naman Jain',
    company: 'Google',
    role: 'Product Manager Intern',
    graduation_year: 2025,
    email: 'jainaman@umich.edu',
    phone: '(734) 764-2102',
    linkedin_url: 'https://www.linkedin.com/in/naman-jain04',
    cohort: 'Winter 2025',
    photo_url: pmAsset('images/NamanJ.jpg'),
  },
  {
    name: 'Katie Lee',
    company: 'Google',
    role: 'Associate Product Manager',
    graduation_year: 2025,
    email: 'leekatie@umich.edu',
    phone: '(734) 764-2103',
    linkedin_url: 'https://www.linkedin.com/in/ktjlee',
    cohort: 'Fall 2024',
    photo_url: pmAsset('images/KatieL.jpg'),
  },
  {
    name: 'Anushka Patel',
    company: 'Microsoft',
    role: 'Program Manager',
    graduation_year: 2023,
    email: 'apatel@umich.edu',
    phone: '(734) 764-2201',
    linkedin_url: 'https://www.linkedin.com/in/',
    cohort: 'Fall 2023',
  },
  {
    name: 'Noor Shah',
    company: 'Microsoft',
    role: 'Product Manager',
    graduation_year: 2025,
    email: 'noorshah@umich.edu',
    phone: '(734) 764-2202',
    linkedin_url: 'https://www.linkedin.com/in/noor-u-shah',
    cohort: 'Fall 2024',
    photo_url: pmAsset('images/NoorS.JPG'),
  },
  {
    name: 'Duli Kim',
    company: 'Microsoft',
    role: 'Product Manager',
    graduation_year: 2025,
    email: 'Duli@umich.edu',
    phone: '(734) 764-2203',
    linkedin_url: 'https://www.linkedin.com/in/duli-kim',
    cohort: 'Fall 2024',
    photo_url: pmAsset('images/DuliK.png'),
  },
  {
    name: 'Selay Erturk',
    company: 'Capital One',
    role: 'Product Analyst',
    graduation_year: 2026,
    email: 'selay@umich.edu',
    phone: '(734) 764-2301',
    linkedin_url: 'https://www.linkedin.com/in/selayerturk',
    cohort: 'Winter 2025',
    photo_url: pmAsset('images/SelayE.jpg'),
  },
  {
    name: 'Pat Socha',
    company: 'Capital One',
    role: 'Senior Product Analyst',
    graduation_year: 2025,
    email: 'patsocha@umich.edu',
    phone: '(734) 764-2302',
    linkedin_url:
      'https://www.linkedin.com/in/patrick-socha',
    cohort: 'Fall 2024',
    photo_url: pmAsset('images/PatS.jpeg'),
  },
  {
    name: 'Leon Wang',
    company: 'Ford',
    role: 'Digital Product Manager',
    graduation_year: 2026,
    email: 'wangleon@umich.edu',
    phone: '(734) 764-2401',
    linkedin_url: 'https://www.linkedin.com/in/leonwang3/',
    cohort: 'Winter 2025',
    photo_url: pmAsset('images/LeonW.jpg'),
  },
  {
    name: 'Neelu Jaberi',
    company: 'Meta',
    role: 'Product Manager',
    graduation_year: 2025,
    email: 'jaberin@umich.edu',
    phone: '(734) 764-2501',
    linkedin_url: 'https://www.linkedin.com/in/neelufarjaberi',
    cohort: 'Winter 2025',
    photo_url: pmAsset('images/NeeluJ.jpeg'),
  },
  {
    name: 'Sanika Kothari',
    company: 'Datadog',
    role: 'Product Manager',
    graduation_year: 2026,
    email: 'sanikako@umich.edu',
    phone: '(734) 764-2601',
    linkedin_url: 'https://www.linkedin.com/in/sanika-kothari/',
    cohort: 'Fall 2025',
    photo_url: pmAsset('images/SanikaK.jpg'),
  },
];

export const generalResources = {
  'Resume & Ross': [
    {
      title: 'Ross template',
      type: 'doc' as const,
      url: '#',
      description: 'Ross School of Business resume template for PM recruiting.',
    },
    {
      title: 'Successful applications to Ross',
      type: 'pdf' as const,
      url: '#',
      description: 'Examples of strong Ross application essays and structure.',
    },
    {
      title: 'Ross CDO resume tips',
      type: 'link' as const,
      url: '#',
      description: 'Career Development Office formatting and content guidance.',
    },
    {
      title: "Jake's resume",
      type: 'pdf' as const,
      url: '#',
      description: 'Example resume that cleared multiple PM internship screens.',
    },
    {
      title: 'Cover letter templates',
      type: 'doc' as const,
      url: '#',
      description: 'Cover letter shells tailored for APM and PM internships.',
    },
  ],
  Networking: [
    {
      title: 'Networking outreach templates',
      type: 'doc' as const,
      url: '#',
      description:
        'Cold email and LinkedIn DM templates for informational interviews.',
    },
  ],
  'Interview Prep': [
    {
      title: '2026 Interview Bank',
      type: 'sheet' as const,
      url: '#',
      description:
        'Community-updated question bank — add a row after every interview.',
    },
  ],
};

export const interviewBankData: InterviewEntry[] = [
  {
    company: 'Google',
    role: 'APM Intern',
    round: 'First Round',
    type: 'Product Sense',
    question: 'How would you improve Google Maps for college students?',
    tips: 'Focus on a specific user pain point and structure your answer with frameworks.',
    submitted_by: 'Anonymous',
    date: '2026-02-15',
  },
  {
    company: 'Microsoft',
    role: 'PM Intern',
    round: 'Final',
    type: 'Behavioral',
    question: 'Tell me about a time you had to influence without authority.',
    tips: 'Use STAR format. Be specific about the outcome.',
    submitted_by: 'Naman J.',
    date: '2026-03-01',
  },
  {
    company: 'Capital One',
    role: 'Product Analyst',
    round: 'First Round',
    type: 'Case',
    question:
      'Capital One wants to launch a feature for Gen Z. What would you build?',
    tips: 'Start with user research, define the problem, then propose solutions.',
    submitted_by: 'Selay E.',
    date: '2026-01-20',
  },
  {
    company: 'Ford',
    role: 'Digital PM Intern',
    round: 'First Round',
    type: 'Estimation',
    question: 'How many EV charging stations does the US need by 2030?',
    tips: 'Break it down: number of EVs, average usage, capacity per station.',
    submitted_by: 'Anonymous',
    date: '2026-02-28',
  },
];

/** Start empty — members submit builds through the portal. */
export const projectsData: Project[] = [];

export const cohortOptions = [
  'Fall 2024',
  'Winter 2025',
  'Fall 2025',
  'Winter 2026',
  'Fall 2026',
];
export const tagOptions = [
  'Mobile',
  'B2C',
  'B2B',
  'FinTech',
  'EdTech',
  'Dashboard',
  'UX Research',
  'Marketplace',
  'Web App',
  'Algorithm',
  'AI/ML',
  'Transportation',
  'Healthcare',
];
