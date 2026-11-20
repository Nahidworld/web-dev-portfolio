export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  contributions: readonly string[];
};

export const experiences: readonly Experience[] = [
  {
    role: 'Software Engineer Trainee (Java)',
    company: 'Brain Station 23 PLC',
    period: 'July 2025 – October 2025',
    location: 'Dhaka, Bangladesh',
    summary:
      'Backend engineering internship focused on Spring Boot services, fintech microservices and production issue resolution.',
    contributions: [
      'Developed backend services using Java Spring Boot and built REST APIs for a Library Management System.',
      'Contributed to fintech microservices supporting AB Bank and NCC Bank.',
      'Diagnosed and resolved 30+ production issues using Grafana and log analysis.',
      'Prepared Root Cause Analysis (RCA) reports and improved issue resolution time by approximately 30%.',
      'Collaborated in an Agile environment with daily stand-ups and sprint planning.',
    ],
  },
];

export const experienceHighlights = [
  { value: '30+', label: 'Production issues diagnosed and resolved' },
  { value: '~30%', label: 'Improvement in issue resolution time' },
] as const;
