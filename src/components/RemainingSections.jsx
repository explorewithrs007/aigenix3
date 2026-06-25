import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, AnimatePresence, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import Button from './Button.jsx';

const problemMetrics = [
  {
    value: '62%',
    description: "of employees' time is spent on repetitive tasks that could be streamlined or automated.",
    source: 'Clockify Research',
    url: 'https://clockify.me/time-spent-on-recurring-tasks',
    ariaLabel: 'View Clockify research source'
  },
  {
    value: '45%',
    description: 'of work activities can be automated using existing technologies.',
    source: 'McKinsey Global Institute',
    url: 'https://www.mckinsey.com/mgi/our-research/a-future-that-works-automation-employment-and-productivity',
    ariaLabel: 'View McKinsey Global Institute research source'
  },
  {
    value: '68%',
    description: 'of workers regularly spend time on low-value, inefficient tasks.',
    source: 'Eagle Hill Consulting',
    url: 'https://www.eaglehillconsulting.com/news/workers-say-they-regularly-spend-time-on-low-value-inefficient-tasks/',
    ariaLabel: 'View Eagle Hill Consulting research source'
  }
];

const sectionReveal = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.2 },
  variants: {
    hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }
};

const aiSolutions = [
  {
    number: '01',
    title: 'AI Strategy',
    href: '/solutions/ai-strategy',
    body: 'Identify AI opportunities, assess readiness, prioritize use cases, and create a practical roadmap for adoption.',
    tags: ['Opportunity Discovery', 'ROI Planning', 'Roadmaps']
  },
  {
    number: '02',
    title: 'AI Agents & Chatbots',
    href: '/solutions/ai-agents-chatbots',
    body: 'Deploy customer support agents, internal copilots, knowledge assistants, and lead qualification chatbots.',
    tags: ['Support Agents', 'Knowledge Assistants', 'Lead Qualification']
  },
  {
    number: '03',
    title: 'Workflow Automation',
    href: '/solutions/workflow-automation',
    body: 'Automate repetitive processes, approvals, notifications, document handling, CRM updates, and manual task flows.',
    tags: ['Approvals', 'Documents', 'CRM Automation']
  },
  {
    number: '04',
    title: 'Systems Integrations',
    href: '/solutions/systems-integrations',
    body: 'Connect existing tools, APIs, data sources, and platforms into unified workflows with reliable synchronization.',
    tags: ['APIs', 'Data Sync', 'Unified Workflows']
  },
  {
    number: '05',
    title: 'Custom AI Software',
    href: '/solutions/custom-ai-software',
    body: 'Build bespoke AI applications, internal platforms, dashboards, and industry-specific systems around your workflows.',
    tags: ['AI Apps', 'Dashboards', 'Internal Platforms']
  },
  {
    number: '06',
    title: 'Growth Systems',
    href: '/solutions/growth-systems',
    body: 'Implement lead generation, sales automation, marketing automation, and lifecycle systems that improve conversion.',
    tags: ['Lead Generation', 'Sales Automation', 'Lifecycle']
  }
];

const framework = [
  {
    number: '01',
    title: 'Discover',
    type: 'discover',
    body: 'Identify opportunities, prioritize use cases, and define success metrics before implementation begins.'
  },
  {
    number: '02',
    title: 'Build',
    type: 'build',
    body: 'Develop AI agents, automations, integrations, and custom workflows tailored to your business operations.'
  },
  {
    number: '03',
    title: 'Deploy & Optimize',
    type: 'deploy',
    body: 'Launch systems, train teams, monitor performance, and continuously improve business outcomes.'
  }
];

const operationStatuses = [
  'Customer Support Agent',
  'Lead Qualification Agent',
  'Workflow Automation',
  'CRM Integration'
];

const operationMetrics = [
  {
    label: 'Operations',
    value: 24,
    suffix: '/7',
    progress: 100
  },
  {
    label: 'Time Saved',
    value: 67,
    suffix: '%',
    progress: 67
  },
  {
    label: 'Tasks Automated',
    value: 1248,
    progress: 82,
    formatter: (value) => Math.round(value).toLocaleString('en-US')
  }
];

const discoveryChecklist = [
  'AI Strategy',
  'AI Agents & Chatbots',
  'Workflow Automation',
  'Systems Integrations',
  'Custom AI Software',
  'Growth Systems'
];

const interestOptions = [
  'AI Strategy',
  'AI Agents & Chatbots',
  'Workflow Automation',
  'Systems Integrations',
  'Custom AI Software',
  'Growth Systems',
  'Not Sure Yet'
];

const companySizeOptions = ['1-10', '11-50', '51-200', '200+'];

const industryOptions = [
  'Healthcare',
  'Finance',
  'Manufacturing',
  'Logistics',
  'Professional Services',
  'Real Estate'
];

