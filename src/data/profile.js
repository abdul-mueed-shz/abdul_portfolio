/** Public portfolio content for Abdul Mueed. */
export const profile = {
  name: 'Abdul Mueed',
  fullName: 'Abdul Mueed',
  role: 'Senior Software Engineer',
  roleLong: 'Senior Software Engineer · Event-Driven Systems · Full-Stack Engineering',
  location: 'Erlangen, Germany',
  proof: '5+ years building scalable, event-driven microservices and full-stack systems.',
  availability: 'Seeking high-impact engineering leadership roles in Germany.',
  email: 'abdulmueedshahbaz@gmail.com',
  links: {
    email: 'mailto:abdulmueedshahbaz@gmail.com',
    linkedin: 'https://www.linkedin.com/in/-abdulmueed/',
    github: 'https://github.com/abdul-mueed-shz',
    resume: 'https://drive.google.com/file/d/1OetSpTTJdi7NVHDkbozIPcnBH4TKVEck/view?usp=sharing'
  },
  portrait: '/profile-refined.png'
}

export const contactLinks = [
  { id: 'email', label: 'Email', value: profile.email, href: profile.links.email },
  { id: 'linkedin', label: 'LinkedIn', value: 'abdul-mueed', href: profile.links.linkedin, external: true },
  { id: 'github', label: 'GitHub', value: 'abdul-mueed-shz', href: profile.links.github, external: true },
  { id: 'resume', label: 'Resume', value: 'CV', href: profile.links.resume, external: true }
]

export const story = [
  'I build end-to-end software systems, from event-driven backends and service boundaries to the interfaces people use every day.',
  'Across Java, Spring Boot and TypeScript, I have worked on platforms spanning more than 20 microservices, with Kafka, cloud infrastructure and production delivery at their core.',
  'I care about systems that stay understandable as they grow: clear domain boundaries, asynchronous workflows, useful tests and teams that can confidently ship.'
]

