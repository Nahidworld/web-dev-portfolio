export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  technologies: readonly string[];
  links: readonly ProjectLink[];
  cover: {
    label: string;
    title: string;
    metric?: string;
  };
  featured?: boolean;
};

export const projects: readonly Project[] = [
  {
    id: 'gi-disease-classification',
    index: '01',
    category: 'Research / Machine Learning',
    title: 'Enhanced Gastrointestinal Disease Classification using Deep Learning',
    summary:
      'An attention-enhanced CNN ensemble for classifying gastrointestinal diseases from endoscopic images, combining transfer learning with feature fusion and test-time optimization.',
    highlights: [
      'CBAM attention with EfficientNetB3, DenseNet121 and InceptionV3.',
      'Feature fusion and texture extraction.',
      'Test-Time Augmentation and Stochastic Weight Averaging.',
    ],
    technologies: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB3', 'DenseNet121', 'InceptionV3'],
    links: [
      {
        label: 'Kaggle source',
        href: 'https://www.kaggle.com/code/mdfahimbinimamnahid/multi-backbone-gi-classification-tta',
      },
    ],
    cover: {
      label: 'Computer vision · Kvasir V2',
      title: 'Multi-backbone attention ensemble',
      metric: '97.00% accuracy',
    },
    featured: true,
  },
  {
    id: 'catering-service-management',
    index: '02',
    category: 'Full-stack Application',
    title: 'Catering Service Management System',
    summary:
      'A responsive catering platform with menu management, role-aware user flows and JWT-based authentication across a Next.js and NestJS application.',
    highlights: [
      'Responsive Next.js interface for menu management.',
      'JWT authentication and authorization.',
      'REST API integration with NestJS.',
    ],
    technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'JavaScript', 'JWT'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/Nahidworld/Culinary' }],
    cover: {
      label: 'Full-stack · Web',
      title: 'Menus, roles and secure access',
    },
  },
  {
    id: 'library-management-system',
    index: '03',
    category: 'Backend Engineering',
    title: 'Library Management System',
    summary:
      'A modular Spring Boot backend for library operations, with role-based access control and PostgreSQL-backed REST APIs.',
    highlights: [
      'Book, user, borrowing, booking and review management.',
      'REST APIs with role-based access control.',
      'Modular services for maintainability.',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/Nahidworld/lms-backened-23' },
    ],
    cover: {
      label: 'Backend · Spring Boot',
      title: 'Library operations, end to end',
    },
  },
  {
    id: 'bitcoin-price-prediction',
    index: '04',
    category: 'Machine Learning',
    title: 'Bitcoin Price Prediction using Machine Learning',
    summary:
      'A Python machine learning project exploring historical cryptocurrency data through preprocessing, regression models and performance visualization.',
    highlights: [
      'Data preprocessing and feature analysis with Pandas and NumPy.',
      'Regression models for price forecasting.',
      'Model and market trend visualization with Matplotlib.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/Nahidworld/Machine-Learning' }],
    cover: {
      label: 'Machine Learning · Python',
      title: 'Forecasting from historical data',
    },
  },
];
