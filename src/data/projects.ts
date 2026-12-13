import cockroachTable from '../assets/projects/cockroach-poker-table.webp';
import miniCompiler from '../assets/projects/mini-compiler-1.webp';

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectCover = {
  label: string;
  title: string;
  metric?: string;
};

type ProjectBase = {
  id: string;
  category: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  technologies: readonly string[];
  links: readonly ProjectLink[];
  image?: ProjectImage;
  year?: string;
};

export type FeaturedProject = ProjectBase & {
  featured: true;
  cover: ProjectCover;
};

export type AdditionalProject = ProjectBase & {
  featured?: false;
  cover?: never;
};

export type Project = FeaturedProject | AdditionalProject;

export const projects: readonly Project[] = [
  {
    id: 'cockroach-poker',
    category: 'Full-stack Application',
    title: 'Cockroach Poker',
    summary:
      'A real-time multiplayer web version of the Cockroach Poker bluffing card game, with a Spring Boot game server and a React client connected over WebSocket.',
    highlights: [
      'Multiplayer rooms for 2–6 players with 64 cards across 8 creature types.',
      'Server-authoritative game rules over STOMP WebSocket, with REST for room management.',
      'Reconnect grace period, room limits and in-memory room lifecycle.',
    ],
    technologies: ['Java 21', 'Spring Boot 4', 'WebSocket/STOMP', 'React 18', 'Vite'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/Nahidworld/CockroachPoker' }],
    image: {
      src: cockroachTable,
      alt: 'Cockroach Poker game table showing two players, the room code and a hand of cards.',
      width: 1200,
      height: 750,
    },
    cover: {
      label: 'Full-stack · Real-time',
      title: 'Multiplayer bluffing game',
      metric: '2–6 players',
    },
    featured: true,
    year: '2026',
  },
  {
    id: 'gi-disease-classification',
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
    featured: true,
  },
  {
    id: 'library-management-system',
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
    featured: true,
  },
  {
    id: 'task-management-api-dotnet',
    category: 'Backend Engineering',
    title: 'Task Management API',
    summary:
      'A layered REST API for managing users, projects and tasks, built with ASP.NET Web API 2, Entity Framework and Unity dependency injection.',
    highlights: [
      'Three-layer architecture across the Web API, business logic and data access.',
      'CRUD endpoints for users, projects and tasks with DTO contracts.',
      'Entity Framework Code First migrations and a sample SQL Server database.',
    ],
    technologies: ['C#', 'ASP.NET Web API 2', 'Entity Framework 6', 'Unity', 'SQL Server'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/Nahidworld/Task-Management' },
    ],
    cover: {
      label: 'Backend · ASP.NET',
      title: 'Users, projects and tasks',
      metric: '3-layer architecture',
    },
    featured: true,
    year: '2026',
  },
  {
    id: 'bitcoin-price-prediction',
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
  },
  {
    id: 'task-management-system',
    category: 'Backend Engineering',
    title: 'Task Management System',
    summary:
      'A Spring Boot task tracking API with task lists, priorities, due dates and statuses, built with a layered controller, service and repository design.',
    highlights: [
      'CRUD task lists and tasks with priorities, due dates and statuses.',
      'Spring Data JPA persistence backed by PostgreSQL.',
      'Validation, global error handling and Swagger UI documentation.',
    ],
    technologies: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'PostgreSQL', 'OpenAPI'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/Nahidworld/Task_Management' },
    ],
    year: '2025',
  },
  {
    id: 'mini-compiler-design',
    category: 'Systems Programming',
    title: 'Mini Compiler Design',
    summary:
      'A C++ lexical analyzer that reads source files and classifies tokens including keywords, headers, identifiers, operators and constants.',
    highlights: [
      'Classifies keywords, preprocessor headers, identifiers, operators, punctuation and constants.',
      'Reads tokens from source files and reports invalid identifiers.',
    ],
    technologies: ['C++'],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/Nahidworld/Mini-Compiler-Design',
      },
    ],
    image: {
      src: miniCompiler,
      alt: 'Mini Compiler lexical analyzer output showing classified tokens in a terminal window.',
      width: 1200,
      height: 674,
    },
    year: '2025',
  },
];
