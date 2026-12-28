/**
 * Single source of truth for public portfolio copy.
 *
 * Every claim here is traceable to the resume in /public/Syed_Ali_Haider_Abedi_Resume.pdf or to the
 * public product websites (checked October 2026). Do not add metrics, testimonials or responsibilities
 * that cannot be traced to one of those sources. See CLAUDE.md → "Truthfulness rules".
 */

export const profile = {
  name: 'Ali Haider',
  fullName: 'Syed Ali Haider Abedi',
  role: 'Full-Stack Engineer / Product Builder',
  roleLong: 'Frontend-focused Full-Stack Engineer · Product Builder · Co-Founder of Intevo',
  location: 'Lahore, Pakistan',
  proof: 'Co-founder of Intevo Pulse, AI voice agents for business calls. Built Angular software used by 5,000+ support agents.',
  availability: 'Open to international remote engineering roles and selected collaborations.',
  email: 'haiderabedi26@gmail.com',
  links: {
    email: 'mailto:haiderabedi26@gmail.com',
    linkedin: 'https://linkedin.com/in/syed-ali-haider-abedi-09a743233',
    github: 'https://github.com/iamshah26',
    resume: '/Syed_Ali_Haider_Abedi_Resume.pdf'
  },
  portrait: '/images/profile.jpeg'
}

export const contactLinks = [
  { id: 'email', label: 'Email', value: 'haiderabedi26@gmail.com', href: profile.links.email },
  { id: 'linkedin', label: 'LinkedIn', value: 'syed-ali-haider-abedi', href: profile.links.linkedin, external: true },
  { id: 'github', label: 'GitHub', value: 'iamshah26', href: profile.links.github, external: true },
  { id: 'resume', label: 'Resume', value: 'PDF · 1 page', href: profile.links.resume, external: true }
]

/** Concise, first-person story used by Chapter 05 and the static portfolio. */
export const story = [
  'I started in enterprise frontend engineering: large Angular applications where real-time data, security and test discipline are not optional.',
  'Today I am a co-founder of Intevo, the company behind Intevo Pulse: AI voice agents that answer and place business calls. I build its interfaces, including the dashboard where clients monitor live calls.',
  'At ibex I built and maintained the Angular frontend of the workspace 5,000+ support agents use for chat, social and voice. I also took Raahee, with its client, and TheXperto from idea to launch.',
  'I care about the space between an idea and a working product: the structure, the motion and the details that make software feel considered.'
]

