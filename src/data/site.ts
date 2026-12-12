export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email';
};

export const profile = {
  name: 'Md. Fahim Bin Imam Nahid',
  shortName: 'Nahid',
  brand: 'NAHID',
  title: 'Software Engineer',
  email: 'fahimbinimam@gmail.com',
  location: 'Bangladesh',
  locationDetail: 'Dhaka, Bangladesh',
  positioning:
    'Computer Science and Engineering graduate with experience in backend development, enterprise software, full-stack applications and machine learning.',
  interests: 'Backend and full-stack engineering, system design and project management.',
} as const;

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Education', href: '#education' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
] as const;

export const socialLinks: readonly SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@Nahidworld',
    href: 'https://github.com/Nahidworld',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'in/fahimbinimam',
    href: 'https://linkedin.com/in/fahimbinimam',
    icon: 'linkedin',
  },
  {
    label: 'Email',
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: 'email',
  },
];

export const resumePath = 'resume/Resume-of-Md-Fahim-Bin-Imam-Nahid.pdf';

export const education = {
  degree: 'B.Sc. in Computer Science and Engineering',
  institution: 'American International University-Bangladesh (AIUB)',
  years: '2022–2025',
  cgpa: '3.82 / 4.00',
  summary:
    'Computer Science and Engineering graduate with a strong academic record and a foundation in software engineering, databases and machine learning.',
} as const;
