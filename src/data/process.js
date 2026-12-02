export const PHASE_STEPS = [
  {
    id: 'A1',
    phase: 'A',
    icon: 'compass',
    title: 'Specifications & Planning',
    description: 'We define your goals, understand your users, and turn your vision into a clear product roadmap.',
  },
  {
    id: 'A2',
    phase: 'A',
    icon: 'layers',
    title: 'Designs, Wireframe & Prototype',
    description:'We shape ideas into intuitive user journeys, polished interfaces, and interactive prototypes.',
  },
  {
    id: 'A3',
    phase: 'A',
    icon: 'clock',
    title: 'Estimates & Timeline',
    description: 'We map milestones, resources, budgets, and delivery timelines before development begins.',
  },
  {
    id: 'B1',
    phase: 'B',
    icon: 'code2',
    title: 'Build',
    description: 'Our engineering team transforms approved designs into scalable, reliable, production-ready software.',
  },
  {
    id: 'B2',
    phase: 'B',
    icon: 'shieldCheck',
    title: 'Test',
    description: 'We validate every experience through functional, performance, compatibility, and security testing.',
  },
  {
    id: 'B3',
    phase: 'B',
    icon: 'rocket',
    title: 'Deploy',
    description: 'We launch your product with carefully managed releases, cloud infrastructure, and live monitoring.',
  },
  {
    id: 'B4',
    phase: 'B',
    icon: 'lineChart',
    title: 'Measure',
    description: 'We turn real-world usage and performance data into meaningful product improvements.',
  },
  {
    id: 'B5',
    phase: 'B',
    icon: 'wrench',
    title: 'Maintain',
    description: 'We keep your product secure, stable, and evolving with proactive support and continuous updates.',
  },
];

export const PHASE_DETAILS = {
  A1: {
    title: 'Specifications & Planning',
    paragraph: 'We begin with an in-depth discovery process aimed at defining the full scope of the project. This includes understanding your users, business objectives, and functional requirements. Our team collaborates closely with stakeholders to ensure no detail is overlooked. We identify what problems the product solves, how users will interact with it, and what success looks like. From this, we produce a detailed specifications document and roadmap that drives the entire project forward with clarity and purpose.',
    subtitle: 'What we do:',
    items: [
      'Facilitate discovery workshops to capture all business & functional needs',
      'Define user personas, user journeys, and core functionalities',
      'Recommend optimal technology stack and cloud system architecture',
      'Prioritize features using the 80/20 principle for value-first delivery',
      'Plan for future scalability, integrations, and third-party dependencies',
    ],
    outcome: 'A clearly defined technical and functional foundation',
    tools: ['Notion', 'Miro', 'Jira', 'Confluence'],
  },

  A2: {
    title: 'Designs, Wireframe & Prototype',
    paragraph: 'After defining scope, we move into a highly visual phase where ideas become tangible. Our UI/UX designers build user flows and wireframes that outline how users interact with your product. These evolve into high-fidelity prototypes that look and behave like the real application. This step is critical for validating user experience and aligning stakeholders before development begins.',
    subtitle: 'What we create:',
    items: [
      'Low-fidelity wireframes for layout and structural hierarchy',
      'User journey maps to guide smooth navigation and interaction flow',
      'High-fidelity clickable prototypes simulating the final product',
      'Interactive component design system for unified cross-platform branding',
    ],
    outcome: 'Validated, interactive prototypes and design system',
    tools: ['Figma', 'Adobe XD', 'Illustrator', 'Principle'],
  },

  A3: {
    title: 'Estimates & Timeline',
    paragraph: 'With approved designs and complete specifications, we construct a granular sprint roadmap. We break down the product backlog into two-week milestones, allocate specialized engineering resources, define test suites, and outline risk-mitigation contingencies.',
    subtitle: 'Sprint planning:',
    items: [
      'Granular story estimation and resource allocation',
      'Two-week agile sprint schedules and release milestones',
      'Risk assessment, security audit planning, and third-party SLA buffers',
      'Transparent budget breakdown and clear project sign-offs',
    ],
    outcome: 'Predictable delivery roadmap with clear milestones',
    tools: ['Linear', 'Jira', 'GitHub Projects', 'Slack'],
  },

  B1: {
    title: 'Build',
    paragraph: 'Our engineers transform designs and architectures into clean, robust, production-ready code. Following test-driven development (TDD) and clean architecture, frontend and backend specialists work synchronously across rapid sprint cycles.',
    subtitle: 'Engineering execution:',
    items: [
      'Clean, modular component architecture using modern frameworks',
      'Scalable microservice APIs and resilient database schemas',
      'Automated CI/CD deployment pipelines with strict linting and code checks',
      'Daily asynchronous standups and bi-weekly milestone demos',
    ],
    outcome: 'High-performance, maintainable code engineered to scale',
    tools: ['React', 'Node.js', 'Flutter', 'PostgreSQL', 'Docker'],
  },

  B2: {
    title: 'Test',
    paragraph: 'Quality assurance is integrated into every phase, not treated as an afterthought. We conduct automated unit tests, cross-browser audits, mobile hardware checks, performance profiling, and rigorous security penetration evaluations.',
    subtitle: 'Verification procedures:',
    items: [
      'Automated unit, integration, and end-to-end regression suites',
      'Cross-platform testing on real iOS and Android physical devices',
      'Lighthouse performance audits, latency profiling, and load tests',
      'Security vulnerability scans and OWASP compliance auditing',
    ],
    outcome: 'Reliable software with thoroughly tested functionality',
    tools: ['Jest', 'Cypress', 'Playwright', 'Postman', 'Sentry'],
  },

  B3: {
    title: 'Deploy',
    paragraph: 'Launch day is executed with precision. We set up zero-downtime rolling deployments, configure CDN edge caching, publish iOS and Android builds to app store tracks, and initiate real-time infrastructure telemetry.',
    subtitle: 'Release operations:',
    items: [
      'Zero-downtime cloud deployments on AWS / GCP infrastructures',
      'Apple App Store and Google Play Store submission and review handling',
      'DNS routing, SSL certificates, and Cloudflare CDN caching',
      'Real-time error tracking and automated alert dispatching',
    ],
    outcome: 'A carefully managed launch ready for real-world users',
    tools: ['AWS', 'Cloudflare', 'App Store Connect', 'Google Play Console'],
  },

  B4: {
    title: 'Measure',
    paragraph: 'Launch is just the starting line. We analyze real user analytics, conversion funnels, API latencies, server utilization, and user retention to uncover optimization opportunities and guide continuous iteration.',
    subtitle: 'Performance tracking:',
    items: [
      'Product telemetry and user engagement funnel analytics',
      'Server performance, throughput metrics, and database query profiling',
      'Qualitative user feedback review and feature heatmaps',
      'Data-driven recommendations for next iteration cycles',
    ],
    outcome: 'Actionable data intelligence driving ongoing growth',
    tools: ['Google Analytics 4', 'Mixpanel', 'Datadog', 'Hotjar'],
  },

  B5: {
    title: 'Maintain',
    paragraph: 'Software is a living product. We provide proactive monitoring, routine dependency updates, security patches, SLA-backed emergency responses, and continuous feature expansion.',
    subtitle: 'Ongoing maintenance:',
    items: [
      '24/7 server and uptime health monitoring',
      'Routine security audits and dependency upgrades',
      'Dedicated SLA support and rapid bug resolution',
      'Roadmap refinement for future phases and feature builds',
    ],
    outcome: 'Peace of mind, high availability, and sustained longevity',
    tools: ['Sentry', 'PagerDuty', 'Grafana', 'New Relic'],
  },
};