import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button.jsx';
import Hero from '../components/Hero.jsx';
import RemainingSections, { DiscoverySection } from '../components/RemainingSections.jsx';

const reveal = {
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

const solutions = [
  {
    title: 'AI Strategy',
    href: '/services/ai-strategy',
    copy: 'Identify high-impact opportunities, prioritize use cases, and create a practical roadmap for AI adoption.',
    preview: 'Discover -> Prioritize -> Roadmap'
  },
  {
    title: 'AI Agents & Chatbots',
    href: '/services/ai-agents',
    copy: 'Deploy intelligent assistants that automate support, research, qualification, and internal operations.',
    preview: 'Query -> Retrieve -> Respond'
  },
  {
    title: 'Workflow Automation',
    href: '/services/workflow-automation',
    copy: 'Streamline repetitive processes, approvals, handoffs, and operational workflows.',
    preview: 'Trigger -> Process -> Outcome'
  },
  {
    title: 'Systems Integrations',
    href: '/services/systems-integrations',
    copy: 'Connect CRMs, communication tools, finance systems, and business applications into one ecosystem.',
    preview: 'Source -> Sync -> Monitor'
  },
  {
    title: 'Custom AI Software',
    href: '/services/custom-ai-software',
    copy: 'Build custom platforms, dashboards, and AI-powered applications tailored to your workflows.',
    preview: 'Requirements -> Build -> Deploy'
  },
  {
    title: 'Growth Systems',
    href: '/services/growth-systems',
    copy: 'Implement AI systems that improve lead generation, conversion, reporting, and business growth.',
    preview: 'Capture -> Convert -> Retain'
  }
];

export const servicePages = {
  'ai-strategy': {
    eyebrow: 'SOLUTION',
    title: 'AI Strategy.',
    copy: 'Prioritize high-impact AI opportunities, align stakeholders, and create a practical roadmap for adoption before implementation begins.',
    pains: [
      ['Unclear priorities', 'Teams see AI potential but struggle to decide where it should create value first.'],
      ['Disconnected initiatives', 'Pilots happen in silos without an operating model for scale.'],
      ['No success metrics', 'Projects move forward without clear measures of productivity, speed, or customer impact.']
    ],
    useCases: ['AI Roadmaps', 'Use Case Discovery', 'Workflow Audits', 'Stakeholder Alignment', 'Pilot Planning', 'Governance', 'Success Metrics', 'Adoption Planning'],
    faqs: [
      ['How do we know where to start?', 'We audit workflows, tools, data, and bottlenecks to identify the highest-leverage AI opportunities.'],
      ['Do we need existing AI experience?', 'No. The strategy phase is designed to create clarity before any technical build begins.'],
      ['What does the roadmap include?', 'A practical sequence of use cases, implementation priorities, success metrics, and adoption recommendations.']
    ]
  },
  'workflow-automation': {
    eyebrow: 'SOLUTION',
    title: 'Workflow Automation.',
    copy: 'Automate repetitive business processes across teams so work moves faster, errors decrease, and teams spend more time on high-value work.',
    pains: [
      ['Manual handoffs', 'Data is copied between systems and follow-ups depend on people remembering every step.'],
      ['Slow approvals', 'Routine decisions wait in inboxes and create unnecessary operational drag.'],
      ['Disconnected tools', 'Teams work across separate systems without a reliable workflow layer.'],
      ['Reporting delays', 'Updates and dashboards require manual collection before leaders can act.']
    ],
    useCases: ['Lead Qualification', 'CRM Updates', 'Proposal Generation', 'Invoice Processing', 'Internal Approvals', 'Reporting', 'Scheduling', 'Follow-up Sequences'],
    faqs: [
      ['How long does workflow automation take?', 'Focused automations can often be scoped and launched in weeks, while larger workflow systems take longer.'],
      ['Can automation connect to our current tools?', 'Yes. We design workflows around your existing CRM, email, forms, databases, and internal systems.'],
      ['Do we own the system?', 'Yes. We build durable operational systems around your business processes and document how they work.']
    ]
  },
  'ai-agents': {
    eyebrow: 'SOLUTION',
    title: 'AI Agents & Chatbots.',
    copy: 'Deploy AI assistants that handle research, drafting, intake, support, qualification, reminders, and repetitive internal workflows.',
    pains: [
      ['Repeated questions', 'Teams answer the same customer or internal questions every day.'],
      ['Slow response times', 'Leads and support requests wait while teams switch between tools.'],
      ['Knowledge gaps', 'Important SOPs, policies, and project information are hard to find.'],
      ['Low-value admin', 'Employees spend time drafting, triaging, and chasing routine tasks.']
    ],
    useCases: ['Customer Support', 'Internal Knowledge Assistants', 'Lead Intake', 'Drafting', 'Research', 'Reminders', 'Ticket Triage', 'Sales Enablement'],
    faqs: [
      ['Will AI replace our team?', 'No. We use agents to reduce repetitive work so teams can focus on judgment, relationships, and higher-value tasks.'],
      ['Can agents use our internal knowledge?', 'Yes. Agents can be connected to approved documents, SOPs, and business systems with proper guardrails.'],
      ['Can we review outputs before action?', 'Yes. We can design human approval paths for sensitive or high-impact tasks.']
    ]
  },
  integrations: {
    eyebrow: 'SOLUTION',
    title: 'Systems Integrations.',
    copy: 'Connect existing tools, APIs, data sources, and business systems so information moves reliably across your operating stack.',
    pains: [
      ['Scattered data', 'Important business context lives across CRMs, spreadsheets, inboxes, and documents.'],
      ['Duplicate entry', 'Teams update the same information in multiple places.'],
      ['Limited visibility', 'Leaders lack a connected view of workflows, customers, and outcomes.']
    ],
    useCases: ['CRM Sync', 'Email Workflows', 'Document Processing', 'Database Updates', 'Form Routing', 'API Connections', 'Dashboard Feeds', 'Knowledge Systems'],
    faqs: [
      ['Which tools can you integrate?', 'We commonly connect CRMs, email platforms, databases, documents, forms, and third-party business software.'],
      ['Do integrations require replacing our stack?', 'No. The goal is to connect and improve the tools your team already uses.'],
      ['How do you handle sensitive data?', 'We scope access carefully and design systems around approved data sources and practical controls.']
    ]
  },
  'custom-software': {
    eyebrow: 'SOLUTION',
    title: 'Custom AI Software.',
    copy: 'Build bespoke AI applications, internal platforms, custom dashboards, and industry-specific systems tailored to your business model.',
    pains: [
      ['Generic tools do not fit', 'Off-the-shelf software forces teams into workflows that do not match how the business operates.'],
      ['Manual workarounds', 'Teams rely on spreadsheets, duplicate entry, and disconnected side processes.'],
      ['Hard to scale', 'Existing systems cannot support the next stage of operational complexity.']
    ],
    useCases: ['Internal Platforms', 'AI Dashboards', 'Client Portals', 'Workflow Apps', 'Document Tools', 'Operations Hubs', 'Custom CRMs', 'Decision Systems'],
    faqs: [
      ['When does custom software make sense?', 'It makes sense when your workflow is valuable, repeated, and not well served by existing tools.'],
      ['Can custom software include AI agents?', 'Yes. We can embed AI assistants, automations, integrations, and analytics into one platform.'],
      ['Will our team be trained?', 'Yes. Launch support and documentation are part of making the system useful after delivery.']
    ]
  },
  'growth-systems': {
    eyebrow: 'SOLUTION',
    title: 'Growth Systems.',
    copy: 'Build connected AI-powered systems that improve lead capture, qualification, follow-up, reporting, and customer experience as your business scales.',
    pains: [
      ['Leads fall through gaps', 'Opportunities are missed when intake, follow-up, and handoffs depend on manual tracking.'],
      ['Slow sales operations', 'Teams spend time updating records, chasing context, and preparing repetitive communication.'],
      ['Disconnected growth data', 'Marketing, sales, and operations lack a shared view of pipeline movement and outcomes.'],
      ['Inconsistent follow-up', 'Prospects and customers receive different experiences depending on team capacity.']
    ],
    useCases: ['Lead Capture', 'Pipeline Automation', 'Follow-up Systems', 'Sales Enablement', 'Customer Onboarding', 'Revenue Reporting', 'Lifecycle Workflows', 'Growth Dashboards'],
    faqs: [
      ['What is a growth system?', 'It is a connected operating layer across lead capture, qualification, follow-up, customer workflows, and reporting.'],
      ['Can this work with our CRM?', 'Yes. Growth systems are designed around your current CRM, forms, email, calendars, and reporting tools.'],
      ['Is this only for sales teams?', 'No. We can support marketing, sales, customer success, operations, and leadership workflows together.']
    ]
  }
};

const serviceDetailContent = {
  'ai-strategy': {
    visual: 'strategy',
    heroWorkflow: [
      ['01', 'Research', 'Market signals', 'Day 1'],
      ['02', 'Discovery', 'Workflow audit', 'Day 2-5', true],
      ['03', 'Prioritization', 'Impact scoring', 'Day 6-9'],
      ['04', 'Roadmap', 'Sequenced plan', 'Day 10-14'],
      ['05', 'Alignment', 'Stakeholder buy-in', 'Review'],
      ['06', 'Adoption Plan', 'Rollout guidance', 'Next step']
    ],
    challengeTitle: 'AI opportunities are everywhere. Priority is the hard part.',
    challengeCopy: 'Strategy work turns broad AI interest into a practical roadmap your leadership team can fund, sequence, and measure.',
    deliverablesTitle: 'Strategic assets that guide real implementation.',
    deliverables: ['AI Opportunity Map', 'Use Case Scorecard', 'Readiness Assessment', 'Executive Roadmap', 'ROI Planning', 'Measurement Plan', 'Adoption Strategy', 'Governance Notes'],
    applications: ['Executive Planning', 'Operations', 'Healthcare', 'Finance', 'Real Estate', 'Education', 'SaaS', 'Professional Services'],
    flowTitle: 'How AI strategy becomes an operating roadmap.',
    flow: [
      ['01', 'Map Workflows', 'Understand where work slows down and where decisions repeat.'],
      ['02', 'Score Opportunities', 'Rank use cases by impact, feasibility, risk, and adoption effort.'],
      ['03', 'Model ROI', 'Estimate value, effort, readiness, and measurable business impact.'],
      ['04', 'Align Stakeholders', 'Create a roadmap leadership can understand and teams can execute.'],
      ['05', 'Plan Adoption', 'Clarify governance, training needs, risks, and rollout sequencing.']
    ],
    showIntegrations: false,
    outcomes: [
      ['Clear Priorities', 'Leadership knows which AI opportunities are worth building first.'],
      ['Lower Adoption Risk', 'Roadmaps clarify scope, ownership, constraints, and measurable outcomes.'],
      ['Faster Buy-In', 'Teams align around practical use cases instead of abstract AI ideas.'],
      ['Better Investment Decisions', 'Resources move toward workflows with the highest operational leverage.']
    ],
    caseStudy: {
      challenge: 'A growing services company had multiple AI ideas but no shared way to prioritize them.',
      solution: 'Aigenix mapped workflows, scored opportunities, and defined a phased roadmap for the first automation pilots.',
      outcome: 'The team moved from scattered experiments to a focused implementation plan with clear owners and measurable targets.'
    }
  },
  'workflow-automation': {
    visual: 'workflow',
    heroWorkflow: [
      ['01', 'Trigger', 'Form / CRM / email', 'Instant'],
      ['02', 'AI Processing', 'Rules + context', '< 1 sec', true],
      ['03', 'CRM Update', 'Clean records', 'Instant'],
      ['04', 'Notifications', 'Team routing', '< 1 sec'],
      ['05', 'Approval', 'Human review', 'Optional'],
      ['06', 'Outcome', 'Work complete', 'Live']
    ],
    challengeTitle: 'Manual handoffs slow down the work your team already knows how to do.',
    challengeCopy: 'Workflow automation removes repetitive steps, duplicate updates, approval delays, and status-chasing from daily operations.',
    deliverablesTitle: 'Automation systems built around operational motion.',
    deliverables: ['CRM Automation', 'Approval Routing', 'Proposal Generation', 'Invoice Processing', 'Document Workflows', 'Reporting Automation', 'Follow-Up Sequences', 'Task Notifications'],
    applications: ['Operations', 'Sales', 'Finance', 'Healthcare', 'Real Estate', 'Education', 'Customer Success', 'Professional Services'],
    flowTitle: 'How automation moves work from request to completion.',
    flow: [
      ['01', 'Trigger', 'A form, email, CRM update, or document starts the workflow.'],
      ['02', 'Route', 'Business rules send the request to the right system or person.'],
      ['03', 'Process', 'Automation updates records, drafts outputs, and prepares approvals.'],
      ['04', 'Notify', 'Teams receive the right context without chasing status.'],
      ['05', 'Report', 'Dashboards capture completion, bottlenecks, and performance trends.']
    ],
    showIntegrations: true,
    outcomes: [
      ['Less Manual Work', 'Teams spend less time copying data and chasing routine steps.'],
      ['Faster Cycle Times', 'Approvals, updates, and handoffs move with fewer delays.'],
      ['Cleaner Data', 'Systems stay synchronized with fewer human-entry errors.'],
      ['More Visibility', 'Leaders can see where work stands without asking for updates.']
    ],
    caseStudy: {
      challenge: 'A sales operations team relied on spreadsheets and manual CRM updates after every lead interaction.',
      solution: 'Aigenix built automated intake, qualification, CRM updates, and follow-up sequences.',
      outcome: 'The team reduced repetitive admin work and improved lead response consistency across the pipeline.'
    }
  },
  'ai-agents': {
    visual: 'agents',
    heroWorkflow: [
      ['01', 'User Query', 'Chat / form / ticket', 'Instant'],
      ['02', 'Intent', 'Context detection', '< 1 sec', true],
      ['03', 'Knowledge', 'Docs + CRM', '< 1 sec'],
      ['04', 'Decision', 'Guardrails', 'Review'],
      ['05', 'Response', 'Answer / action', 'Instant'],
      ['06', 'Learn', 'Feedback loop', 'Ongoing']
    ],
    challengeTitle: 'Teams lose time answering, drafting, triaging, and searching for the same information.',
    challengeCopy: 'AI agents and chatbots handle repetitive conversations and internal tasks while keeping people in control of important decisions.',
    deliverablesTitle: 'Agents that support customers, teams, and operations.',
    deliverables: ['Customer Support Agent', 'Lead Qualification Agent', 'Knowledge Assistant', 'Sales Copilot', 'Research Assistant', 'Ticket Triage Agent', 'Operations Agent', 'Internal Helpdesk Bot'],
    applications: ['Customer Support', 'Sales', 'Operations', 'Healthcare', 'Education', 'SaaS', 'Real Estate', 'Professional Services'],
    flowTitle: 'How an AI agent turns a request into action.',
    flow: [
      ['01', 'Capture Input', 'The agent receives a message, request, ticket, or internal prompt.'],
      ['02', 'Understand Context', 'It identifies intent, customer details, workflow state, and constraints.'],
      ['03', 'Retrieve Knowledge', 'Approved documents, policies, CRM records, or FAQs provide context.'],
      ['04', 'Execute Action', 'The agent drafts, routes, answers, updates, or prepares a handoff.'],
      ['05', 'Improve', 'Feedback loops refine responses, escalation paths, and useful actions.']
    ],
    showIntegrations: true,
    outcomes: [
      ['Faster Responses', 'Customers and teams get answers without waiting on manual triage.'],
      ['Consistent Knowledge', 'Agents use approved context instead of scattered tribal knowledge.'],
      ['Better Lead Handling', 'Prospects receive qualification and follow-up with less delay.'],
      ['Reduced Admin Load', 'Employees spend less time drafting, searching, and routing.']
    ],
    caseStudy: {
      challenge: 'A client-facing team was buried in repeated questions and inconsistent lead follow-up.',
      solution: 'Aigenix deployed a support and qualification agent connected to approved knowledge sources and CRM workflows.',
      outcome: 'The team improved response speed while keeping human review for sensitive conversations.'
    }
  },
  integrations: {
    visual: 'integrations',
    heroWorkflow: [
      ['01', 'Source System', 'CRM / docs / apps', 'Live'],
      ['02', 'Extraction', 'Approved data', '< 1 sec', true],
      ['03', 'Transform', 'Normalize fields', 'Instant'],
      ['04', 'Sync', 'API handoff', 'Live'],
      ['05', 'Monitoring', 'Logs + checks', 'Always on'],
      ['06', 'Insights', 'Unified view', 'Ready']
    ],
    challengeTitle: 'Disconnected systems create hidden drag.',
    challengeCopy: 'Systems integrations connect the tools your team already uses so data, decisions, and actions can move across platforms reliably.',
    deliverablesTitle: 'Connections that make your existing stack work as one ecosystem.',
    deliverables: ['CRM Sync', 'API Connections', 'Data Pipelines', 'Database Updates', 'Document Sync', 'Dashboard Feeds', 'Cross-Tool Routing', 'Monitoring Logs'],
    applications: ['Operations', 'Sales', 'Finance', 'Healthcare', 'Real Estate', 'SaaS', 'Education', 'Customer Success'],
    flowTitle: 'How data moves through a connected AI ecosystem.',
    flow: [
      ['01', 'Collect', 'Approved systems provide customer, workflow, document, or transaction data.'],
      ['02', 'Normalize', 'Data is cleaned, structured, and prepared for reliable use.'],
      ['03', 'Connect', 'APIs and automation layers move context between business tools.'],
      ['04', 'Act', 'AI or workflow logic updates records, triggers tasks, or prepares outputs.'],
      ['05', 'Monitor', 'Logs and reporting make data movement visible and maintainable.']
    ],
    showIntegrations: true,
    outcomes: [
      ['Fewer Data Silos', 'Teams can work from connected context instead of scattered systems.'],
      ['Less Duplicate Entry', 'Information moves automatically between tools when workflows require it.'],
      ['Better Reporting', 'Leaders get cleaner visibility across departments and customer touchpoints.'],
      ['More Reliable Workflows', 'Automations reduce missed updates and inconsistent handoffs.']
    ],
    caseStudy: {
      challenge: 'A business had customer information split across CRM, forms, spreadsheets, and email threads.',
      solution: 'Aigenix connected intake, CRM, document, and reporting systems into a reliable data flow.',
      outcome: 'Teams gained a cleaner operating view and reduced manual synchronization between tools.'
    }
  },
  'custom-software': {
    visual: 'software',
    heroWorkflow: [
      ['01', 'Requirements', 'Workflow model', 'Day 1-5'],
      ['02', 'Architecture', 'Data + modules', 'Day 6-10', true],
      ['03', 'Development', 'Interface build', 'Sprint'],
      ['04', 'Testing', 'Edge cases', 'QA'],
      ['05', 'Deployment', 'Launch path', 'Release'],
      ['06', 'Scale', 'Extend modules', 'Ongoing']
    ],
    challengeTitle: 'Generic tools rarely fit the way specialized businesses actually operate.',
    challengeCopy: 'Custom AI software gives growing companies a tailored product layer for proprietary workflows, data, dashboards, and decision systems.',
    deliverablesTitle: 'Bespoke AI products designed around your business logic.',
    deliverables: ['Internal Platform', 'AI Dashboard', 'Client Portal', 'Decision System', 'Industry-Specific App', 'Operations Hub', 'Custom CRM Layer', 'Data Product'],
    applications: ['Operations', 'Client Services', 'Healthcare', 'Finance', 'Real Estate', 'Education', 'SaaS', 'Field Teams'],
    flowTitle: 'How a custom platform takes shape.',
    flow: [
      ['01', 'Model Workflow', 'Translate your real process into screens, data, roles, and rules.'],
      ['02', 'Define Modules', 'Break the platform into useful parts that can launch progressively.'],
      ['03', 'Build Interface', 'Create a clean internal or customer-facing experience.'],
      ['04', 'Connect Systems', 'Integrate AI, automation, documents, databases, and third-party tools.'],
      ['05', 'Launch & Extend', 'Deploy the platform and expand it as operational needs evolve.']
    ],
    showIntegrations: true,
    outcomes: [
      ['Better Fit', 'Software reflects how your team actually works.'],
      ['Scalable Operations', 'Internal processes become easier to manage as complexity grows.'],
      ['Unified Experience', 'Teams use one tailored layer instead of scattered workarounds.'],
      ['AI-Ready Foundation', 'Agents and automations can be embedded directly into workflows.']
    ],
    caseStudy: {
      challenge: 'A growing operations team relied on multiple tools and spreadsheets to manage client work.',
      solution: 'Aigenix designed a custom operations hub with workflow tracking, document handling, and AI-assisted task support.',
      outcome: 'The team gained a more reliable internal system built around their own process.'
    }
  },
  'growth-systems': {
    visual: 'growth',
    heroWorkflow: [
      ['01', 'Lead Capture', 'Forms / chat / calls', 'Instant'],
      ['02', 'Qualification', 'Fit + intent', '< 1 sec', true],
      ['03', 'Nurture', 'Follow-up logic', 'Automated'],
      ['04', 'Conversion', 'Sales handoff', 'Live'],
      ['05', 'Retention', 'Lifecycle flow', 'Ongoing'],
      ['06', 'Expansion', 'Revenue signals', 'Optimized']
    ],
    challengeTitle: 'Growth slows when lead capture, follow-up, and reporting are disconnected.',
    challengeCopy: 'Growth systems connect revenue workflows so prospects move faster, teams follow up consistently, and leaders see what is working.',
    deliverablesTitle: 'Systems that turn growth activity into repeatable motion.',
    deliverables: ['Lead Capture System', 'Qualification Workflow', 'Follow-Up Automation', 'Sales Dashboard', 'Lifecycle Nurture', 'Customer Onboarding', 'Pipeline Alerts', 'Revenue Reporting'],
    applications: ['Sales', 'Marketing', 'Customer Success', 'Real Estate', 'Professional Services', 'Education', 'SaaS', 'Local Services'],
    flowTitle: 'How growth systems convert interest into action.',
    flow: [
      ['01', 'Capture Demand', 'Forms, calls, chats, and referrals enter one structured intake flow.'],
      ['02', 'Qualify', 'Rules and AI enrich context and identify the next best step.'],
      ['03', 'Follow Up', 'Automated sequences keep prospects moving without manual chasing.'],
      ['04', 'Route', 'Qualified opportunities reach the right person or system quickly.'],
      ['05', 'Optimize', 'Dashboards reveal conversion gaps, response times, and growth opportunities.']
    ],
    showIntegrations: true,
    outcomes: [
      ['Higher Conversion', 'Leads receive faster, more consistent follow-up.'],
      ['Cleaner Pipeline', 'Teams can see where opportunities stand and what needs action.'],
      ['Less Revenue Leakage', 'Automation reduces missed handoffs and forgotten follow-ups.'],
      ['Better Growth Visibility', 'Leaders can track performance across the customer journey.']
    ],
    caseStudy: {
      challenge: 'A service business had leads arriving from multiple channels with inconsistent qualification and follow-up.',
      solution: 'Aigenix built a connected intake, qualification, follow-up, and reporting workflow.',
      outcome: 'The business improved response consistency and gained a clearer view of pipeline movement.'
    }
  }
};

Object.entries(serviceDetailContent).forEach(([key, details]) => {
  Object.assign(servicePages[key], details);
});

const principles = [
  ['Operational first', 'We focus on AI systems that remove work, speed up decisions, and improve execution.'],
  ['Built around your stack', 'Every solution connects to the software, data, documents, and workflows you already use.'],
  ['Adoption matters', 'We design practical systems your team can understand, trust, and use every day.']
];

const aboutMetrics = [
  ['24/7', 'Automated Operations Enabled', 'Systems can keep routine work moving beyond normal business hours.'],
  ['30 Days', 'Average Time To First Deployment', 'Focused pilots are structured to reach useful deployment quickly.'],
  ['6+', 'Core AI Capabilities', 'Strategy, automation, agents, integrations, software, and growth systems.'],
  ['Scale', 'Systems Built For Growth', 'Operating layers designed to expand as teams and workflows mature.']
];

const hiddenCostInsights = [
  ['Repetitive Work', 'Manual tasks consume attention that should be spent on customers, decisions, and growth.'],
  ['Disconnected Systems', 'Information scattered across tools creates duplicate effort and unclear ownership.'],
  ['Fragmented Knowledge', 'Teams lose speed when answers live in documents, inboxes, and individual memory.'],
  ['Process Drag', 'Small delays across approvals, routing, and reporting compound into lost momentum.']
];

const aboutPhilosophy = [
  ['Practical Over Experimental', 'We prioritize AI systems that can be used inside real operations, not demos that stop at novelty.'],
  ['Business Outcomes First', 'Every recommendation is tied to efficiency, speed, quality, customer experience, or growth.'],
  ['Systems, Not Isolated Tools', 'We connect workflows, data, people, and automation into durable operating layers.'],
  ['Long-Term Scalability', 'Systems are designed to evolve as teams, tools, and business complexity grow.']
];

const aboutThinkingSteps = [
  ['Discover', 'Map operations and identify friction.'],
  ['Prioritize', 'Rank opportunities by impact.'],
  ['Design', 'Architect systems around existing workflows.'],
  ['Deploy', 'Launch with adoption in mind.'],
  ['Optimize', 'Continuously improve and expand.']
];

const aboutIndustries = [
  ['Healthcare', 'Streamline intake, documentation, follow-up, and operational coordination.'],
  ['Finance', 'Improve reporting, approvals, compliance support, and client workflows.'],
  ['Real Estate', 'Automate lead handling, document flow, client communication, and CRM updates.'],
  ['Education', 'Support admissions, internal operations, student services, and knowledge access.'],
  ['Professional Services', 'Reduce admin drag across proposals, delivery, reporting, and client support.'],
  ['Operations', 'Connect teams, tools, handoffs, and dashboards into a clearer operating system.'],
  ['SaaS', 'Improve support, onboarding, revenue operations, internal tools, and customer workflows.'],
  ['E-commerce', 'Automate support, fulfillment coordination, reporting, and retention workflows.']
];

function PageHero({ eyebrow, title, copy }) {
  return (
    <motion.section {...reveal} className="page-hero editorial-section">
      <div className="editorial-inner page-hero-inner">
        <p className="editorial-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </motion.section>
  );
}

function SystemVisual({ service }) {
  const ecosystemByService = {
    'AI Strategy.': ['Market Research', 'Customer Data', 'Internal Reports', 'Stakeholder Input'],
    'Workflow Automation.': ['CRM', 'Forms', 'Email', 'Approvals', 'ERP'],
    'AI Agents & Chatbots.': ['Website', 'WhatsApp', 'Email', 'Knowledge Base', 'CRM'],
    'Systems Integrations.': ['HubSpot', 'Salesforce', 'Slack', 'Google Workspace', 'Stripe', 'Zapier', 'n8n', 'QuickBooks'],
    'Custom AI Software.': ['API', 'Database', 'Frontend', 'Authentication', 'Cloud Services'],
    'Growth Systems.': ['Ads', 'CRM', 'Analytics', 'Email', 'Lead Forms']
  };
  const ecosystem = ecosystemByService[service.title] || ['Signals', 'Data Sources', 'Business Tools', 'Operations'];
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % ecosystem.length);
    }, 4400);

    return () => window.clearInterval(interval);
  }, [ecosystem.length]);

  return (
    <motion.div
      className="service-ecosystem-visual"
      aria-label={`${service.title.replace('.', '')} enterprise integration ecosystem`}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="ecosystem-visual-header">
        <span>{service.title.replace('.', '')} Ecosystem</span>
        <strong><i />Connected Systems</strong>
      </div>
      <div className="ecosystem-card-grid">
        {ecosystem.map((tool, index) => (
          <motion.article
            className={`ecosystem-card ${activeIndex === index ? 'is-active' : ''}`}
            key={tool}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{tool}</span>
          </motion.article>
        ))}
      </div>
      <div className="ecosystem-stack" aria-hidden="true">
        <span />
        <motion.div
          className="ecosystem-ai-layer"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          AI Layer
        </motion.div>
        <span />
        <motion.div
          className="ecosystem-outcome"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
        >
          Business Outcome
        </motion.div>
      </div>
    </motion.div>
  );
}