export const expertise = {
  primary: ['Java', 'Spring Boot', 'Apache Kafka'],
  reactive: ['Kotlin', 'Spring Cloud', 'AWS Lambda', 'Kubernetes'],
  craft: ['Event-driven microservices', 'AI/ML', 'Hexagonal Architecture', 'Domain-Driven Design', 'CQRS and Event Sourcing', 'Technical leadership', 'Async performance optimization'],
  additional: ['Vue.js', 'React', 'Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'Couchbase', 'AWS', 'Kubernetes', 'Terraform', 'Jenkins', 'GitLab CI'],
  statement: 'Java and Spring Boot for distributed systems, Kafka for event-driven workflows, and cloud infrastructure for scalable services—with AI/ML work across research and product systems.'
}

export const experience = [
  {
    id: 'siemens-energy', period: 'Mar 2026 — Present', role: 'Backend Software Engineer (Working Student)', org: 'Siemens Energy Global GmbH & Co. KG',
    note: 'Developing an event-driven platform in Grid Technologies Digital Innovation using Spring Boot microservices, Kotlin refactors and AWS Serverless/Lambda workflows. Applying Actor Pattern, CQRS, Event Sourcing, DDD and Hexagonal Architecture. Contract extended in August 2026.'
  },
  {
    id: 'nakisa', period: 'Feb 2025 — Oct 2025', role: 'Full Stack Java Developer', org: 'Nakisa',
    note: 'Built Spring Boot and Spring Cloud services with Hexagonal Architecture and Vue.js/Quasar interfaces using Atomic Design. Delivered Microsoft Graph approval workflows, role-based authorization, i18n and notification services. Replaced a synchronous API with Kafka-based processing, reducing response time from 2 minutes to 30 seconds; built 100+ reusable UI components.'
  },
  {
    id: 'redmath', period: 'Aug 2022 — Feb 2025', role: 'System Analyst & Backend Lead', org: 'Redmath',
    note: 'Led backend development for OrderLab across 22 microservices and 100–120+ REST APIs, with real-time multi-warehouse synchronization. Also contributed to rCBT, an online exam platform with event-driven AI invigilation and marking workflows.'
  },
  {
    id: 'ezbridge', period: 'Jun 2021 — Aug 2022', role: 'Software Engineer · Remote', org: 'EzBridge',
    note: 'Built an influencer-brand collaboration platform with campaigns, chat, authentication, Stripe escrow payments and Facebook, Instagram and YouTube Graph API integrations.'
  },
  {
    id: 'mindstorm', period: 'May 2021 — Sep 2021', role: 'Fellow Game Developer', org: 'Mindstorm Studios',
    note: 'Designed a five-ability power-up system and refined core gameplay. Resolved 20 environment issues and 10 UI bugs.'
  },
  {
    id: 'intelligent-machines-lab', period: 'Jul 2019 — Aug 2019', role: 'Intern', org: 'Intelligent Machines Lab · ITU',
    note: 'Prepared landscape-feature training datasets from high-resolution satellite imagery using Labelbox.'
  }
]

const project = (id, index, title, kicker, org, period, role, overview, problem, responsibility, features, challenges, implementation, outcomes, stack, links = []) => ({
  id, index: String(index).padStart(2, '0'), title, kicker, org, period, role,
  accent: index % 2 === 0 ? '#2FB463' : '#E0181B',
  accentInk: index % 2 === 0 ? '#121314' : '#FFFFFF',
  image: '/images/fold-still.webp', links, overview, problem, responsibility,
  features, challenges, implementation, outcomes, stack
})

export const projects = [
  project('orderlab', 0, 'OrderLab', 'B2B order platform', 'Redmath', 'Aug 2022 — Feb 2025', 'System Analyst & Backend Lead',
    'A B2B order-processing platform synchronizing data across multiple warehouses.',
    'Orders and inventory needed to stay consistent across distributed services and warehouse operations.',
    'Led backend development across 22 microservices, authored and maintained 100–120+ REST APIs, and conducted code reviews.',
    ['Real-time multi-warehouse data synchronization.', 'Distributed services for order-processing workflows.', 'Versioned database migrations.'],
    ['Coordinating service boundaries across a large backend.', 'Keeping data synchronization and API behavior reliable.'],
    ['Spring Boot and Apache Kafka services.', 'Apache Ignite, MySQL and Hibernate.', 'Flyway and Liquibase migrations; Vue.js application integration.'],
    ['Managed and directed 22 microservices.', 'Built more than 100 REST APIs for the platform.'],
    ['Spring Boot', 'Kafka', 'Apache Ignite', 'MySQL', 'Hibernate', 'Flyway', 'Liquibase', 'Vue.js'],
    [{ label: 'OrderLab website', href: 'https://orderlab.com/' }]),
  project('btmt', 1, 'BTMT', 'Enterprise access management', 'Nakisa', 'Feb 2025 — Oct 2025', 'Full Stack Java Developer',
    'An enterprise platform for access requests, approvals, authorization and notifications.',
    'Access requests required a clear approval path connected to enterprise identity and role data.',
    'Built the Microsoft Graph approval workflow, RBAC and localization layers, notification services, and Kafka-based asynchronous processing.',
    ['Microsoft Graph API approval workflow.', 'Role-based authorization and localization.', 'Email and in-app notification services.'],
    ['Replacing a long-running synchronous operation while preserving the user workflow.', 'Building reusable UI patterns for a complex enterprise interface.'],
    ['Spring Boot and Spring Cloud with Hexagonal Architecture.', 'Apache Kafka asynchronous processing.', 'Vue.js and Quasar components following Atomic Design.'],
    ['Reduced API response time from 2 minutes to 30 seconds.', 'Delivered more than 100 reusable Vue.js and Quasar components.'],
    ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'Microsoft Graph API', 'Vue.js', 'Quasar']),
  project('oscgrid', 2, 'GridML · Power Grid Oscillograms', 'Graduate research · OscGrid', 'FAU Pattern Recognition Lab', 'Oct 2026 — Mar 2027', 'Research project · 10 ECTS',
    'A machine-learning study on classifying real-world power-grid oscillograms.',
    'Grid monitoring needs to distinguish benign switching events from emergency short circuits while limiting false alarms.',
    'Conducting the research end to end: preparing data, modeling classifiers directly on oscillogram signals and evaluating results.',
    ['Classify operational switching and short-circuit events.', 'Work directly with OSC signal datasets without encoder embeddings.', 'Evaluate model behavior for fault detection.'],
    ['Preparing real-world signal data for reliable comparison.', 'Balancing fault detection with minimizing false positives.'],
    ['Python data preparation with NumPy, SciPy and Pandas.', 'Classifier modeling and evaluation with Scikit-Learn.'],
    ['Research is underway as an FAU machine-learning project.'],
    ['Python', 'NumPy', 'SciPy', 'Pandas', 'Scikit-Learn'],
    [{ label: 'GridML research project', href: 'https://lme.tf.fau.de/thesis/machine-learning-on-real-world-power-grid-oscillograms/' }]),
  project('rcbt', 3, 'rCBT', 'Online examination platform', 'Redmath', 'Aug 2022 — Feb 2025', 'Full-stack developer',
    'A remote and on-premises examination platform with AI-assisted invigilation and smart marking.',
    'Online assessments need dependable exam workflows, monitoring and timely evaluation.',
    'Built frontend modules, backend APIs and event-driven integration with the AI microservice.',
    ['Remote and on-premises exam workflows.', 'Real-time monitoring integration.', 'AI-assisted invigilation and marking.'],
    ['Connecting exam workflows to asynchronous AI services.', 'Building reusable UI modules across the platform.'],
    ['Vue.js frontend with 80+ reusable components.', 'Django REST Framework with 40 REST APIs.', 'MySQL, Kafka and a FastAPI AI microservice.'],
    ['Delivered 80+ UI components and 40 REST APIs.'],
    ['Vue.js', 'Django REST Framework', 'MySQL', 'Kafka', 'FastAPI'],
    [{ label: 'rCBT website', href: 'https://redmarker.io/rcbt' }]),
  project('servicesphere', 4, 'ServiceSphere', 'Event-driven microservices', 'Open-source project', 'Personal project', 'Architect and developer',
    'A microservices ecosystem demonstrating distributed event-driven communication and service orchestration.',
    'Service boundaries and event flows are easier to reason about when represented in a concrete, reusable system.',
    'Designed and developed the core architecture, event streams and microservice boundaries.',
    ['Distributed service communication.', 'Event streams and service orchestration.', 'Containerized local development.'],
    ['Keeping service responsibilities clear.', 'Making asynchronous interactions observable and reproducible.'],
    ['Java and Spring Boot services.', 'Spring Cloud Stream and Apache Kafka.', 'Docker-based development.'],
    ['Reusable reference architecture for event-driven JVM services.'],
    ['Java', 'Spring Boot', 'Spring Cloud Stream', 'Apache Kafka', 'Docker'],
    [{ label: 'GitHub profile', href: 'https://github.com/abdul-mueed-shz' }]),
  project('councily-stackworld', 5, 'councily / StackWorld', 'Multi-tenant council SaaS', 'Personal project', 'Personal project', 'Full-stack developer',
    'A multi-tenant council case-management SaaS application for workflows and records.',
    'Council teams need structured case workflows with tenant isolation and repeatable infrastructure.',
    'Built full-stack application features, authentication integration and infrastructure-as-code definitions.',
    ['Tenant-aware case workflows and records.', 'Authentication integration.', 'Reproducible cloud provisioning.'],
    ['Maintaining tenant isolation across product layers.', 'Keeping application and infrastructure configuration aligned.'],
    ['Next.js and Spring Boot.', 'Clerk authentication.', 'Azure, Terraform and Terragrunt.'],
    ['Established an end-to-end multi-tenant SaaS baseline.'],
    ['Next.js', 'Spring Boot', 'Clerk', 'Azure', 'Terraform', 'Terragrunt']),
  project('incident-mind', 6, 'Incident Mind', 'Postmortem indexing tool', 'Personal project', 'Personal project', 'Architect and developer',
    'A parser and indexing pipeline for Markdown postmortem documents with YAML frontmatter.',
    'Incident notes are useful only when their information can be validated and retrieved consistently.',
    'Architected and implemented document parsing, validation and indexing.',
    ['Parse Markdown and YAML frontmatter.', 'Validate document structure against schemas.', 'Index structured postmortem records for retrieval.'],
    ['Handling malformed or incomplete source documents.', 'Turning flexible Markdown into dependable structured data.'],
    ['Python parsing and indexing pipeline.', 'Pydantic schema validation.', 'Markdown and YAML processing.'],
    ['Turns unstructured postmortem notes into queryable, schema-validated records.'],
    ['Python', 'Pydantic', 'Markdown', 'YAML']),
  project('ezbridge', 7, 'EzBridge', 'Influencer-brand collaboration', 'EzBridge', 'Jun 2021 — Aug 2022', 'Software Engineer · Remote',
    'A platform connecting brands and influencers through campaign workflows, chat and payment features.',
    'Campaign collaboration required a shared place for communication, social profiles and secure payouts.',
    'Built campaign and chat features, authentication, Stripe escrow flows, social API integrations and reusable Vue.js components.',
    ['Campaign workflows and chat.', 'Stripe escrow payment flows.', 'Social portfolio imports and analytics.'],
    ['Integrating multiple social networks and payment flows.', 'Keeping the application maintainable through structured logging and clean architecture.'],
    ['Vue.js component library using the Decorator Pattern.', 'Stripe API.', 'Facebook, Instagram and YouTube Graph APIs.'],
    ['Delivered a commercial collaboration platform with reusable UI primitives and structured logging.'],
    ['Vue.js', 'Stripe', 'Facebook Graph API', 'Instagram Graph API', 'YouTube Graph API']),
  project('music-metadata-service', 8, 'Music Metadata Service', 'Full-stack technical project', 'ICE Services · take-home project', 'Technical evaluation', 'Backend and frontend developer',
    'A full-stack service for managing and browsing music metadata.',
    'The evaluation called for a cohesive service and user interface for music metadata.',
    'Built both the backend API layer and frontend client.',
    ['Browse and manage music metadata.', 'Connect a Vue client to a Spring Boot API.'],
    ['Delivering a complete backend and frontend within a technical evaluation.'],
    ['Spring Boot API.', 'Vue 3 and Quasar interface with TypeScript.'],
    ['Completed as an end-to-end technical evaluation deliverable.'],
    ['Spring Boot', 'Vue 3', 'Quasar', 'TypeScript']),
  project('rtestgen', 9, 'rTestGen', 'Multilingual assessment authoring', 'RedMarker Systems', 'Aug 2022 — Feb 2025', 'Software engineering contributor',
    'A multilingual question-bank and assessment-authoring platform for building structured examination papers.',
    'Assessment teams need to create, review and reuse questions while keeping papers aligned with learning outcomes.',
    'Contributed to product engineering for question-bank and assessment workflows.',
    ['Multilingual question authoring.', 'Question banks organized by subject, topic and learning outcome.', 'Reusable paper assembly and randomized variants.'],
    ['Supporting consistent assessment structure across reusable items.', 'Keeping authoring and review workflows clear for examination teams.'],
    ['Product engineering across assessment workflows and platform services.'],
    ['Public product overview available from RedMarker Systems.'],
    ['Assessment workflows', 'Question banks', 'Multilingual authoring'],
    [{ label: 'rTestGen website', href: 'https://redmarker.io/rtestgen' }]),
  project('radmin', 10, 'rAdmin', 'Administration platform', 'RedMarker Systems', 'Aug 2022 — Feb 2025', 'Software engineering contributor',
    'An administration interface for managing platform operations and access workflows.',
    'Operational teams need a centralized way to manage users, permissions and administrative tasks.',
    'Contributed to product engineering for administrative workflows.',
    ['Centralized administration workflows.', 'Role and access management.', 'Operational visibility for platform administrators.'],
    ['Keeping privileged actions controlled and auditable.', 'Making administrative workflows understandable.'],
    ['Product engineering for an internal administration platform.'],
    ['Internal product interface.'],
    ['Java', 'Spring Boot', 'Web application'],
    [{ label: 'rAdmin', href: 'https://test.redmarker.io:11005/rAdmin/' }])
]

