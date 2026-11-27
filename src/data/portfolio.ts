export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  repo?: string;
  tech: string[];
}

export interface Resource {
  title: string;
  icon: string;
  summary: string;
  link: string;
}

export const basicInfo = {
  name: 'Kane Salazar',
  tagline: 'Full-stack student developer who ships: React, Rails, Flask and Docker.',
  bio: "I'm a career-changer from the professional kitchen, with years of experience as a cook and sous chef. I'm now studying Full-Stack Web Development at Red River College Polytech in Winnipeg. The discipline of a busy kitchen carries over to code: clear process, working under pressure, and shipping something people can use. I've built a React and TypeScript component library, Rails and Flask apps, and Docker and GitHub Actions pipelines that test and deploy my work.",
  email: 'Kaneaxsyssalazar@gmail.com',
  github: 'https://github.com/kaneaxsyssalazar-design',
  linkedin: 'https://www.linkedin.com/in/kane-salazar/',
  heroImage: '/images/hero.png',
};

export const projects: Project[] = [
  {
    title: 'UI Component Library',
    description:
      'A reusable React and TypeScript component library with Storybook docs, Jest tests, and a CI pipeline that checks every commit.',
    image: '/images/ui-library.png',
    link: 'https://github.com/kaneaxsyssalazar-design/Assignment-13',
    tech: ['React', 'TypeScript', 'styled-components', 'Storybook', 'Jest', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'FoodHub',
    description:
      'A food blog community where users register, log in, post recipes, organize them into categories and comment, protected by a custom captcha.',
    image: '/images/foodhub.png',
    link: 'https://foodhub.ifree.page/?i=1',
    repo: 'https://github.com/kaneaxsyssalazar-design/Foodhub',
    tech: ['PHP', 'MySQL', 'CSS'],
  },
  {
    title: "Friend's Portfolio",
    description: 'A personal portfolio website designed and built for a friend.',
    image: '/images/friend-portfolio.png',
    link: 'https://kyoujimori.netlify.app/',
    tech: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
  },
  {
    title: 'We inn Peg',
    description:
      'A full e-commerce shop with product pages, a session cart, accounts, an admin panel, taxes by province and Stripe test payments.',
    image: '/images/weinnpeg.png',
    link: 'https://github.com/kaneaxsyssalazar-design/weinnpeg',
    tech: ['Ruby on Rails', 'Bootstrap', 'SCSS', 'Devise', 'Stripe', 'SQLite'],
  },
  {
    title: 'EventCam',
    description:
      'A disposable-camera app for events. Guests join with a code and get a limited number of photos, which stay hidden until the planner reveals them.',
    image: '/images/eventcam.png',
    link: 'https://github.com/kaneaxsyssalazar-design/Eventcam',
    tech: ['React Native', 'Expo', 'React', 'Vite', 'Supabase', 'SQL'],
  },
];

export const skills = {
  description:
    'I build full-stack web applications and care about clean, tested code that is easy to deploy.',
  languages: [
    'Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL', 'PHP',
    'React.js', 'Ruby on Rails', 'Flask',
  ],
  tools: [
    'Git', 'GitHub', 'GitHub Actions', 'Docker', 'VS Code', 'Storybook', 'Jest',
    'Agile & Waterfall', 'Project Management',
  ],
};

export const resources: Resource[] = [
  {
    title: 'MDN Web Docs',
    icon: '📘',
    summary: 'The reference for HTML, CSS and JavaScript.',
    link: 'https://developer.mozilla.org',
  },
  {
    title: 'React Docs',
    icon: '⚛️',
    summary: 'The official guide to components, hooks and patterns.',
    link: 'https://react.dev',
  },
  {
    title: 'TypeScript Handbook',
    icon: '🔷',
    summary: 'Types explained from the basics to advanced.',
    link: 'https://www.typescriptlang.org/docs/',
  },
  {
    title: 'Docker Docs',
    icon: '🐳',
    summary: 'Guides on Dockerfiles, images and containers.',
    link: 'https://docs.docker.com',
  },
  {
    title: 'GitHub Actions Docs',
    icon: '⚙️',
    summary: 'How to build CI/CD workflows for testing and deploying.',
    link: 'https://docs.github.com/actions',
  },
];

export const devSetup = {
  vscode: {
    theme: 'Dark 2026 (Default Dark)',
    fontSize: 14,
    autoSave: 'onFocusChange',
    extensions: [
      'Auto Close Tag', 'Auto Rename Tag', 'Bracket Pair Colorizer 3',
      'Container Tools', 'DB Viewer', 'endwise', 'Error Lens', 'Jupyter',
      'Live Server', 'Prettier', 'Pylance', 'Python', 'Python Debugger',
      'Rainbow CSV', 'Ruby LSP', 'Ruby Solargraph', 'SQLite', 'vscode-gemfile', 'WSL',
    ],
  },
  terminal: {
    name: 'PowerShell',
    notes: 'Used inside the VS Code integrated terminal for git, npm and Docker commands.',
  },
  font: {
    name: 'Consolas',
    fallback: "'Courier New', monospace",
  },
};
export const journey = [
  { years: '2015–2022', what: 'Line cook to sous chef in Winnipeg kitchens' },
  { years: '2026–2027', what: 'Full-Stack Web Developer diploma, RRC Polytech' },
];