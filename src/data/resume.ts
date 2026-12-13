// ─────────────────────────────────────────────────────────────
// Resume data — single source of truth for the /resume page.
// Update your stats/links here and the resume stays in sync.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Rowan Mostafa',
  title: 'Full-Stack Developer',
  email: 'rowan.mostafa2005@gmail.com',
  location: 'Maadi, Cairo, Egypt',
  github: 'https://github.com/ronymostafa2005',
  linkedin: 'https://www.linkedin.com/in/rowan-mostafa-547038302/',
  summary:
    'Full-Stack Developer with 3+ years of professional experience building web applications, dashboards and cross-platform mobile apps. Strong front-end core in React.js, Next.js, TypeScript and React Native. On the back end, builds REST APIs with ASP.NET Core (.NET 9, Entity Framework Core, SQL Server) and Node.js (Express, MongoDB), including JWT/OAuth authentication and role-based access. Delivers bilingual Arabic (RTL) / English products and works closely with designers and back-end teams in Agile environments.',
};

export const skillGroups = [
  {
    title: 'Front-End',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'TanStack Query', 'Tailwind CSS', 'Material-UI', 'Framer Motion', 'Three.js'],
  },
  {
    title: 'Mobile',
    items: ['React Native'],
  },
  {
    title: 'Back-End',
    items: ['ASP.NET Core (.NET 9, C#)', 'Entity Framework Core', 'MediatR', 'FluentValidation', 'Node.js', 'Express.js', 'REST APIs', 'JWT & OAuth'],
  },
  {
    title: 'Data & Tools',
    items: ['SQL Server', 'MongoDB', 'MySQL', 'PostgreSQL', 'Sanity CMS', 'xUnit', 'Git & GitHub', 'Vercel'],
  },
];

export const experience = [
  {
    company: 'Vision Creation',
    position: 'Full-Stack Developer',
    period: 'Nov 2026 — Present',
    location: 'Maadi, Cairo · Full-time',
    bullets: [
      'Build and maintain full-stack web applications with React.js, Next.js and TypeScript on the front end and Node.js services on the back end.',
      'Turn requirements into software designs, REST API integrations and reusable, typed UI components.',
    ],
  },
  {
    company: 'Blink',
    position: 'Full-Stack Developer',
    period: 'Nov 2026 — Present',
    location: 'Remote · Part-time',
    bullets: [
      'Develop full-stack features for web applications with React.js, Next.js and TypeScript.',
      'Work with a distributed team on API integration, code reviews and releases.',
    ],
  },
  {
    company: 'GoStack Solutions',
    position: 'Front-End Developer',
    period: 'Jul 2026 — Nov 2026',
    location: 'Cairo, Egypt · Full-time',
    bullets: [
      'Developed and maintained multi-tenant web applications, where each tenant has its own data, branding and permissions.',
      'Built cross-platform mobile applications with React Native, including an LMS for educational platforms and Nota, a legal-services app for lawyers.',
    ],
  },
  {
    company: 'Freelance',
    position: 'Full-Stack Developer',
    period: 'Mar 2025 — Nov 2026',
    location: 'Remote · clients in Egypt and Saudi Arabia',
    bullets: [
      'Demeter Green Earth API: ASP.NET Core 9 with clean architecture (Domain, Core, Service, Infrastructure, Presentation), 24 REST controllers, EF Core with SQL Server, MediatR and FluentValidation.',
      'Secured it with JWT plus Google and LinkedIn sign-in, role- and permission-based authorization and CSRF protection; added Hangfire jobs, Serilog logging, health checks, Swagger/Scalar docs and xUnit + Moq tests.',
      'Delivered client sites in Next.js and TypeScript: Boating.sa (bilingual yacht booking in Jeddah, Sanity CMS, Bókun), Demeter Green Earth, Gogi and B2B.',
    ],
  },
  {
    company: 'MDARJ',
    position: 'Front-End Developer (React.js / Next.js)',
    period: 'Jan 2025 — Nov 2026',
    location: 'Cairo, Egypt',
    bullets: [
      'Developed SaaS web applications and interactive dashboards with React.js and Next.js.',
      'Built the chat interface of an AI chatbot platform for correcting and verifying Hadiths.',
      'Built an interactive coordination web application for the Ministry of Hajj and an internal-management platform.',
      'Implemented complex UI and state management with Redux and the Context API; took part in code reviews.',
    ],
  },
  {
    company: 'Code Plus / My Code',
    position: 'Front-End Developer',
    period: 'Jan 2023 — Jan 2025',
    location: 'Remote (2023), then Cairo, Egypt',
    bullets: [
      'Built responsive React.js applications, analytics dashboards and management systems with reusable components and custom hooks.',
      'Developed validated forms (React Hook Form, Yup), data tables and charts (Chart.js, Recharts).',
      'Optimized API calls and load times with lazy loading and code splitting.',
    ],
  },
  {
    company: 'Startup / Packing',
    position: 'Front-End Developer',
    period: 'Jan 2022 — Jan 2023',
    location: 'Cairo, Egypt',
    bullets: [
      'Created a full e-commerce platform for packaging products and sweets: catalogue, cart, checkout and payment gateway.',
      'Developed inventory management with stock alerts and notifications.',
    ],
  },
];

export const projects = [
  {
    name: 'Demeter Green Earth — Website & API',
    tech: 'Next.js · TypeScript · ASP.NET Core 9 · EF Core · SQL Server',
    link: 'https://green-earth-lemon.vercel.app/',
    note: 'Corporate site plus a clean-architecture API with JWT/OAuth sign-in, role-based access and xUnit tests.',
  },
  {
    name: 'Boating.sa — Yacht Booking',
    tech: 'Next.js · TypeScript · Sanity CMS · next-intl · Bókun',
    link: '#',
    note: 'Bilingual Arabic (RTL) / English booking platform for boat trips in Jeddah.',
  },
  {
    name: 'Gogi — AI Digital Menu',
    tech: 'Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript',
    link: 'https://gogi-eight.vercel.app/',
    note: 'Mobile-first restaurant menu with AI dish recommendations and smart combos.',
  },
  {
    name: 'Devices Store (MERN)',
    tech: 'Node.js · Express · MongoDB · JWT · React 19 · Three.js',
    link: 'https://github.com/ronymostafa2005/backend--Devices-web',
    note: 'Express REST API with MongoDB and JWT auth, consumed by a React front end with 3D product views.',
  },
  {
    name: 'SERA — Islamic Platform',
    tech: 'Next.js 15 · TypeScript · Gemini API',
    link: 'https://seraanabyy.vercel.app/',
    note: 'Quran recitations, lectures and an AI assistant for checking Hadiths.',
  },
];

export const education = [
  {
    institution: 'Black Hours Academy',
    credential: 'Front-End Developer Course',
    period: 'Mar 2022 — Mar 2023',
    highlight: true,
  },
  {
    institution: 'Helwan University',
    credential: 'Bachelor of Social Work',
    period: '2014 — 2019',
    highlight: false,
  },
];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Upper Intermediate' },
];