// Use the original local product artwork when it matches; use tailored concept art for the rest.
const productArt = {
  btmt: '/images/products/btmt.jpeg',
  servicesphere: '/images/products/service-sphere.jpeg'
}
for (const item of projects) {
  if (productArt[item.id]) item.image = productArt[item.id]
  else {
    item.concept = true
    item.image = `/images/products/${item.id}-concept.webp`
  }
}

export const projectById = id => projects.find(p => p.id === id)

export const atAGlance = {
  headline: 'Senior Software Engineer · Distributed Systems',
  facts: [
    { label: 'Experience', value: '5+ years in software engineering' },
    { label: 'Currently', value: 'Backend Software Engineer at Siemens Energy' },
    { label: 'Core', value: 'Java, Spring Boot, Kafka, AWS, Kubernetes, AI/ML' },
    { label: 'Architecture', value: 'Event-driven systems, DDD, CQRS, Event Sourcing' },
    { label: 'Cloud', value: 'AWS, Kubernetes, Terraform, Terragrunt' },
    { label: 'Based in', value: 'Erlangen, Germany' },
    { label: 'Looking for', value: 'High-impact engineering leadership roles in Germany' },
    { label: 'Languages', value: 'English (C1/C2), Urdu (native)' }
  ],
  highlights: [
    'Led backend work across 22 microservices and 100–120+ REST APIs for a B2B platform.',
    'Reduced an enterprise API response time from 2 minutes to 30 seconds with Kafka-based asynchronous processing.',
    'Currently building event-driven platform features with Spring Boot, Kotlin and AWS Serverless.'
  ]
}

