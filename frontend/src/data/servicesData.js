export const serviceCatalog = [
  {
    category: 'Infrastructure & Cloud',
    track: 'teal',
    summary: 'Core uptime, secure cloud migrations, and resilient networks.',
    items: [
      {
        title: 'Managed Services',
        desc: 'Proactive IT systems monitoring & management',
        icon: 'bi-gear-wide-connected',
        tag: '24/7 NOC',
      },
      {
        title: 'Cloud Solutions',
        desc: 'Scalable AWS/Azure setup & cloud migration',
        icon: 'bi-cloud-check',
        tag: 'Hybrid & DR',
      },
      {
        title: 'Cyber Security',
        desc: 'Advanced VAPT audits & threat prevention',
        icon: 'bi-shield-check',
        tag: 'Zero Trust',
      },
      {
        title: 'IT Infrastructure Services',
        desc: 'Enterprise networking & server solutions',
        icon: 'bi-hdd-rack',
        tag: 'LAN/WAN & Racks',
      },
    ],
  },
  {
    category: 'Development & Advisory',
    track: 'amber',
    summary: 'Custom engineering, rapid L1–L3 support, and smart sourcing.',
    items: [
      {
        title: 'Software Development',
        desc: 'Custom apps, APIs & system integrations',
        icon: 'bi-code-slash',
        tag: 'Web & APIs',
      },
      {
        title: 'Technical Helpdesk',
        desc: '24/7 technical support & issue resolution',
        icon: 'bi-life-preserver',
        tag: 'L1–L3 Desk',
      },
      {
        title: 'IT Consulting & Strategy',
        desc: 'Expert roadmaps & technical advisory',
        icon: 'bi-lightbulb',
        tag: 'Architecture',
      },
      {
        title: 'Procurement Services',
        desc: 'Smart hardware & software vendor sourcing',
        icon: 'bi-pc-display',
        tag: 'Lifecycle',
      },
    ],
  },
  {
    category: 'Intelligence & Growth',
    track: 'teal',
    summary: 'Actionable analytics, unified collaboration, and team upskilling.',
    items: [
      {
        title: 'Business Intelligence',
        desc: 'Analytics dashboards & data insights',
        icon: 'bi-graph-up-arrow',
        tag: 'Reporting',
      },
      {
        title: 'Unified Communications',
        desc: 'Enterprise voice, chat & collaboration tools',
        icon: 'bi-telephone-inbound',
        tag: 'VoIP & Sync',
      },
      {
        title: 'Corporate Training',
        desc: 'Tailored technical upskilling programs',
        icon: 'bi-easel',
        tag: 'Workshops',
      },
    ],
  },
];

export const SERVICE_OPTIONS = [
  ...serviceCatalog.flatMap((group) => group.items.map((item) => item.title)),
  'Careers / Job Application',
  'General Inquiry',
];

export const process = [
  {
    step: '01',
    phase: 'Week 1',
    icon: 'bi-search',
    title: 'Discovery & Topology Audit',
    detail:
      'Inventory assets, map dependencies, and identify single points of failure across offices and cloud.',
    deliverables: ['Asset & license inventory', 'Network & risk baseline'],
  },
  {
    step: '02',
    phase: 'Week 2',
    icon: 'bi-diagram-3',
    title: 'Reference Architecture',
    detail:
      'Define network zones, IAM policies, backup schedules, escalation paths, and SLA runbooks.',
    deliverables: ['Security & DR blueprint', 'Migration & rollback plan'],
  },
  {
    step: '03',
    phase: 'Week 3–4',
    icon: 'bi-rocket-takeoff',
    title: 'Staged Cutover',
    detail:
      'Execute planned maintenance windows with verified rollback checkpoints and live telemetry.',
    deliverables: ['Zero-surprise go-live', 'Post-cutover verification'],
  },
  {
    step: '04',
    phase: 'Ongoing',
    icon: 'bi-activity',
    title: 'Continuous Telemetry',
    detail:
      'Track latency, uptime, patch drift, and monthly capacity reviews with one accountable team.',
    deliverables: ['24/7 NOC alert triage', 'Monthly executive report'],
  },
];