function ServiceHero({ service, onNavigate }) {
  return (
    <motion.section {...reveal} className="service-page-hero editorial-section">
      <div className="editorial-inner service-hero-layout">
        <div>
          <p className="editorial-eyebrow">{service.eyebrow}</p>
          <h1>{service.title}</h1>
          <p>{service.copy}</p>
          <div className="hero-actions reference-actions">
            <Button href="/contact" variant="primary" onClick={(event) => {
              event.preventDefault();
              onNavigate('/contact');
            }}>Book Strategy Call</Button>
            <Button href="#service-process" variant="secondary">See Process</Button>
          </div>
        </div>
        <SystemVisual service={service} />
      </div>
    </motion.section>
  );
}

function EditorialBand({ eyebrow, title, copy, children, light = false }) {
  return (
    <motion.section {...reveal} className={`editorial-section ${light ? 'editorial-light' : ''}`}>
      <div className="editorial-inner">
        <div className="editorial-section-head">
          <p className="editorial-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {copy ? <p>{copy}</p> : null}
        </div>
        {children}
      </div>
    </motion.section>
  );
}

function DarkCardGrid({ items, columns = 3 }) {
  return (
    <div className={`page-card-grid columns-${columns}`}>
      {items.map(([title, copy], index) => (
        <motion.article
          key={title}
          className="page-dark-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.62, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.article>
      ))}
    </div>
  );
}