export const approach = [
  { title: 'Understand the domain', text: 'Use DDD and clear service boundaries to keep business rules visible in the system.' },
  { title: 'Design for events', text: 'Use asynchronous processing where it improves responsiveness and service independence.' },
  { title: 'Keep architecture practical', text: 'Apply Hexagonal Architecture and clean boundaries to support change and testing.' },
  { title: 'Help teams deliver', text: 'Pair technical direction with code reviews, mentoring and cross-functional collaboration.' }
]

export const certifications = [
  { name: 'React Advanced', issuer: 'Coursera' },
  { name: 'Introduction to Java', issuer: 'Coursera' },
  { name: 'MTA: Introduction to Programming Using Python', issuer: 'Microsoft, 2021' }
]

export const offer = {
  title: 'Where I can contribute',
  items: [
    { title: 'Event-driven backend systems', text: 'Java and Spring Boot services with Kafka, clear domain boundaries and asynchronous workflows.' },
    { title: 'Full-stack product features', text: 'Backend APIs and modern TypeScript interfaces for business platforms.' },
    { title: 'Cloud-ready engineering', text: 'Services and infrastructure using AWS, Kubernetes and Terraform.' }
  ],
  startProject: 'mailto:abdulmueedshahbaz@gmail.com?subject=' + encodeURIComponent('Engineering opportunity')
}

export const SITE_ORIGIN = ''
