export const profile = {
  firstName: 'Olatunde',
  middleName: 'Isaac',
  lastName: 'Adeniran',
  title: 'Senior Python Backend & Software Engineer',
  location: 'Ikorodu, Lagos, Nigeria',
  availability: 'Open to Remote',
  email: 'olatunde.adeniran@gmail.com',
  phone: '+234 812 4065 329',
  linkedin: 'https://www.linkedin.com/in/olatunde-adeniran-bb7a07394',
  github: 'https://github.com/Olatunde-Adeniran',
  githubHandle: 'github.com/Olatunde-Adeniran',
  yearsExperience: '6+',
  summary:
    'Results-driven Senior Software Engineer with over 6 years of experience specializing in Python, Django, RESTful API development, and database architectures (PostgreSQL, MariaDB). Proven track record in optimizing internal processes, building high-throughput external system integrations, and orchestrating robust CI/CD deployment pipelines. Experienced in bridging pro-code backend development with modern automation platforms (Make.com, Zapier) and low-code solutions (Retool, Airtable) to accelerate product delivery and operational efficiency. Fluent in English and my native languages, with a strong agile mindset and a proactive, problem-solving approach to scaling distributed cloud tools.',
}

export const experience = [
  {
    role: 'Lead Backend Engineer & Technical Lead',
    company: 'Tbuiz Technologies',
    period: '2023 — Present',
    location: 'Lagos, Nigeria (Remote / Hybrid)',
    current: true,
    highlights: [
      'Architected and deployed enterprise Python/Django backend systems and RESTful APIs, enabling seamless integration with external third-party services and webhooks.',
      'Engineered automated workflows using Make.com, Zapier, and Python scripts, reducing manual internal operational overhead by over 40%.',
      'Configured complex database models and optimized performance across PostgreSQL and MariaDB databases with advanced indexing and query refactoring.',
      'Implemented robust CI/CD deployment pipelines utilizing Docker, GitHub Actions, and cloud infrastructure on DigitalOcean/AWS to guarantee zero-downtime releases.',
      'Built custom internal dashboards and low-code portals using Retool and Airtable connected directly to core backend APIs for seamless operational monitoring.',
    ],
  },
  {
    role: 'Python / Django Software Engineer',
    company: 'Tech Solutions Inc.',
    period: '2021 — 2023',
    location: 'Remote',
    current: false,
    highlights: [
      'Developed scalability-focused customer portal features using Django, JavaScript, HTML5, and CSS3, serving over 20,000 active monthly users.',
      'Designed end-to-end RESTful API endpoints and webhooks for integration with CRM platforms like Close.io and automated spreadsheet synchronization via Google Sheets API.',
      'Maintained Clean Code standards and managed robust version control operations with Git in multi-developer agile teams.',
      'Implemented proactive error logging, monitoring, and automated system alerts using cloud tools and custom webhook triggers.',
    ],
  },
]

export const projects = [
  {
    index: '01',
    name: 'Automated Customer Portal & Process Engine',
    stack: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Make.com'],
    description:
      'Designed and built a unified backend engine for user onboarding, automated workflow triggers via Make.com, and real-time database synchronization with PostgreSQL.',
  },
  {
    index: '02',
    name: 'Multi-Channel CRM Integration Hub',
    stack: ['Python', 'REST APIs', 'Webhooks', 'Close.io', 'Airtable'],
    description:
      'Built bidirectional webhook integrations linking lead intake channels directly into Close.io CRM and Airtable dashboard databases.',
  },
]

export const skillGroups = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3', 'Java'],
  },
  {
    label: 'Backend Frameworks',
    items: ['Django', 'Django REST Framework (DRF)', 'FastAPI'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MariaDB', 'SQLite', 'MS SQLServer'],
  },
  {
    label: 'API Integration & Webhooks',
    items: ['RESTful APIs', 'Webhooks', 'Postman'],
  },
  {
    label: 'DevOps & Cloud',
    items: ['Docker', 'CI/CD (GitHub Actions)', 'AWS (S3, EC2)', 'DigitalOcean', 'Render'],
  },
  {
    label: 'Automation & No-Code',
    items: ['Make.com', 'Zapier', 'Retool', 'Bubble', 'Airtable'],
  },
  {
    label: 'Tools & Utilities',
    items: ['Git', 'GitHub', 'Close.io', 'Google Sheets API', 'DailyFire'],
  },
]

export const education = [
  {
    degree: 'B.Sc. in Computer Science / Technology',
    institution: 'Lagos State University',
    location: 'Nigeria',
    // TODO: add the graduation years here, e.g. '2014 — 2018'.
    // Left null so no placeholder dates are shown publicly.
    period: null as string | null,
  },
]

export const languages = [{ name: 'English', level: 'Native / Professional Fluent' }]

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