const industries = [
  {
    title: 'Healthcare',
    description: 'Automate patient intake, clinical admin, appointment workflows, and operational reporting across modern care teams.',
    stat: '40% less administrative load',
    cta: 'Explore Healthcare Solutions',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85',
    alt: 'Doctors reviewing modern healthcare technology'
  },
  {
    title: 'Finance',
    description: 'Connect data, reporting, approvals, and client operations into intelligent workflows built for accuracy and speed.',
    stat: '10x faster reporting cycles',
    cta: 'Explore Financial Automation',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    alt: 'Financial analytics dashboards on modern screens'
  },
  {
    title: 'Manufacturing',
    description: 'Coordinate production updates, quality checks, inventory signals, and factory operations with AI-assisted systems.',
    stat: '24/7 process visibility',
    cta: 'Explore Manufacturing Systems',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85',
    alt: 'Smart manufacturing and automation environment'
  },
  {
    title: 'Logistics',
    description: 'Improve routing, warehouse coordination, shipment updates, and exception handling with connected automation.',
    stat: '3x faster exception handling',
    cta: 'Explore Logistics Automation',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85',
    alt: 'Warehouse logistics and supply chain operations'
  },
  {
    title: 'Real Estate',
    description: 'Automate lead intake, property workflows, document collection, client follow-up, and deal-stage visibility.',
    stat: 'More responsive deal flow',
    cta: 'Explore Real Estate AI',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85',
    alt: 'Modern real estate interior and property technology'
  },
  {
    title: 'Professional Services',
    description: 'Streamline client onboarding, document workflows, knowledge retrieval, proposals, and internal delivery systems.',
    stat: 'Less manual coordination',
    cta: 'Explore Service Workflows',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',
    alt: 'Professional services team collaborating in a modern office'
  },
  {
    title: 'Education',
    description: 'Build intelligent systems for enrollment, student support, administrative workflows, and institutional reporting.',
    stat: 'Faster support response',
    cta: 'Explore Education Automation',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85',
    alt: 'Students using technology in a learning environment'
  },
  {
    title: 'Retail',
    description: 'Automate inventory signals, customer support, order operations, reporting, and multi-location workflow management.',
    stat: 'Connected store operations',
    cta: 'Explore Retail Systems',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85',
    alt: 'Retail operations and customer experience technology'
  }
];

const industryDetails = {
  Healthcare: {
    useCases: ['Patient intake', 'Scheduling', 'Admin reporting'],
    benefits: ['Less manual coordination', 'Faster response workflows']
  },
  Finance: {
    useCases: ['Approvals', 'Reporting', 'Client operations'],
    benefits: ['Cleaner data flow', 'Faster reporting cycles']
  },
  Manufacturing: {
    useCases: ['Quality checks', 'Inventory signals', 'Production updates'],
    benefits: ['Better visibility', 'Reduced process delays']
  },
  Logistics: {
    useCases: ['Shipment updates', 'Routing', 'Exception handling'],
    benefits: ['Faster coordination', 'Fewer manual handoffs']
  },
  'Professional Services': {
    useCases: ['Client onboarding', 'Document workflows', 'Knowledge retrieval'],
    benefits: ['Less delivery friction', 'More consistent operations']
  },
  'Real Estate': {
    useCases: ['Lead intake', 'Document collection', 'Follow-up'],
    benefits: ['More responsive deal flow', 'Cleaner pipeline visibility']
  }
};

const comparisonRows = [
  {
    outcome: 'Custom AI Capability',
    context: 'Build long-term operational advantage through tailored AI systems.',
    inHouse: 'Limited by internal capacity',
    consultants: 'Often template-led',
    aigenix: 'Production systems built around your workflows',
    detail: 'Build proprietary AI systems aligned with your operations, workflows, and business goals.'
  },
  {
    outcome: 'Faster Launch',
    context: 'Reduce time-to-market for AI initiatives.',
    inHouse: 'Competes with core work',
    consultants: 'Heavy discovery cycles',
    aigenix: 'Focused roadmap to launch',
    detail: 'Move from opportunity mapping to working systems with a delivery process built for speed and control.'
  },
  {
    outcome: 'Business Growth',
    context: 'Focus AI on revenue, operations, and customer experience.',
    inHouse: 'Technical priorities first',
    consultants: 'Strategy without ownership',
    aigenix: 'Commercial outcomes first',
    detail: 'Prioritize automations and agents that improve revenue workflows, service quality, and operating leverage.'
  },
  {
    outcome: 'Production-Ready Systems',
    context: 'Move beyond demos into real-world deployment.',
    inHouse: 'Prototype risk',
    consultants: 'Proofs of concept',
    aigenix: 'Built for deployment',
    detail: 'Design, test, document, and launch systems that can run inside real teams with real accountability.'
  },
  {
    outcome: 'Human Oversight',
    context: 'Maintain approvals, governance, and accountability.',
    inHouse: 'Depends on available process',
    consultants: 'Often under-specified',
    aigenix: 'Review paths by design',
    detail: 'Keep humans in the loop where judgment, compliance, approvals, and customer trust matter.'
  },
  {
    outcome: 'Long-Term Partnership',
    context: 'Continuous optimization, support, and adoption.',
    inHouse: 'Hard to maintain momentum',
    consultants: 'Project ends at handoff',
    aigenix: 'Continuous improvement',
    detail: 'Improve prompts, workflows, analytics, adoption, and system performance as your business evolves.'
  }
];

