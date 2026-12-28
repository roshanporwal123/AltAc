// Editable sample course catalog — replace or expand these entries to customize offerings.
export const SAMPLE_COURSES = [
  {
    id: 'full-stack-engineering',
    title: 'Full-Stack Web Engineering',
    category: 'Engineering',
    duration: '16 Weeks (Sample)',
    level: 'Beginner to Job-Ready',
    format: 'Mentor-Led + Internship',
    description:
      'Build resilient web applications from interactive front-end interfaces to scalable APIs, relational databases, and production deployments through hands-on project sprints.',
    skills: ['TypeScript', 'React', 'Node.js', 'REST & GraphQL', 'Databases', 'Testing'],
    outcomes: [
      'Ship multiple end-to-end production web applications',
      'Collaborate in code reviews with practicing engineers',
      'Prepare for full-stack roles, internships, or client projects',
    ],
    image: '/src/assets/images/Full-Stack.jpg',
    accentFrom: '#315FEA',
    accentTo: '#7357E8',
    modules: [
      {
        title: 'Foundations of the Modern Web',
        detail: 'Semantic HTML, responsive layout systems, JavaScript internals, and Git workflows.',
      },
      {
        title: 'Interface Engineering with React',
        detail: 'Component architecture, state management, performance tuning, and accessible UI.',
      },
      {
        title: 'Backend Architecture & Data',
        detail: 'API design, authentication, SQL/NoSQL modeling, caching, and error resilience.',
      },
      {
        title: 'Real-World Capstone & Deployment',
        detail: 'CI/CD pipelines, monitoring basics, and mentored partner project integration.',
      },
    ],
  },
  {
    id: 'applied-ai-systems',
    title: 'Applied AI & Automation Systems',
    category: 'AI & Data',
    duration: '14 Weeks (Sample)',
    level: 'Intermediate Track',
    format: 'Project-First Studio',
    description:
      'Learn how to design, evaluate, and ship practical AI workflows, intelligent agents, and data-backed automation tools tailored to real business operations.',
    skills: ['Python', 'Prompt Architecture', 'RAG Pipelines', 'Model Evaluation', 'API Orchestration'],
    outcomes: [
      'Build reliable AI-powered products with grounded outputs',
      'Automate multi-step workflows across real enterprise tools',
      'Transition into AI engineering or independent automation consulting',
    ],
    image: '/src/assets/images/AI automation.jpg',
    accentFrom: '#7357E8',
    accentTo: '#62C9F5',
    modules: [
      {
        title: 'Python & Applied Machine Learning',
        detail: 'Data manipulation, embeddings, semantic search, and model fundamentals.',
      },
      {
        title: 'Intelligent Workflows & Retrieval',
        detail: 'Context management, structured outputs, tool use, and hybrid retrieval pipelines.',
      },
      {
        title: 'Evaluation, Safety & Latency',
        detail: 'Designing test harnesses, cost control, reliability checks, and human-in-the-loop flows.',
      },
      {
        title: 'Production AI Studio',
        detail: 'Shipping a live AI product with mentor feedback and stakeholder reviews.',
      },
    ],
  },
  {
    id: 'product-design-ux',
    title: 'Product Design & Interactive UX',
    category: 'Design',
    duration: '12 Weeks (Sample)',
    level: 'Open to Beginners',
    format: 'Design Critique Cohorts',
    description:
      'Master user research, visual systems, prototyping, and interaction craft to turn complex product problems into clear, memorable digital experiences.',
    skills: ['Design Systems', 'Figma', 'User Research', 'Interaction Design', 'Prototyping', 'Accessibility'],
    outcomes: [
      'Assemble a case-study portfolio rooted in real product problems',
      'Present and defend design decisions in live mentor critiques',
      'Step into product design roles, studio internships, or freelance work',
    ],
    image: '/src/assets/images/UI-UX.jpg',
    accentFrom: '#7357E8',
    accentTo: '#B8A9FF',
    modules: [
      {
        title: 'Research & Problem Framing',
        detail: 'User interviews, journey mapping, information architecture, and hypothesis testing.',
      },
      {
        title: 'Visual Craft & Typography',
        detail: 'Grid geometry, color contrast, motion principles, and typographic hierarchy.',
      },
      {
        title: 'Scalable Design Systems',
        detail: 'Design tokens, reusable component libraries, and developer handoff standards.',
      },
      {
        title: 'Interactive Case Studies',
        detail: 'End-to-end redesign and original product sprint for portfolio review.',
      },
    ],
  },
  {
    id: 'data-analytics-bi',
    title: 'Data Analytics & Decision Intelligence',
    category: 'AI & Data',
    duration: '12 Weeks (Sample)',
    level: 'Beginner Friendly',
    format: 'Guided Lab Cohorts',
    description:
      'Transform raw datasets into actionable business narratives using SQL, statistical reasoning, interactive dashboards, and executive storytelling.',
    skills: ['SQL', 'Python', 'Data Visualization', 'Statistics', 'Experimentation', 'Storytelling'],
    outcomes: [
      'Analyze real operational datasets from framing to insight',
      'Build clean, self-serve executive reporting dashboards',
      'Qualify for analyst roles, internships, or freelance BI projects',
    ],
    image: '/src/assets/images/Data-Analytics.jpg',
    accentFrom: '#315FEA',
    accentTo: '#B8A9FF',
    modules: [
      {
        title: 'Structured Querying & Modeling',
        detail: 'Window functions, CTEs, schema hygiene, and metric definitions in SQL.',
      },
      {
        title: 'Exploratory Analysis & Stats',
        detail: 'Distributions, cohort retention, A/B test design, and anomaly detection.',
      },
      {
        title: 'Dashboards & Visual Clarity',
        detail: 'Chart selection, drill-down ergonomics, and eliminating visual clutter.',
      },
      {
        title: 'Business Case Presentation',
        detail: 'Presenting quantified recommendations directly to mentor panels.',
      },
    ],
  },
  {
    id: 'cloud-devops-foundations',
    title: 'Cloud Infrastructure & DevOps',
    category: 'Cloud & Growth',
    duration: '14 Weeks (Sample)',
    level: 'Intermediate Track',
    format: 'Hands-On Labs + Mentorship',
    description:
      'Design dependable deployment pipelines, containerized workloads, observability stacks, and automated infrastructure built for modern engineering teams.',
    skills: ['Linux', 'Docker', 'CI/CD', 'Cloud Architecture', 'Monitoring', 'Security Basics'],
    outcomes: [
      'Automate zero-downtime release pipelines end to end',
      'Containerize and monitor multi-service production apps',
      'Build readiness for cloud, SRE, or DevOps internships and roles',
    ],
    image: '/src/assets/images/Cloud-Computing.jpg',
    accentFrom: '#62C9F5',
    accentTo: '#7357E8',
    modules: [
      {
        title: 'Systems & Networking Essentials',
        detail: 'Shell scripting, DNS, TLS, reverse proxies, and service hardening.',
      },
      {
        title: 'Containers & Orchestration',
        detail: 'Docker image optimization, multi-container stacks, and scaling strategies.',
      },
      {
        title: 'CI/CD & Infrastructure Automation',
        detail: 'Declarative provisioning, automated test gates, and rollback strategies.',
      },
      {
        title: 'Observability & Incident Drills',
        detail: 'Metrics, structured logging, alerting hygiene, and postmortem reviews.',
      },
    ],
  },
  {
    id: 'digital-growth-strategy',
    title: 'Digital Growth & Performance Strategy',
    category: 'Cloud & Growth',
    duration: '10 Weeks (Sample)',
    level: 'Open to Beginners',
    format: 'Applied Campaigns',
    description:
      'Combine analytical experimentation, brand positioning, content systems, and conversion design to drive measurable growth for digital products.',
    skills: ['Growth Strategy', 'SEO Fundamentals', 'Analytics', 'Conversion Design', 'Content Systems'],
    outcomes: [
      'Design full-funnel acquisition and retention experiments',
      'Interpret campaign attribution and cohort metrics accurately',
      'Launch careers in growth teams, agencies, or independent consulting',
    ],
    image: '/src/assets/images/Digital-Marketing.jpg',
    accentFrom: '#B8A9FF',
    accentTo: '#315FEA',
    modules: [
      {
        title: 'Positioning & Audience Research',
        detail: 'Value proposition clarity, messaging frameworks, and channel selection.',
      },
      {
        title: 'Organic Search & Content Engines',
        detail: 'Technical SEO structure, editorial calendars, and distribution loops.',
      },
      {
        title: 'Experimentation & CRO',
        detail: 'Landing page diagnostics, funnel drop-off analysis, and structured testing.',
      },
      {
        title: 'Live Campaign Review',
        detail: 'Presenting a real-world growth plan and metric dashboard to mentors.',
      },
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore Your Interest',
    summary: 'Browse tracks freely and discover which skill aligns with your curiosity and strengths.',
    detail:
      'No entrance anxiety or financial pressure. Sample curriculum outlines, review real-world outcomes, and speak with our team to understand what fits your goals best.',
    highlight: 'Curiosity comes first',
  },
  {
    step: '02',
    title: 'Enroll for Free',
    summary: 'Join your chosen program with zero upfront tuition, no background checks, and no debt traps.',
    detail:
      'If you start learning and realize a path is not for you—or if you do not end up earning from it—you owe us nothing. We remove every financial barrier from day one.',
    highlight: 'Zero upfront cost',
  },
  {
    step: '03',
    title: 'Learn from Industry Mentors',
    summary: 'Study directly under practitioners who build products, lead teams, and solve real problems daily.',
    detail:
      'Inspired by the timeless Gurukul tradition, learning happens through close mentorship, honest feedback, live reviews, and practical problem-solving rather than passive lectures.',
    highlight: 'Gurukul-style mentorship',
  },
  {
    step: '04',
    title: 'Gain Practical Experience',
    summary: 'Build portfolio-grade work and step into real-world internships alongside your coursework.',
    detail:
      'Theory alone never builds confidence. We connect learners with partner companies so you collaborate inside real workflows, hit real deadlines, and earn verified experience.',
    highlight: 'Learn by doing',
  },
  {
    step: '05',
    title: 'Start Earning',
    summary: 'Transition into paid internships, full-time roles, or independent freelance engagements.',
    detail:
      'We tailor your career pathway to match your strongest abilities—supporting portfolio refinement, interview readiness, client proposals, and direct industry introductions.',
    highlight: 'Outcome-driven launch',
  },
  {
    step: '06',
    title: 'Give Back Through Guru Dakshina',
    summary: 'Once our training helps you earn, contribute through a transparent model capped under 10%.',
    detail:
      'Flexible contribution structure with zero hidden clauses and zero pressure. When learners succeed, the academy thrives—sustaining free access for the next generation.',
    highlight: 'Strictly under 10%',
  },
];

export const CAREER_PATHWAYS = [
  {
    id: 'paid-internships',
    index: '01',
    title: 'Paid Internships',
    tagline: 'Bridge classroom fundamentals with compensated industry practice.',
    description:
      'Work alongside practicing product, engineering, design, and growth teams at partner companies while completing your training. Every placement emphasizes meaningful deliverables and fair compensation.',
    highlights: [
      'Real codebases, briefs, and cross-functional team rituals',
      'Direct mentor check-ins throughout your internship term',
      'Smooth path to full-time conversion or stronger portfolio proof',
    ],
    ctaLabel: 'Explore Internship Paths',
    ctaTarget: '/contact',
  },
  {
    id: 'full-time',
    index: '02',
    title: 'Full-Time Opportunities',
    tagline: 'Step into long-term roles aligned with your technical strengths.',
    description:
      'We prepare you for the entire hiring loop—from technical architecture discussions and portfolio walkthroughs to salary conversations—connecting capable graduates with teams that value proven execution.',
    highlights: [
      'Curated role matching based on demonstrated project skills',
      'Mock technical and behavioral interviews with practitioners',
      'Offer navigation and first-90-days career guidance',
    ],
    ctaLabel: 'Prepare for Full-Time Roles',
    ctaTarget: '/contact',
  },
  {
    id: 'freelancing',
    index: '03',
    title: 'Freelancing',
    tagline: 'Build independent client income on your own schedule.',
    description:
      'Not every strong builder wants a traditional nine-to-five. Learn how to scope projects cleanly, price your expertise fairly, communicate with clients professionally, and sustain repeat freelance work.',
    highlights: [
      'Proposal framing, scoping templates, and client discovery practice',
      'Building trust through proof-of-work case studies',
      'Ongoing peer and mentor feedback on active engagements',
    ],
    ctaLabel: 'Launch a Freelance Track',
    ctaTarget: '/contact',
  },
  {
    id: 'industry-experience',
    index: '04',
    title: 'Industry Experience',
    tagline: 'Graduate with shipped work instead of isolated theory.',
    description:
      'Throughout your learning journey, you tackle realistic constraints—legacy systems, tight timelines, stakeholder trade-offs, and collaborative reviews—so day one on the job feels familiar.',
    highlights: [
      'Collaborative team sprints simulating modern company workflows',
      'Exposure to production tooling, documentation, and QA practices',
      'Verifiable project artifacts you can demonstrate live',
    ],
    ctaLabel: 'View Sample Tracks',
    ctaTarget: '/courses',
  },
  {
    id: 'career-mentorship',
    index: '05',
    title: 'Career Mentorship',
    tagline: 'Ongoing guidance rooted in shared outcomes.',
    description:
      'In the Gurukul spirit, mentorship does not stop when the last lesson ends. Receive honest perspective when choosing roles, navigating workplace growth, pivoting specializations, or mentoring newcomers.',
    highlights: [
      'One-on-one feedback sessions with working professionals',
      'Portfolio, GitHub, and resume critique tailored to target roles',
      'Long-term community grounded in mutual growth',
    ],
    ctaLabel: 'Connect with a Mentor',
    ctaTarget: '/contact',
  },
];

export const MODEL_PILLARS = [
  {
    number: '01.',
    title: 'Zero Upfront Cost',
    body: "Enroll in any of our courses completely free. If you try a skill and realize it isn't for you—or if you don't end up earning from it—you owe us nothing. Consider it a risk-free way to discover your true calling.",
  },
  {
    number: '02.',
    title: 'Modern Guru Dakshina (Capped at 10%)',
    body: 'Once our training helps you land a job, paid internship, or freelance income, you give back through a transparent Guru Dakshina model—strictly capped at under 10% of your earnings. How you structure your contribution is flexible, with zero pressure or hidden clauses.',
  },
  {
    number: '03.',
    title: 'Learn by Doing',
    body: "Theory alone doesn't build careers. Alongside your coursework, we connect you with real-world internships at our partner companies so you gain hands-on experience while you learn.",
  },
  {
    number: '04.',
    title: 'Tailored Career Pathways',
    body: 'After completing your program, we actively help transition you into paid internships, full-time roles, or independent freelancing—whichever path fits your strengths best.',
  },
  {
  number: '05.',
  title: 'Community That Grows Together',
  body: 'Join a network of learners and mentors where you can ask questions, team up on projects, and stay motivated throughout your journey.',
  },
  {
  number: '06.',
  title: 'Lifelong Learning Access',
  body: 'Technology keeps changing, so revisit lessons and updated resources even after your program ends, and keep your skills current.',
  },
];

export const HOME_STATS = [
  {
    numericValue: 0,
    prefix: '$',
    suffix: '',
    displayLabel: 'Upfront Tuition Fee',
    detail: 'Start learning without paying before you earn',
  },
  {
    numericValue: 10,
    prefix: '< ',
    suffix: '%',
    displayLabel: 'Guru Dakshina Cap',
    detail: 'Transparent share only after you start earning',
  },
  {
    numericValue: 6,
    prefix: '',
    suffix: ' Steps',
    displayLabel: 'Guided Learning Journey',
    detail: 'From discovering your interest to career launch',
  },
  {
    numericValue: 100,
    prefix: '',
    suffix: '%',
    displayLabel: 'Aligned Outcomes',
    detail: 'If you do not succeed, we do not succeed',
  },
];
