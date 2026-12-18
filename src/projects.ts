export interface ProjectLinks {
  live?: string;
  github?: string;
  demo?: string;
}

export interface Project {
  id: string;
  title: string;
  featured?: boolean;
  description: string;
  note?: string;
  stack: string[];
  links: ProjectLinks;
  /** Optional path under public/, e.g. '/projects/tokentrail.png'. Leave empty for a placeholder. */
  screenshot?: string;
  screenshotAlt?: string;
}

export const projects: Project[] = [
  {
    id: 'tokentrail',
    title: 'TokenTrail',
    description:
      'An LLM FinOps and Indian PII guard. Teams send their LLM calls through it to track spend by team, workflow and model in INR or USD, and stop sensitive Indian data like Aadhaar and PAN from reaching the model by blocking or masking it. Includes "Ask your spend" (English or Hinglish chat over real database data) and a cost optimizer that suggests where a cheaper model can do the job.',
    note: 'Built for my university assignment, inspired by Crystil.',
    stack: [
      'Node.js',
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Supabase (Postgres + RLS)',
      'Gemini API',
      'Vercel',
    ],
    links: {
      live: 'https://tokentrail-ebon.vercel.app/',
    },
  },
  {
    id: 'lifelink',
    title: 'LifeLink',
    description:
      'A real-time blood donation and blood bank management platform connecting donors, blood banks, hospitals, and emergency patients. Features live blood stock tracking, emergency blood requests, geolocation donor discovery, and 90-day donation eligibility verification.',
    stack: [
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
    ],
    links: {
      github: 'https://github.com/Suryansh1714/bloodbank',
    },
  },
  {
    id: 'employee-leave-management',
    title: 'Employee Leave Management System',
    description:
      'A MERN stack web application for managing employee leaves and tracking leave balances. Employees can check remaining quotas, apply for leave with overlap and balance checks, and track request status, while admins manage leave types, approve or reject requests with remarks, and monitor department-level leave metrics.',
    stack: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
    ],
    links: {
      live: 'https://leavemanagement-employee.vercel.app/',
      github: 'https://github.com/Suryansh1714/Assignment6',
    },
  },
  {
    id: 'lifelink',
    title: 'LifeLink',
    description:
      'A real-time blood donation and blood bank management platform connecting donors, blood banks, hospitals, and emergency patients. Features live blood stock tracking, emergency blood requests, geolocation donor discovery, and 90-day donation eligibility verification.',
    stack: [
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
    ],
    links: {
      github: 'https://github.com/Suryansh1714/bloodbank',
    },
  },
  {
    id: 'employee-leave-management',
    title: 'Employee Leave Management System',
    description:
      'A MERN stack web application for managing employee leaves and tracking leave balances. Employees can check remaining quotas, apply for leave with overlap and balance checks, and track request status, while admins manage leave types, approve or reject requests with remarks, and monitor department-level leave metrics.',
    stack: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
    ],
    links: {
      live: 'https://leavemanagement-employee.vercel.app/',
      github: 'https://github.com/Suryansh1714/Assignment6',
    },
  },
];