function ServiceGatewayGrid({ services, onNavigate }) {
  return (
    <div className="service-gateway-grid">
      {services.map((service, index) => (
        <motion.a
          key={service.href}
          href={service.href}
          className="page-dark-card service-gateway-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.62, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8 }}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(service.href);
          }}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{service.title}</h3>
          <p>{service.copy}</p>
          <em>{service.preview}</em>
          <strong>
            Explore Solution
            <i aria-hidden="true">-&gt;</i>
          </strong>
        </motion.a>
      ))}
    </div>
  );
}

function ProblemStats() {
  return (
    <div className="service-stat-grid">
      {problemStats.map(([value, copy], index) => (
        <motion.article
          key={value}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
        >
          <strong>{value}</strong>
          <p>{copy}</p>
        </motion.article>
      ))}
    </div>
  );
}

function ServiceFlow({ steps }) {
  return (
    <div className="service-flow-grid">
      {steps.map(([number, title, copy], index) => (
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
        >
          <span>{number}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.article>
      ))}
    </div>
  );
}

function IntegrationWall() {
  const tools = ['HubSpot', 'Salesforce', 'Slack', 'Google Workspace', 'Microsoft 365', 'QuickBooks', 'Stripe', 'Notion', 'Zapier', 'n8n'];

  return (
    <div className="integration-wall" aria-label="Integration ecosystem">
      <svg viewBox="0 0 900 280" aria-hidden="true">
        <motion.path
          d="M90 140 C230 42 330 238 450 140 C570 42 670 238 810 140"
          fill="none"
          stroke="rgba(114, 135, 255, 0.36)"
          strokeWidth="2"
          strokeDasharray="10 14"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </svg>
      {tools.map((tool, index) => (
        <motion.span
          key={tool}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          {tool}
        </motion.span>
      ))}
    </div>
  );
}