const faqs = [
  [
    'How do I know if my business is ready for AI?',
    'Most businesses already have processes that can benefit from AI and automation. During our discovery process, we identify repetitive tasks, operational bottlenecks, and opportunities where AI can create measurable value. You do not need existing AI experience to get started.'
  ],
  [
    'What types of AI solutions does Aigenix build?',
    'We design and implement AI agents, workflow automations, chatbots, business integrations, and custom software tailored to your operational needs and business goals.'
  ],
  [
    'How long does an AI automation project take?',
    'Project timelines depend on complexity. Simple automations can be delivered within a few weeks, while larger AI systems and custom integrations may take several months. During the initial strategy phase, we provide a clear roadmap and timeline.'
  ],
  [
    'Will AI replace my team?',
    'No. Our goal is to augment your team, not replace it. AI handles repetitive and time-consuming tasks, allowing employees to focus on higher-value work, decision-making, and customer relationships. AI automation is commonly used to improve efficiency and reduce manual workload.'
  ],
  [
    'Can Aigenix integrate with our existing tools?',
    'Yes. We can integrate AI solutions with your existing software stack, including CRMs, email platforms, databases, internal systems, and third-party applications.'
  ],
  [
    'What industries do you work with?',
    'Our solutions are designed to be industry-agnostic. We work with businesses across healthcare, real estate, finance, retail, education, and professional services.'
  ],
  [
    'How do we get started?',
    "The first step is a strategy call. We'll discuss your current workflows, challenges, and business goals to determine where AI and automation can create the greatest impact."
  ]
];

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="editorial-section-head">
      {eyebrow ? <p className="editorial-eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <article className="editorial-faq-item">
      <button type="button" onClick={onClick} aria-expanded={isOpen}>
        <span>{question}</span>
        <motion.i animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.24, ease: 'easeOut' }}>+</motion.i>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <p>{answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

function AnimatedRoiMetric({ target = 24 }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return undefined;

    const controls = animate(count, target, {
      duration: 2,
      ease: 'easeOut'
    });

    return () => controls.stop();
  }, [count, started, target]);

  return (
    <motion.strong
      initial={{ opacity: 0.72 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onViewportEnter={() => setStarted(true)}
    >
      ROI +<motion.span>{rounded}</motion.span>%
    </motion.strong>
  );
}

function DashboardMetric({ metric, index }) {
  const count = useMotionValue(0);
  const formatted = useTransform(count, (latest) => {
    if (metric.formatter) return metric.formatter(latest);
    return `${Math.round(latest)}${metric.suffix || ''}`;
  });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return undefined;

    const controls = animate(count, metric.value, {
      duration: 1.8,
      delay: index * 0.08,
      ease: 'easeOut'
    });

    return () => controls.stop();
  }, [count, index, metric, started]);

  return (
    <motion.article
      className="ai-ops-metric"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.48, delay: 0.18 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={() => setStarted(true)}
    >
      <strong><motion.span>{formatted}</motion.span></strong>
      <span>{metric.label}</span>
      <i>
        <motion.b
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: metric.progress / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, delay: 0.34 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </i>
    </motion.article>
  );
}