export const expertise = {
  primary: ['Angular', 'TypeScript'],
  reactive: ['RxJS', 'NgRx', 'Signals', 'SignalR'],
  craft: ['Responsive application engineering', 'Real-time interfaces', 'Enterprise state management', 'Testing with Jasmine & Karma', 'SonarQube quality gates', 'GitLab CI/CD'],
  additional: ['JavaScript (ES6+)', 'Next.js', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Node.js / Express', 'Supabase', 'Resend', 'Vercel', 'REST APIs', 'Claude Code'],
  statement: 'Angular and TypeScript first, and the rest of the stack when a product needs it: Next.js, Supabase and Node.js. Tested, reviewed and shipped.'
}

/**
 * Timeline, most recent first: current work, then by end date. ibex ran May 2023 — Oct 2026 (confirmed by Ali, Dec 2026). Intevo's start (Sep 2025) and every
 * other date match the PDF resume; change both together.
 */
export const experience = [
  {
    id: 'intevo',
    period: 'Sep 2025 — Present',
    role: 'Co-Founder',
    org: 'Intevo',
    note: 'Product and technology engineering company. Frontend engineering, product building and interface development, including the Intevo Pulse interfaces and the Intevo company site.'
  },
  {
    id: 'ibex',
    period: 'May 2023 — Oct 2026',
    role: 'Analyst Software Engineer',
    org: 'ibex',
    note: 'Angular frontend of a contact-center workspace; attendance and access-control portal; analytics dashboards; HR portal.'
  },
  {
    id: 'freelance',
    period: 'Aug 2025 — Jan 2026',
    role: 'Freelance Software Engineer',
    org: 'Independent',
    note: 'Full-stack work: designed, built and launched Raahee with its client; delivered TheXperto end to end.'
  },
  {
    id: 'voltro',
    period: 'Oct 2022 — Apr 2023',
    role: 'Software Engineer Intern',
    org: 'Voltro by Falkenherz',
    note: 'Booking features in Vue 2, Vuex and Vuetify; an integration that turns application errors into Jira tickets.'
  },
  {
    id: 'comsats',
    period: 'Aug 2022',
    role: 'BS Software Engineering',
    org: 'COMSATS University Islamabad, Lahore Campus',
    note: ''
  }
]

/**
 * Projects / case studies. `image` paths are real public screenshots captured from the live sites.
 * `concept: true` means the visual is an original conceptual illustration because the product is
 * confidential or no approved imagery exists.
 */
export const projects = [
  {
    id: 'intevo-pulse',
    index: '01',
    title: 'Intevo Pulse',
    kicker: 'AI voice product',
    org: 'Intevo',
    period: 'Product of Intevo',
    role: 'Co-founder — built the customer dashboard, Ops dashboard and product site',
    accent: '#a682ff',
    image: '/images/products/pulse.webp',
    gallery: ['/images/products/pulse-detail-1.webp', '/images/products/pulse-detail-2.webp'],
    links: [
      { label: 'intevopulse.ai', href: 'https://intevopulse.ai' },
      { label: 'Customer dashboard', href: 'https://app.intevopulse.ai' },
      { label: 'Ops dashboard', href: 'https://ops.intevopulse.ai' }
    ],
    overview: 'Intevo Pulse gives companies AI voice agents that answer and place business calls. The agents answer customer questions, qualify sales leads, book appointments and transfer a call to a person when one is needed.',
    problem: 'Sales and support teams lose calls to long queues, closed hours and slow follow-up. When an AI agent takes those calls, the team also has to see what was said, what happened next and when a person should step in.',
    responsibility: 'I co-founded the company behind Pulse and we built it as a team. My part is the interfaces: the customer dashboard, where clients monitor their live calls, the internal operations dashboard and the product website. The AI, telephony and backend infrastructure are the work of the wider Intevo team and are not claimed here.',
    features: [
      'Inbound agents for support, bookings and after-hours calls; outbound agents for lead follow-up and campaigns.',
      'Customer dashboard where clients monitor live calls, manage agents and campaigns, and review recordings, transcripts and analytics.',
      'Handoff to a person with a summary and the transcript so far.',
      'CRM and webhook connections, so results reach the customer\'s own tools.',
      'A product site where visitors can talk to a real AI agent in the browser.'
    ],
    challenges: [
      'Making dense, fast-changing call data legible at a glance.',
      'Separating the client experience from the operational console while keeping one product language.',
      'Explaining a realtime voice product on a marketing site without overselling it.'
    ],
    implementation: [
      'Production interfaces built with Next.js, TypeScript and Vue.js across the Pulse surfaces and the Intevo site.'
    ],
    outcomes: [
      'The product site, customer dashboard and Ops dashboard are live at the links below.'
    ],
    stack: ['Next.js', 'TypeScript', 'Vue.js']
  },
  {
    id: 'agent-workspace',
    index: '02',
    title: 'Agent Workspace',
    kicker: 'Omnichannel support · ibex',
    org: 'ibex',
    period: 'May 2023 — Oct 2026',
    role: 'Analyst Software Engineer — Angular frontend',
    accent: '#ddb15c',
    concept: true,
    conceptNote: 'Conceptual illustration. This is an internal system at ibex, so its product name and screens are not shown.',
    image: null,
    links: [],
    overview: 'An omnichannel workspace for contact-center agents. They handle Facebook, Instagram, WhatsApp and live voice interactions from a single screen. It is used by 5,000+ people.',
    problem: 'Agents work many conversations at once across very different channels. New chats and calls have to appear immediately, state has to stay consistent while events stream in, and the whole interface has to meet enterprise security and quality standards.',
    responsibility: 'I built and maintained the Angular frontend as part of the engineering team at ibex, and delivered Angular interfaces for related products.',
    features: [
      'Unified agent workspace for Facebook, Instagram, WhatsApp and live voice conversations.',
      'Real-time messaging and voice events, so new chats and calls reach agents without manual page refreshes.',
      'Related interfaces: analytics dashboards for an electricity utility, covering statistics across millions of customers, and an HR management portal.'
    ],
    challenges: [
      'Merging continuous SignalR event streams into predictable reactive application state.',
      'Keeping a dense, multi-conversation interface responsive while it updates in real time.',
      'Securing routes and API calls in a large enterprise application.',
      'Holding quality steady under regular Scrum delivery.'
    ],
    implementation: [
      'Angular and TypeScript throughout.',
      'RxJS with NgRx and Signals for state management.',
      'SignalR integration for real-time messaging and voice events.',
      'JWT-based route guards and HTTP interceptors; REST API integration.',
      'Jasmine and Karma tests running in GitLab CI/CD; SonarQube issues resolved as part of delivery.'
    ],
    outcomes: [
      'The workspace is used by 5,000+ support agents.',
      'New chats and calls reach agents immediately, without manual refreshes.'
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Signals', 'SignalR', 'Jasmine', 'Karma', 'GitLab CI/CD', 'SonarQube']
  },
  {
    id: 'raahee',
    index: '03',
    title: 'Raahee',
    kicker: 'Travel booking platform',
    org: 'Freelance client project',
    period: 'Aug 2025 — Jan 2026',
    role: 'Only engineer — designed, built and launched with the client',
    accent: '#f0923a',
    image: '/images/products/raahee.webp',
    links: [{ label: 'raahee.pk', href: 'https://raahee.pk' }],
    overview: 'Raahee describes itself as Pakistan\'s tourism operating system: a group-tour marketplace connecting travellers with verified tour operators, with transparent pricing and bookable departures.',
    problem: 'Group trips in Pakistan are still commonly arranged through social-media messages, with advance payments sent to operators travellers cannot verify and little visibility once a trip departs.',
    responsibility: 'I was the only engineer on the project. I worked directly with the client to design, build and launch the platform: product design, user experience, application implementation, booking workflows and integrations. When a native app did not fit, I proposed and built web-based live location sharing instead, then kept monitoring live bookings and fixing production issues after launch.',
    features: [
      'Trip discovery by destination and date.',
      'Verified tour-operator profiles and an operator partner path.',
      'Upcoming departures with individual trip pages and transparent pricing.',
      'Online booking with automated transactional emails.',
      'Departure status, digital tickets and live trip tracking.'
    ],
    challenges: [
      'Designing for trust in a market used to informal, unverifiable bookings.',
      'Modelling operators, trips, departures and seats in one coherent data model.',
      'Keeping travellers and operators informed through every booking step.'
    ],
    implementation: [
      'Next.js with TypeScript for the web application.',
      'Supabase for data and authentication.',
      'Resend for automated transactional email.'
    ],
    outcomes: [
      'Launched publicly at raahee.pk in December 2025.',
      'Onboarded 30 verified tour operators.'
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Resend']
  },
  {
    id: 'thexperto',
    index: '04',
    title: 'TheXperto',
    kicker: 'Services platform',
    org: 'Freelance project',
    period: 'Aug 2025 — Jan 2026',
    role: 'Builder — user experience, booking flow, automated email, deployment',
    accent: '#f7eedf',
    image: '/images/products/thexperto.webp',
    links: [{ label: 'thexperto.com', href: 'https://thexperto.com' }],
    overview: 'TheXperto is an on-demand home-services product. Customers book laundry, dishwashing and ironing online, and a vetted university student is assigned to the job.',
    problem: 'Household help is usually arranged informally. The product needed a simple path from choosing a service to a confirmed, prepaid booking, plus a separate path for students who want to work.',
    responsibility: 'I built and launched the product end to end: the user experience, the booking flow, automated emails and deployment.',
    features: [
      'Service catalogue with clear per-service pricing.',
      'Multi-step booking: choose services, review, then enter details.',
      'Pay-in-advance booking with one assigned student per job.',
      'Separate sign-up path for students, and waitlists for upcoming services.'
    ],
    challenges: [
      'Keeping a multi-step booking short enough to finish on a phone.',
      'Serving two audiences, customers and student workers, from one site.'
    ],
    implementation: [
      'Responsive booking interface with automated confirmation emails.',
      'Deployed and operated as a live product.'
    ],
    outcomes: [
      'Fulfilled 20+ customer orders.'
    ],
    stack: ['Web application', 'Automated email', 'Deployment']
  },
  {
    id: 'intevo',
    index: '05',
    title: 'Intevo',
    kicker: 'Company and co-founder story',
    org: 'Intevo',
    period: 'Sep 2025 — Present',
    role: 'Co-Founder',
    accent: '#d98e48',
    image: '/images/products/intevo.webp',
    links: [{ label: 'theintevo.com', href: 'https://theintevo.com' }],
    overview: 'Intevo is a product and technology engineering company. It builds its own products, including Intevo Pulse, and engineers AI, software and digital platforms for businesses.',
    problem: 'A young product company has to do two things at once: build products of its own and earn trust as an engineering partner.',
    responsibility: 'As a co-founder I combine frontend engineering, product building, interface development and technical collaboration. I delivered the Intevo company website and the Intevo Pulse interfaces.',
    features: [
      'Company website presenting Intevo\'s products, services and engagement models.',
      'Intevo Pulse, the company\'s AI voice product (see its own case study).'
    ],
    challenges: [
      'Presenting a company and its product as two distinct, connected identities.',
      'Moving between engineering work and entrepreneurial decisions.'
    ],
    implementation: [
      'Company site and product interfaces built with Next.js, TypeScript and Vue.js.'
    ],
    outcomes: [
      'theintevo.com is live and presents the company and its products.'
    ],
    stack: ['Next.js', 'TypeScript', 'Vue.js']
  },
  {
    id: 'attendance-portal',
    index: '06',
    title: 'Attendance Portal',
    kicker: 'Access control · ibex',
    org: 'ibex',
    period: 'May 2023 — Oct 2026',
    role: 'Analyst Software Engineer — frontend',
    accent: '#d8c7ac',
    concept: true,
    conceptNote: 'Conceptual illustration. This is an internal system at ibex, so its product name and screens are not shown.',
    image: null,
    links: [],
    overview: 'An attendance and access-control portal used across Pakistan. It brings RFID cards, face recognition, Hikvision devices and turnstiles together in one web interface.',
    problem: 'Attendance starts at a door: a card, a face, a turnstile. The people who manage it need those different devices to make sense in one place.',
    responsibility: 'I worked on the frontend as part of the engineering team at ibex. The devices, their integration on the server and the infrastructure are the work of the wider team.',
    features: [
      'Attendance from RFID cards and face scans in one portal.',
      'Interfaces for access control with Hikvision devices and turnstiles.'
    ],
    challenges: [
      'Presenting several kinds of device through one consistent interface.',
      'Keeping attendance from many locations easy to read.'
    ],
    implementation: [
      'Angular and TypeScript frontend, connected to REST APIs with the backend team.'
    ],
    outcomes: [
      'The portal is used for attendance across Pakistan.'
    ],
    stack: ['Angular', 'TypeScript', 'REST APIs', 'RFID', 'Face recognition', 'Hikvision']
  }
]

export const projectById = id => projects.find(p => p.id === id)

/**
 * Recruiter view: the facts a hiring manager needs in under a minute. Every line is from the resume.
 */
export const atAGlance = {
  headline: 'Frontend-focused full-stack engineer',
  facts: [
    { label: 'Experience', value: '~4 years of professional software engineering' },
    { label: 'Currently', value: 'Co-Founder of Intevo, the company behind Intevo Pulse' },
    { label: 'Frontend', value: 'Angular, TypeScript, RxJS, NgRx, Signals, SignalR, Next.js, Vue.js' },
    { label: 'Backend', value: 'Supabase (PostgreSQL, authentication), Node.js, Express, Resend, Vercel' },
    { label: 'AI tooling', value: 'Claude Code, used at ibex and on freelance work' },
    { label: 'Quality', value: 'Jasmine, Karma, Jest, SonarQube, GitLab CI/CD' },
    { label: 'Based in', value: 'Lahore, Pakistan · PKT (UTC+5)' },
    { label: 'Looking for', value: 'International remote engineering roles and selected collaborations' },
    { label: 'Education', value: 'BS Software Engineering, COMSATS University Islamabad (2022)' },
    { label: 'Languages', value: 'Urdu (native), English (professional working proficiency)' }
  ],
  highlights: [
    'Co-founded Intevo Pulse with the team: live AI voice agents that answer and place business calls. Built the dashboard where clients monitor live calls, the Ops dashboard and the product site.',
    'Built and maintained the Angular frontend of an omnichannel agent workspace at ibex, used by 5,000+ support agents.',
    'Worked on the frontend of an attendance portal used across Pakistan, with RFID, face recognition and turnstiles.',
    'Full-stack: designed, built and launched Raahee as the only engineer (30 verified tour operators) and delivered TheXperto (20+ orders).',
  ]
}

/**
 * How Ali works. Each step is backed by something in the resume: the live-location decision, the tests and
 * quality gates at ibex, and the support after Raahee's launch.
 */
export const approach = [
  { title: 'Find the real need', text: 'I talk to the client before choosing a solution. For Raahee, live location sharing on the web met the need at a fraction of the cost of a native app.' },
  { title: 'Build it in TypeScript', text: 'Angular for large applications, Next.js for new products, with Claude Code in my workflow at ibex and on client projects.' },
  { title: 'Test before release', text: 'Unit tests, code reviews and SonarQube checks in GitLab CI/CD, the habits I worked with at ibex.' },
  { title: 'Launch and stay', text: 'After Raahee went live I monitored bookings and fixed production issues without interrupting them.' }
]

/** From the resume and Ali's LinkedIn profile. Every link was opened and showed his certificate (Dec 2026). */
export const certifications = [
  { name: 'Angular, top 25%', issuer: 'TestDome, 2023', href: 'https://www.testdome.com/certificates/0e5848e79e8e4a9495ade58dbe2948a3', image: '/images/certificates/testdome-angular.webp' },
  { name: 'Claude 101', issuer: 'Claude Academy, 2026', href: 'https://academy.claude.com/verify/078efbd7ea7cf339f6f8e2efa9cf4648', image: '/images/certificates/claude-101.webp' },
  { name: 'AI Fluency: Framework and foundations', issuer: 'Claude Academy, 2026', href: 'https://academy.claude.com/verify/dbf5b4bc74eece2b1c2cb758112bfbd4', image: '/images/certificates/ai-fluency.webp' },
  { name: 'Google Project Management', issuer: 'Google on Coursera, 2025', href: 'https://coursera.org/verify/professional-cert/BQWMDOEVSA2R', image: '/images/certificates/google-project-management.webp' },
  { name: 'Introduction to Software Product Management', issuer: 'University of Alberta on Coursera, 2024', href: 'https://www.coursera.org/account/accomplishments/verify/DW6F5NTWAEGF', image: '/images/certificates/software-product-management.webp' },
  { name: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp, 2023', href: 'https://freecodecamp.org/certification/iamabedi_26/javascript-algorithms-and-data-structures', image: '/images/certificates/freecodecamp-javascript.webp' },
  { name: 'Angular Essential Training', issuer: 'LinkedIn Learning, 2023' },
  { name: 'Product Management', issuer: 'Great Learning, 2023' }
]

/** Client view: what Ali can be engaged for, grounded in shipped work. */
export const offer = {
  title: 'What we can build together',
  items: [
    { title: 'Full-stack products, idea to launch', text: 'Design, interface, database, booking flows, email automation and deployment.' },
    { title: 'Complex Angular applications', text: 'Real-time, data-dense enterprise interfaces with reactive state, tests and quality gates.' },
    { title: 'Interfaces for AI and SaaS products', text: 'Client apps, operations dashboards and product sites for teams shipping new platforms.' }
  ],
  startProject:
    'mailto:haiderabedi26@gmail.com?subject=' +
    encodeURIComponent('Project enquiry — via your portfolio') +
    '&body=' +
    encodeURIComponent('Hi Ali,\n\nWhat we are building:\n\nTimeline:\n\nHow you could help:\n\nThanks,\n')
}

/** Canonical public origin, used for share images and prerendered case-study pages. */
export const SITE_ORIGIN = 'https://abedi-portfolio.vercel.app'
