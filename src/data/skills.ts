export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    label: 'Programming',
    items: ['Java', 'Python', 'C', 'C++', 'C#'],
  },
  {
    label: 'Backend',
    items: ['Spring Boot', 'Node.js', 'ASP.NET'],
  },
  {
    label: 'Frontend',
    items: ['Next.js', 'Tailwind CSS'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server'],
  },
  {
    label: 'Machine Learning',
    items: ['Scikit-learn', 'TensorFlow', 'Keras'],
  },
];