function EditorialQuoteSection() {
  const sectionRef = useRef(null);
  const quoteX = useMotionValue(0);
  const quoteY = useMotionValue(0);
  const smoothQuoteX = useSpring(quoteX, { stiffness: 90, damping: 24, mass: 0.35 });
  const smoothQuoteY = useSpring(quoteY, { stiffness: 90, damping: 24, mass: 0.35 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const particleY = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const lines = [
    <>If your team spends more time managing work</>,
    <>than doing work, something is <motion.span className="quote-accent">broken.</motion.span></>
  ];

  const handleQuoteMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 24;
    const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 24;
    quoteX.set(offsetX);
    quoteY.set(offsetY);
  };

  const resetQuote = () => {
    quoteX.set(0);
    quoteY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="editorial-section editorial-light editorial-blueprint quote-principle-section"
      onMouseMove={handleQuoteMove}
      onMouseLeave={resetQuote}
    >
      <motion.div className="quote-particles" style={{ y: particleY }} aria-hidden="true">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index} />
        ))}
      </motion.div>
      <motion.div
        className="editorial-inner quote-principle-inner"
        style={{ x: smoothQuoteX, y: smoothQuoteY }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.span
          className="quote-mark"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
          }}
          aria-hidden="true"
        >
          "
        </motion.span>
        <motion.blockquote
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } }
          }}
        >
          {lines.map((line, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
                }
              }}
            >
              {line}
            </motion.span>
          ))}
        </motion.blockquote>
        <motion.div
          className="quote-attribution"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <i aria-hidden="true" />
          <span>OUR OPERATING PRINCIPLE · AIGENIX FUTURE</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FrameworkIllustration({ type }) {
  if (type === 'discover') {
    return (
      <div className="framework-visual discover-visual" aria-hidden="true">
        <motion.div
          className="discover-system"
          whileHover={{ x: 6, y: -4 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <motion.span
            className="discover-center-pulse"
            animate={{ scale: [1, 1.08, 1], opacity: [0.58, 0.92, 0.58] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="discover-orbit"
            animate={{ rotate: 360 }}
            transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
          >
            <motion.svg
              className="discover-search-icon"
              viewBox="0 0 88 88"
              animate={{ rotate: -360 }}
              transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
            >
              <circle cx="35" cy="35" r="22" fill="none" stroke="currentColor" strokeWidth="5" />
              <path d="M51 51 L72 72" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="6" />
            </motion.svg>
            <span className="discover-opportunity node-one" />
            <span className="discover-opportunity node-two" />
            <span className="discover-opportunity node-three" />
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (type === 'build') {
    const workflowPaths = [
      'M260 82 C214 82 190 110 156 138',
      'M260 82 C306 82 330 110 364 138',
      'M260 154 C220 172 192 198 158 230',
      'M260 154 C304 174 330 200 362 230',
      'M260 154 C260 188 260 218 260 252'
    ];
    const pulsePath = workflowPaths.join(' ');

    return (
      <div className="framework-visual build-visual" aria-hidden="true">
        <svg viewBox="0 0 520 310" role="img">
          {workflowPaths.map((path, index) => (
            <motion.path
              key={path}
              d={path}
              fill="none"
              stroke="rgba(114, 135, 255, 0.55)"
              strokeWidth="2"
              strokeDasharray="10 12"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, delay: index * 0.12, ease: 'easeInOut' }}
            />
          ))}
          <circle className="workflow-pulse" r="4" fill="#f7f4eb">
            <animateMotion dur="7s" repeatCount="indefinite" path={pulsePath} />
          </circle>
        </svg>
        {['AI AGENT', 'CRM', 'WORKFLOW', 'EMAIL', 'DATABASE', 'OUTPUT'].map((label, index) => (
          <span key={label} className={`workflow-node node-${index}`}>
            {label}
          </span>
        ))}
        <span className="workflow-core" />
      </div>
    );
  }

  return (
    <div className="framework-visual deploy-visual" aria-hidden="true">
      <div className="deploy-dashboard">
        <div className="deploy-kpi-row">
          <span>ROI +24%</span>
          <span>Efficiency +65%</span>
          <span>24/7 Operations</span>
        </div>
        <div className="deploy-bars">
          {[42, 64, 76, 92, 70].map((height, index) => (
            <motion.span
              key={height}
              style={{ '--bar-height': `${height}%` }}
              initial={{ height: '18%' }}
              whileInView={{ height: `${height}%` }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 1.1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
        <svg className="performance-graph" viewBox="0 0 260 120" role="img">
          <motion.path
            d="M16 94 C58 82 70 50 106 62 C144 74 150 32 188 38 C218 43 224 24 246 18"
            fill="none"
            stroke="rgba(247, 244, 235, 0.86)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    </div>
  );
}

export function DiscoverySection() {
  const [formValues, setFormValues] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    interestedIn: '',
    industry: '',
    companySize: '',
    businessChallenge: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleDiscoveryChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
    setFormErrors((current) => ({ ...current, [name]: '' }));
    setFormSubmitted(false);
  };

  const handleDiscoverySubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formValues.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!formValues.workEmail.trim()) {
      nextErrors.workEmail = 'Work email is required.';
    } else if (!emailPattern.test(formValues.workEmail)) {
      nextErrors.workEmail = 'Enter a valid work email.';
    }
    if (!formValues.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!formValues.interestedIn) nextErrors.interestedIn = 'Select an area of interest.';
    if (!formValues.industry) nextErrors.industry = 'Select an industry.';
    if (!formValues.businessChallenge.trim()) nextErrors.businessChallenge = 'Tell us about your business challenge.';

    setFormErrors(nextErrors);
    setFormSubmitted(Object.keys(nextErrors).length === 0);
  };

  return (
    <motion.section {...sectionReveal} id="discovery" className="editorial-section editorial-light contact-discovery-section">
      <div className="editorial-inner contact-discovery-layout">
        <motion.div
          className="contact-discovery-copy"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="editorial-eyebrow">START THE CONVERSATION</p>
          <h2>Let's discuss your AI opportunities.</h2>
          <p>
            Tell us about your business goals and current challenges. We'll explore where AI and
            automation can create the biggest impact.
          </p>
          <div className="discovery-checklist" aria-label="Discovery topics">
            {discoveryChecklist.map((item) => (
              <span key={item}><i aria-hidden="true">✓</i>{item}</span>
            ))}
          </div>
          <small>Typically responds within 1 business day.</small>
        </motion.div>

        <motion.form
          className="discovery-form-card"
          onSubmit={handleDiscoverySubmit}
          noValidate
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="discovery-field">
            <label htmlFor="fullName">Full Name *</label>
            <input id="fullName" name="fullName" type="text" value={formValues.fullName} onChange={handleDiscoveryChange} aria-invalid={Boolean(formErrors.fullName)} aria-describedby={formErrors.fullName ? 'fullName-error' : undefined} />
            {formErrors.fullName ? <span id="fullName-error" className="field-error">{formErrors.fullName}</span> : null}
          </div>

          <div className="discovery-field">
            <label htmlFor="workEmail">Work Email *</label>
            <input id="workEmail" name="workEmail" type="email" value={formValues.workEmail} onChange={handleDiscoveryChange} aria-invalid={Boolean(formErrors.workEmail)} aria-describedby={formErrors.workEmail ? 'workEmail-error' : undefined} />
            {formErrors.workEmail ? <span id="workEmail-error" className="field-error">{formErrors.workEmail}</span> : null}
          </div>

          <div className="discovery-field">
            <label htmlFor="companyName">Company Name *</label>
            <input id="companyName" name="companyName" type="text" value={formValues.companyName} onChange={handleDiscoveryChange} aria-invalid={Boolean(formErrors.companyName)} aria-describedby={formErrors.companyName ? 'companyName-error' : undefined} />
            {formErrors.companyName ? <span id="companyName-error" className="field-error">{formErrors.companyName}</span> : null}
          </div>

          <div className="discovery-field">
            <label htmlFor="interestedIn">Interested In *</label>
            <select id="interestedIn" name="interestedIn" value={formValues.interestedIn} onChange={handleDiscoveryChange} aria-invalid={Boolean(formErrors.interestedIn)} aria-describedby={formErrors.interestedIn ? 'interestedIn-error' : undefined}>
              <option value="">Select a service</option>
              {interestOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {formErrors.interestedIn ? <span id="interestedIn-error" className="field-error">{formErrors.interestedIn}</span> : null}
          </div>

          <div className="discovery-field">
            <label htmlFor="industry">Industry *</label>
            <select id="industry" name="industry" value={formValues.industry} onChange={handleDiscoveryChange} aria-invalid={Boolean(formErrors.industry)} aria-describedby={formErrors.industry ? 'industry-error' : undefined}>
              <option value="">Select industry</option>
              {industryOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {formErrors.industry ? <span id="industry-error" className="field-error">{formErrors.industry}</span> : null}
          </div>

          <div className="discovery-field">
            <label htmlFor="companySize">Company Size</label>
            <select id="companySize" name="companySize" value={formValues.companySize} onChange={handleDiscoveryChange}>
              <option value="">Select size</option>
              {companySizeOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="discovery-field discovery-field-full">
            <label htmlFor="businessChallenge">Business Challenge *</label>
            <textarea id="businessChallenge" name="businessChallenge" value={formValues.businessChallenge} onChange={handleDiscoveryChange} placeholder="Describe your current processes, challenges, or goals." rows="5" aria-invalid={Boolean(formErrors.businessChallenge)} aria-describedby={formErrors.businessChallenge ? 'businessChallenge-error' : undefined} />
            {formErrors.businessChallenge ? <span id="businessChallenge-error" className="field-error">{formErrors.businessChallenge}</span> : null}
          </div>

          <Button as="button" type="submit" variant="primary" data-cursor-label="Send">
            Schedule Discovery Call
          </Button>

          <AnimatePresence>
            {formSubmitted ? (
              <motion.p className="discovery-success" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
                Thank you. We've received your inquiry and will reach out within one business day.
              </motion.p>
            ) : null}
          </AnimatePresence>
        </motion.form>
      </div>
    </motion.section>
  );
}

export default function RemainingSections() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeSolution, setActiveSolution] = useState(0);
  const [activeComparison, setActiveComparison] = useState(null);
  const [formValues, setFormValues] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    interestedIn: '',
    companySize: '',
    businessChallenge: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const solutionRefs = useRef([]);
  const displayedIndustries = [
    industries.find((industry) => industry.title === 'Healthcare'),
    industries.find((industry) => industry.title === 'Finance'),
    industries.find((industry) => industry.title === 'Manufacturing'),
    industries.find((industry) => industry.title === 'Logistics'),
    industries.find((industry) => industry.title === 'Professional Services'),
    industries.find((industry) => industry.title === 'Real Estate')
  ].filter(Boolean);
  const selectedIndustry = displayedIndustries[activeIndustry] || displayedIndustries[0];
  const selectedIndustryDetails = industryDetails[selectedIndustry.title] || { useCases: [], benefits: [] };
  const selectedSolution = aiSolutions[activeSolution];

  const handleSolutionNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.requestAnimationFrame(() => {
      if (window.__aigenixScrollTo) {
        window.__aigenixScrollTo(0, { immediate: true });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  useEffect(() => {
    let frame = null;

    const updateActiveSolution = () => {
      frame = null;
      const stickyPoint = 150;
      let nextIndex = 0;

      solutionRefs.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        if (rect.top <= stickyPoint) {
          nextIndex = index;
        }
      });

      setActiveSolution(nextIndex);
    };

    const requestUpdate = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateActiveSolution);
      }
    };

    updateActiveSolution();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  const handleDiscoveryChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
    setFormErrors((current) => ({ ...current, [name]: '' }));
    setFormSubmitted(false);
  };

  const handleDiscoverySubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formValues.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!formValues.workEmail.trim()) {
      nextErrors.workEmail = 'Work email is required.';
    } else if (!emailPattern.test(formValues.workEmail)) {
      nextErrors.workEmail = 'Enter a valid work email.';
    }
    if (!formValues.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!formValues.interestedIn) nextErrors.interestedIn = 'Select an area of interest.';
    if (!formValues.businessChallenge.trim()) nextErrors.businessChallenge = 'Tell us about your business challenge.';

    setFormErrors(nextErrors);
    setFormSubmitted(Object.keys(nextErrors).length === 0);
  };

  return (
    <>
      <motion.section {...sectionReveal} id="problem" className="editorial-section editorial-light editorial-blueprint">
        <div className="editorial-inner">
          <motion.div
            className="editorial-section-head"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="editorial-eyebrow">Why businesses struggle to scale</p>
            <h2>Manual work scales. So do mistakes.</h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 0.78, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.62, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              Most growing businesses don't have a people problem — they have disconnected systems,
              repetitive processes, and operational bottlenecks that slow growth.
            </motion.p>
          </motion.div>
          <div className="problem-metrics editorial-rule-grid">
            {problemMetrics.map((stat, index) => (
              <motion.article
                key={stat.source}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.58, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.description}</span>
                <small>{stat.source}</small>
                <a
                  href={stat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={stat.ariaLabel}
                  className="problem-source-link"
                >
                  <span className="problem-source-tooltip">View Research</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <section id="solutions" className="editorial-section editorial-light editorial-blueprint solutions-section">
        <div className="editorial-inner solutions-layout">
          <aside className="solutions-left">
            <motion.div
              className="solutions-left-copy"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="solutions-eyebrow">AI SOLUTIONS</p>
              <h2>AI systems designed<br />for business growth.</h2>
              <p>
                We combine strategy, automation, AI agents, integrations, and custom software into one scalable
                operating system that helps businesses work smarter and grow faster.
              </p>
              <div className="solutions-progress" aria-label={`Active solution: ${selectedSolution.title}`}>
                {aiSolutions.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    className={index === activeSolution ? 'active' : ''}
                    onClick={() => {
                      solutionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      setActiveSolution(index);
                    }}
                    aria-label={`View ${item.title}`}
                  />
                ))}
              </div>
            </motion.div>
          </aside>

          <div className="solutions-list">
            {aiSolutions.map((item, index) => {
              const isActive = index === activeSolution;

              return (
                <motion.a
                  key={item.title}
                  ref={(node) => {
                    solutionRefs.current[index] = node;
                  }}
                  href={item.href}
                  className={`solution-row ${isActive ? 'active' : ''}`}
                  aria-label={`View ${item.title} solution details`}
                  onClick={(event) => handleSolutionNavigate(event, item.href)}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: isActive ? 1 : 0.4, y: 0 }}
                  animate={{ opacity: isActive ? 1 : 0.45 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 8, opacity: 1 }}
                >
                  <span>{item.number}</span>
                  <div>
                    <motion.h3 animate={{ scale: isActive ? 1.02 : 1 }} transition={{ duration: 0.35, ease: 'easeOut' }}>
                      {item.title}
                    </motion.h3>
                    <p>{item.body}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <motion.section {...sectionReveal} id="process" className="editorial-section editorial-dark how-work-section">
        <div className="editorial-inner">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              eyebrow="HOW WE WORK"
              title="From Strategy to Scalable AI Systems"
              subtitle="A proven approach for identifying opportunities, building practical AI systems, and scaling adoption across your organization."
            />
          </motion.div>
          <div className="framework-grid">
            {framework.map((item, index) => (
              <motion.article
                key={item.title}
                className="framework-card"
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: [0.1, 0.25, 0.4][index], ease: 'easeOut' }}
                whileHover={{ y: -4 }}
              >
                <FrameworkIllustration type={item.type} />
                <div className="framework-card-copy">
                  <span>{item.number}</span>
                  <h3 className="process-card-title">{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section {...sectionReveal} id="about" className="editorial-section editorial-light">
        <div className="editorial-inner">
          <SectionHeading
            eyebrow="WHY AIGENIX FUTURE"
            title={<>Why businesses choose<br />Aigenix Future.</>}
            subtitle="Most AI initiatives stop at prototypes. We build production-ready systems that create measurable operational and commercial impact."
          />
          <motion.div
            className="comparison-board"
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
              event.currentTarget.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
            }}
          >
            <div className="comparison-header" aria-hidden="true">
              <span>Key Outcomes</span>
              <span>In-House</span>
              <span>Consultants</span>
              <span>Aigenix Future</span>
            </div>
            <div className="comparison-rows">
              {comparisonRows.map((row, index) => {
                const isActive = activeComparison === index;

                return (
                  <motion.article
                    key={row.outcome}
                    className={`comparison-row ${isActive ? 'is-active' : ''}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.28 }}
                    transition={{ duration: 0.36, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setActiveComparison(index)}
                    onMouseLeave={() => setActiveComparison(null)}
                    onFocus={() => setActiveComparison(index)}
                    tabIndex={0}
                  >
                    <div className="comparison-outcome">
                      <h3>{row.outcome}</h3>
                      <p>{row.context}</p>
                    </div>
                    <div className="comparison-cell muted">
                      <motion.span
                        className="comparison-indicator neutral"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.12 + index * 0.1 }}
                        aria-label="Limitation"
                      >
                        â—‹
                      </motion.span>
                      <p>{row.inHouse}</p>
                    </div>
                    <div className="comparison-cell muted">
                      <motion.span
                        className="comparison-indicator negative"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.18 + index * 0.1 }}
                        aria-label="Limitation"
                      >
                        âœ•
                      </motion.span>
                      <p>{row.consultants}</p>
                    </div>
                    <div className="comparison-cell aigenix">
                      <motion.span
                        className="comparison-indicator positive"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.24 + index * 0.1, type: 'spring', stiffness: 220, damping: 18 }}
                        aria-label="Aigenix advantage"
                      >
                        âœ“
                      </motion.span>
                      <p>{row.aigenix}</p>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          className="comparison-detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p>{row.detail}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section {...sectionReveal} id="impact" className="editorial-section editorial-light">
        <div className="editorial-inner case-editorial">
          <div>
            <SectionHeading
              eyebrow="POTENTIAL IMPACT"
              title="One workflow. Thousands of hours saved."
            />
            <p className="case-copy">
              Businesses that automate repetitive processes can reduce manual work, improve operational efficiency,
              and create faster, more consistent customer experiences.
            </p>
          </div>
          <motion.div
            className="case-dashboard ai-ops-dashboard"
            aria-label="AI operations product dashboard"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ai-ops-header">
              <div>
                <span>Live System</span>
                <h3>AI Operations Dashboard</h3>
              </div>
              <p><i aria-hidden="true" />Online</p>
            </div>

            <div className="ai-ops-interface">
              <div className="ai-ops-status-list">
                {operationStatuses.map((status, index) => (
                  <motion.article
                    key={status}
                    className="ai-ops-status"
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.42, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span aria-hidden="true">✓</span>
                    <p>{status}</p>
                    <i />
                  </motion.article>
                ))}
              </div>

              <div className="ai-ops-flow" aria-hidden="true">
                <svg viewBox="0 0 360 190" role="img">
                  <motion.path
                    d="M58 44 C116 40 124 92 180 92 C236 92 244 144 304 140"
                    fill="none"
                    stroke="rgba(49, 80, 245, 0.32)"
                    strokeWidth="2"
                    strokeDasharray="8 10"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.4, ease: 'easeInOut' }}
                  />
                  <circle className="ai-ops-flow-pulse" r="4" fill="#3150f5">
                    <animateMotion dur="5.5s" repeatCount="indefinite" path="M58 44 C116 40 124 92 180 92 C236 92 244 144 304 140" />
                  </circle>
                </svg>
                <span className="flow-node node-a">Input</span>
                <span className="flow-node node-b">Agent</span>
                <span className="flow-node node-c">Action</span>
              </div>
            </div>

            <div className="ai-ops-metrics">
              {operationMetrics.map((metric, index) => (
                <DashboardMetric key={metric.label} metric={metric} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      <EditorialQuoteSection />

      <motion.section {...sectionReveal} id="industries" className="editorial-section editorial-light">
        <div className="editorial-inner">
          <SectionHeading
            eyebrow="INDUSTRIES"
            title="Built for operations. Across industries."
          />
          <div className="industries-experience">
            <div className="industry-list" role="tablist" aria-label="Industries">
              {displayedIndustries.map((industry, index) => (
                <button
                  type="button"
                  key={industry.title}
                  role="tab"
                  className={activeIndustry === index ? 'is-active' : ''}
                  onMouseEnter={() => setActiveIndustry(index)}
                  onFocus={() => setActiveIndustry(index)}
                  onClick={() => setActiveIndustry(index)}
                  aria-pressed={activeIndustry === index}
                  aria-selected={activeIndustry === index}
                  aria-controls="industry-preview"
                  data-cursor="industry"
                  data-cursor-label="Explore"
                  data-cursor-image={industry.image}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {industry.title}
                </button>
              ))}
            </div>

            <div className="industry-preview-panel" id="industry-preview" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.article
                  key={selectedIndustry.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="industry-preview-image">
                    <motion.img
                      src={selectedIndustry.image}
                      alt={selectedIndustry.alt}
                      initial={{ scale: 1.06 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 1.03 }}
                      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <div className="industry-preview-copy">
                    <span>{selectedIndustry.stat}</span>
                    <h3>{selectedIndustry.title}</h3>
                    <p>{selectedIndustry.description}</p>
                    <ul className="industry-preview-outcomes" aria-label={`${selectedIndustry.title} outcomes`}>
                      {[
                        ...selectedIndustryDetails.benefits,
                        ...selectedIndustryDetails.useCases
                      ].slice(0, 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a className="industry-preview-cta" href="#contact">
                      {selectedIndustry.cta}
                    </a>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.section>

      {false && (
      <motion.section {...sectionReveal} id="about" className="editorial-section editorial-light">
        <div className="editorial-inner">
          <SectionHeading
            eyebrow="WHY AIGENIX FUTURE"
            title={<>Why businesses choose<br />Aigenix Future.</>}
            subtitle="Most AI initiatives stop at prototypes. We build production-ready systems that create measurable operational and commercial impact."
          />
          <motion.div
            className="comparison-board"
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
              event.currentTarget.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
            }}
          >
            <div className="comparison-header" aria-hidden="true">
              <span>Key Outcomes</span>
              <span>In-House</span>
              <span>Consultants</span>
              <span>Aigenix Future</span>
            </div>
            <div className="comparison-rows">
              {comparisonRows.map((row, index) => {
                const isActive = activeComparison === index;

                return (
                  <motion.article
                    key={row.outcome}
                    className={`comparison-row ${isActive ? 'is-active' : ''}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.28 }}
                    transition={{ duration: 0.36, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setActiveComparison(index)}
                    onMouseLeave={() => setActiveComparison(null)}
                    onFocus={() => setActiveComparison(index)}
                    tabIndex={0}
                  >
                    <div className="comparison-outcome">
                      <h3>{row.outcome}</h3>
                      <p>{row.context}</p>
                    </div>
                    <div className="comparison-cell muted">
                      <motion.span
                        className="comparison-indicator neutral"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.12 + index * 0.1 }}
                        aria-label="Limitation"
                      >
                        ○
                      </motion.span>
                      <p>{row.inHouse}</p>
                    </div>
                    <div className="comparison-cell muted">
                      <motion.span
                        className="comparison-indicator negative"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.18 + index * 0.1 }}
                        aria-label="Limitation"
                      >
                        ✕
                      </motion.span>
                      <p>{row.consultants}</p>
                    </div>
                    <div className="comparison-cell aigenix">
                      <motion.span
                        className="comparison-indicator positive"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.24 + index * 0.1, type: 'spring', stiffness: 220, damping: 18 }}
                        aria-label="Aigenix advantage"
                      >
                        ✓
                      </motion.span>
                      <p>{row.aigenix}</p>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          className="comparison-detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p>{row.detail}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.section>
      )}

      <section id="faq" className="editorial-section editorial-light">
        <div className="editorial-inner faq-editorial-layout">
          <motion.div
            className="faq-left"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="editorial-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
            <h2>Questions before<br />you automate.</h2>
            <p>
              Everything you need to know about implementing AI, automation, and custom systems within your business.
            </p>
            <Button
              href="mailto:hello@aigenixfuture.com?subject=Strategy%20call"
              variant="primary"
              data-cursor-label="Book"
            >
              Book Strategy Call
            </Button>
          </motion.div>
          <motion.div
            className="editorial-faq-list"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {faqs.map(([question, answer], index) => (
              <FAQItem
                key={question}
                question={question}
                answer={answer}
                isOpen={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <DiscoverySection />
      <motion.section {...sectionReveal} id="contact" className="editorial-section final-editorial-cta">
        <div className="editorial-inner cta-content">
          <h2 className="cta-heading">
            Ready to automate
            <br />
            what slows you down?
          </h2>
          <p>
            We build AI systems, automation workflows, and operational infrastructure that help
            businesses scale with confidence.
          </p>
          <div className="hero-actions reference-actions final-actions cta-actions">
            <Button
              href="mailto:hello@aigenixfuture.com?subject=Strategy%20call"
              variant="primary"
              data-cursor-label="Explore"
            >
              Book Strategy Call
            </Button>
            <Button
              href="#impact"
              variant="secondary"
              data-cursor-label="View"
            >
              View Potential Impact
            </Button>
          </div>
        </div>
      </motion.section>
    </>
  );
}