function CaseStudyBlock({ caseStudy }) {
  const rows = [
    ['Challenge', caseStudy.challenge],
    ['Solution', caseStudy.solution],
    ['Outcome', caseStudy.outcome]
  ];

  return (
    <div className="service-case-study">
      {rows.map(([label, copy], index) => (
        <motion.article
          key={label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>{label}</span>
          <p>{copy}</p>
        </motion.article>
      ))}
    </div>
  );
}

function ComparisonTable() {
  const rows = [
    ['Strategy to build', 'Usually separated', 'Often scoped narrowly', 'Unified from roadmap to launch'],
    ['Operational context', 'Limited bandwidth', 'Varies by team', 'Built around your workflows'],
    ['Implementation speed', 'Competes with daily work', 'Requires handoff cycles', 'Focused execution and adoption'],
    ['Long-term ownership', 'Hard to maintain', 'May end after delivery', 'Documented systems and improvement path']
  ];

  return (
    <div className="service-comparison-table">
      <div className="service-comparison-header" aria-hidden="true">
        <span>Criteria</span>
        <span>Traditional Consultants</span>
        <span>Internal Team</span>
        <span>Aigenix Future</span>
      </div>
      {rows.map((row, index) => (
        <motion.article
          key={row[0]}
          className="service-comparison-row"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          {row.map((cell, cellIndex) => (
            <p key={cell}><strong>{cellIndex === 0 ? cell : ''}</strong>{cellIndex === 0 ? '' : cell}</p>
          ))}
        </motion.article>
      ))}
    </div>
  );
}

function ServiceFaq({ faqs }) {
  return (
    <div className="service-faq-list">
      {faqs.map(([question, answer], index) => (
        <motion.article
          key={question}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>{question}</h3>
          <p>{answer}</p>
        </motion.article>
      ))}
    </div>
  );
}

function PageCta({ onNavigate }) {
  return (
    <motion.section {...reveal} className="editorial-section final-page-cta">
      <div className="editorial-inner">
        <p className="editorial-eyebrow">START THE CONVERSATION</p>
        <h2>Ready to find your highest-impact AI opportunities?</h2>
        <Button href="/contact" variant="primary" onClick={(event) => {
          event.preventDefault();
          onNavigate('/contact');
        }}>
          Book Strategy Call
        </Button>
      </div>
    </motion.section>
  );
}

function SolutionsConversionBanner({ onNavigate }) {
  const visualSteps = ['CRM', 'AI Agent', 'Workflow', 'Revenue'];

  return (
    <motion.section {...reveal} className="editorial-section editorial-light solutions-conversion-section">
      <div className="editorial-inner">
        <div className="solutions-conversion-card">
          <div className="solutions-conversion-copy">
            <p className="editorial-eyebrow">START THE CONVERSATION</p>
            <h2>Ready to turn AI ideas into business outcomes?</h2>
            <p>
              We design AI strategies, automations, integrations, and custom systems that help teams operate faster and grow confidently.
            </p>
            <div className="hero-actions reference-actions final-actions">
              <Button href="/contact" variant="primary" onClick={(event) => {
                event.preventDefault();
                onNavigate('/contact');
              }}>Book Strategy Call</Button>
              <Button href="/services" variant="secondary" onClick={(event) => {
                event.preventDefault();
                onNavigate('/services');
              }}>Explore Solutions</Button>
            </div>
          </div>

          <div className="solutions-conversion-visual" aria-hidden="true">
            <div className="conversion-node-field">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
            <div className="conversion-system-flow">
              {visualSteps.map((step, index) => (
                <React.Fragment key={step}>
                  <motion.div
                    className="conversion-system-card"
                    animate={{ opacity: [0.78, 1, 0.78], y: [0, index % 2 ? -3 : 3, 0] }}
                    transition={{ duration: 4.8, delay: index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {step}
                  </motion.div>
                  {index < visualSteps.length - 1 ? <i /> : null}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function AboutHero({ onNavigate }) {
  return (
    <motion.section {...reveal} className="about-hero editorial-section">
      <div className="editorial-inner about-hero-layout">
        <div>
          <p className="editorial-eyebrow">ABOUT AIGENIX FUTURE</p>
          <h1>We build AI systems businesses actually use.</h1>
          <p>
            Aigenix Future helps organizations move beyond experimentation and deploy practical AI systems that automate operations, improve decision-making, and create measurable business outcomes.
          </p>
          <div className="hero-actions reference-actions">
            <Button href="/contact" variant="primary" onClick={(event) => {
              event.preventDefault();
              onNavigate('/contact');
            }}>Book Strategy Call</Button>
            <Button href="/services" variant="secondary" onClick={(event) => {
              event.preventDefault();
              onNavigate('/services');
            }}>Explore Solutions</Button>
          </div>
        </div>
        <motion.div
          className="about-system-map"
          aria-hidden="true"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {['Strategy', 'Automation', 'AI Agents', 'Growth'].map((item, index) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {item}
            </motion.span>
          ))}
          <svg viewBox="0 0 560 320">
            <motion.path
              d="M88 84 C186 54 206 166 280 160 C358 154 366 260 474 230"
              fill="none"
              stroke="rgba(6, 71, 216, 0.42)"
              strokeWidth="2"
              strokeDasharray="10 12"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.7, delay: 0.35, ease: 'easeInOut' }}
            />
            <circle r="5" fill="#0647d8">
              <animateMotion dur="5.5s" repeatCount="indefinite" path="M88 84 C186 54 206 166 280 160 C358 154 366 260 474 230" />
            </circle>
          </svg>
        </motion.div>
      </div>
    </motion.section>
  );
}

function AboutMetrics() {
  return (
    <div className="about-metrics-layout">
      <div className="about-section-copy">
        <p className="editorial-eyebrow">BY THE NUMBERS</p>
        <h2>Built for practical business impact.</h2>
        <p>
          We focus on useful AI systems that can be deployed, adopted, measured, and expanded inside real business operations.
        </p>
      </div>
      <div className="about-metric-grid">
        {aboutMetrics.map(([value, label, copy], index) => (
          <motion.article
            key={label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
          >
            <strong>{value}</strong>
            <span>{label}</span>
            <p>{copy}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function AboutChallenges() {
  return (
    <div className="about-challenges-layout">
      <div className="about-section-copy">
        <p className="editorial-eyebrow">THE CHALLENGES</p>
        <h2>Operational friction slows growth.</h2>
        <p>
          Manual operations quietly tax your team through repeated tasks, scattered information, delayed handoffs, and unclear visibility across systems.
        </p>
      </div>
      <div className="about-challenge-grid">
        {hiddenCostInsights.map(([title, copy], index) => (
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.article>
      ))}
      </div>
    </div>
  );
}

function AboutStory() {
  const rows = [
    ['Why we exist', 'Many organizations understand AI has potential, but struggle to turn that potential into useful systems their teams actually adopt.'],
    ['The market gap', 'Businesses are often forced to choose between advice-only strategy, disconnected automation tools, or custom software teams that do not understand operations.'],
    ['Our approach', 'Aigenix Future combines strategic thinking, workflow automation, AI agents, integrations, and product execution into one practical operating model.']
  ];

  return (
    <div className="about-story-layout">
      {rows.map(([title, copy], index) => (
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.58, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="about-story-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.article>
      ))}
    </div>
  );
}

function AboutThinkingTimeline() {
  return (
    <div className="about-thinking-timeline">
      {aboutThinkingSteps.map(([title, copy], index) => (
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.article>
      ))}
    </div>
  );
}

function AboutComparison() {
  const rows = [
    ['Strategy + Execution', 'Often separated', 'Limited to product scope', 'Unified from roadmap to deployment'],
    ['Customization', 'Framework-heavy', 'Template-driven', 'Built around your workflows'],
    ['AI Expertise', 'Varies by team', 'Feature-specific', 'Applied across operations and systems'],
    ['Integration Depth', 'Recommendations only', 'Usually confined to platform', 'Connects across your stack'],
    ['Long-Term Scalability', 'May end at handoff', 'Depends on vendor roadmap', 'Designed for expansion'],
    ['Business Context', 'Discovery-led but execution-light', 'Product-led', 'Operations-led'],
    ['Ownership', 'Documentation handoff', 'Vendor dependency', 'Clear system logic and adoption path']
  ];

  return (
    <div className="about-comparison-table">
      <div className="about-comparison-header">
        <span>Capability</span>
        <span>Traditional Consulting</span>
        <span>Software Vendors</span>
        <span>Aigenix Future</span>
      </div>
      {rows.map((row, index) => (
        <motion.article
          key={row[0]}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          {row.map((cell, cellIndex) => (
            <p key={cell} className={cellIndex === 3 ? 'is-aigenix' : ''}>{cell}</p>
          ))}
        </motion.article>
      ))}
    </div>
  );
}

function AboutQuote() {
  return (
    <motion.section {...reveal} className="about-quote-section">
      <div className="editorial-inner">
        <motion.blockquote
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          "If AI does not create measurable operational value, it is simply another tool. We build systems that make businesses move faster."
        </motion.blockquote>
      </div>
    </motion.section>
  );
}

export function ServicePage({ service, onNavigate }) {
  return (
    <>
      <ServiceHero service={service} onNavigate={onNavigate} />
      <EditorialBand
        light
        eyebrow="SERVICE-SPECIFIC CHALLENGES"
        title={service.challengeTitle}
        copy={service.challengeCopy}
      >
        <DarkCardGrid items={service.pains} />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="WHAT WE BUILD"
        title={service.deliverablesTitle}
        copy="Each system is scoped around real workflows, business rules, approvals, and handoffs so the output is useful from day one."
      >
        <div className="use-case-grid">
          {service.deliverables.map((item, index) => (
            <motion.article
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 6 }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item}</h3>
            </motion.article>
          ))}
        </div>
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="USE CASES"
        title="Where this solution creates practical business leverage."
      >
        <DarkCardGrid items={service.applications.map((item) => [item, `Apply ${service.title.replace('.', '').toLowerCase()} to improve speed, consistency, and visibility across this area.`])} columns={4} />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="HOW THIS SOLUTION WORKS"
        title={service.flowTitle}
      >
        <div id="service-process">
          <ServiceFlow steps={service.flow} />
        </div>
      </EditorialBand>
      {service.showIntegrations ? (
        <EditorialBand
          light
          eyebrow="INTEGRATION ECOSYSTEM"
          title="Connect AI to the tools your team already uses."
          copy="We build systems that work across CRMs, documents, finance tools, communication platforms, and automation layers."
        >
          <IntegrationWall />
        </EditorialBand>
      ) : null}
      <EditorialBand
        light
        eyebrow="EXPECTED OUTCOMES"
        title="What changes when this system is working."
      >
        <DarkCardGrid items={service.outcomes} columns={4} />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="SUCCESS STORY"
        title="A practical example of the work."
        copy="Each engagement is shaped around the client's workflows, existing tools, and business goals."
      >
        <CaseStudyBlock caseStudy={service.caseStudy} />
      </EditorialBand>
      <motion.section {...reveal} className="editorial-section editorial-light service-faq-section">
        <div className="editorial-inner service-faq-layout">
          <div className="service-faq-left">
            <p className="editorial-eyebrow">FAQ</p>
            <h2>Questions before implementation.</h2>
            <p>Clear answers about timelines, ownership, integrations, and how your team works with Aigenix.</p>
          </div>
          <ServiceFaq faqs={service.faqs} />
        </div>
      </motion.section>
      <motion.section {...reveal} className="editorial-section editorial-light final-page-cta service-detail-cta">
        <div className="editorial-inner service-detail-cta-card">
          <p className="editorial-eyebrow">START THE CONVERSATION</p>
          <h2>Ready to automate<br />this part of your business?</h2>
          <p>Let's explore how this solution can fit into your workflows and create measurable impact.</p>
          <div className="hero-actions reference-actions final-actions">
            <Button href="/contact" variant="primary" onClick={(event) => {
              event.preventDefault();
              onNavigate('/contact');
            }}>Book Strategy Call</Button>
            <Button href="/services" variant="secondary" onClick={(event) => {
              event.preventDefault();
              onNavigate('/services');
            }}>Explore Other Solutions</Button>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export function HomePage({ currentPath = '/', onNavigate }) {
  return (
    <>
      <Hero currentPath={currentPath} onNavigate={onNavigate} showNavbar />
      <RemainingSections />
    </>
  );
}

export function SolutionsPage({ onNavigate }) {
  return (
    <>
      <EditorialBand
        light
        eyebrow="CORE SERVICES"
        title="One ecosystem. Multiple outcomes."
        copy="Choose one capability or combine multiple services into a connected AI operating layer."
      >
        <ServiceGatewayGrid services={solutions} onNavigate={onNavigate} />
      </EditorialBand>
      <SolutionsConversionBanner onNavigate={onNavigate} />
    </>
  );
}

export function AboutPage({ onNavigate }) {
  return (
    <>
      <AboutHero onNavigate={onNavigate} />
      <motion.section {...reveal} className="editorial-section editorial-light about-compact-section">
        <div className="editorial-inner">
          <AboutMetrics />
        </div>
      </motion.section>
      <motion.section {...reveal} className="editorial-section editorial-light about-compact-section">
        <div className="editorial-inner">
          <AboutChallenges />
        </div>
      </motion.section>
      <EditorialBand
        light
        eyebrow="OUR STORY"
        title="Built to bridge strategy and execution."
        copy="Aigenix Future was created for organizations that want AI to move from abstract possibility into useful daily operations."
      >
        <AboutStory />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="OUR PHILOSOPHY"
        title="AI should simplify work, not complicate it."
      >
        <DarkCardGrid items={aboutPhilosophy} columns={4} />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="HOW WE THINK"
        title="Every engagement starts with understanding operations."
      >
        <AboutThinkingTimeline />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="WHAT MAKES US DIFFERENT"
        title="Strategy, systems, and execution in one operating model."
      >
        <AboutComparison />
      </EditorialBand>
      <EditorialBand
        light
        eyebrow="INDUSTRIES WE SUPPORT"
        title="Built for operational teams across industries."
        copy="The workflows change by industry, but the need is consistent: fewer bottlenecks, better visibility, and systems people can trust."
      >
        <DarkCardGrid items={aboutIndustries} columns={4} />
      </EditorialBand>
      <AboutQuote />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <DiscoverySection />
    </>
  );
}
