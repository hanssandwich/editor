// Strategy Studio — 33 Plate.js Templates (Ready to Paste)
// -------------------------------------------------------
// Drop this file into your codebase (e.g., `src/strategy/templates.ts`).
// It exports a typed list of Plate.js-ready templates for 33 strategy models.
// Each template includes:
//  - key: unique id slug
//  - title, description
//  - requiredMetaObjects: meta object types this template expects
//  - doc: a Plate.js (Slate) document JSON you can load directly into an editor
//  - notes: implementation guidance
//
// Placeholders for meta-objects:
//  - We use inline mentions: { type: 'meta_mention', metaType: 'Objective', metaId: null, children: [{ text: '' }] }
//    Your app can render these as chips and resolve metaId later. If you prefer text tokens, swap for {{Objective}}.
//  - All templates are minimal-yet-complete scaffolds. Customize block types to your Plate setup.
//
// Element contracts used here (adjust to your Plate registry):
//  - h1, h2, h3, p, ul, ol, li
//  - callout { variant?: 'info' | 'warning' | 'success' | 'danger' }
//  - divider
//  - table { children: [tr...] }, tr { children: [th|td...] }
//  - th, td
//  - kpi_card { kpiName?: string, target?: string }
//  - timeline { children: [timeline_item...] }, timeline_item { date?: string }
//  - meta_mention { metaType: string, metaId: string | null }
//  - figure { caption?: string }
//
// If your editor doesn’t support one of these custom elements yet (e.g., callout, kpi_card, timeline, meta_mention),
// either register them quickly or replace them with headings + paragraphs.

export type PlateDescendant = { [key: string]: any };
export type PlateDocument = PlateDescendant[];

export interface StrategyTemplate {
  key: string;
  title: string;
  description: string;
  requiredMetaObjects: string[];
  doc: PlateDocument;
  notes?: string[];
}

const H1 = (text: string): PlateDescendant => ({ type: 'h1', children: [{ text }] });
const H2 = (text: string): PlateDescendant => ({ type: 'h2', children: [{ text }] });
const H3 = (text: string): PlateDescendant => ({ type: 'h3', children: [{ text }] });
const P = (text = ''): PlateDescendant => ({ type: 'p', children: [{ text }] });
const UL = (items: string[]): PlateDescendant => ({ type: 'ul', children: items.map((t) => ({ type: 'li', children: [{ text: t }] })) });
const OL = (items: string[]): PlateDescendant => ({ type: 'ol', children: items.map((t) => ({ type: 'li', children: [{ text: t }] })) });
const CALL = (variant: 'info'|'warning'|'success'|'danger', text: string): PlateDescendant => ({ type: 'callout', variant, children: [{ text }] });
const DIV = (): PlateDescendant => ({ type: 'divider', children: [{ text: '' }] });
const TH = (text: string): PlateDescendant => ({ type: 'th', children: [{ text }] });
const TD = (text: string): PlateDescendant => ({ type: 'td', children: [{ text }] });
const TR = (cells: PlateDescendant[]): PlateDescendant => ({ type: 'tr', children: cells });
const TABLE = (header: string[], rows: string[][]): PlateDescendant => ({
  type: 'table',
  children: [TR(header.map(TH)), ...rows.map((r) => TR(r.map(TD)))]
});
const KPI = (name: string, target = ''): PlateDescendant => ({ type: 'kpi_card', kpiName: name, target, children: [{ text: '' }] });
const META = (metaType: string): PlateDescendant => ({ type: 'meta_mention', metaType, metaId: null, children: [{ text: '' }] });
const TIMELINE = (items: { date?: string; text: string }[]): PlateDescendant => ({ type: 'timeline', children: items.map(i => ({ type: 'timeline_item', date: i.date, children: [{ text: i.text }] })) });
const FIG = (caption = ''): PlateDescendant => ({ type: 'figure', caption, children: [{ text: '' }] });

/** Utility to seed the “Implications / Actions / KPIs” common section */
const IMPLICATIONS_SECTION = (): PlateDescendant[] => [
  H2('Implications & Actions'),
  H3('Objectives & KPIs'),
  P('Link objectives to measurable outcomes.'),
  TABLE(['Objective', 'KPI', 'Target', 'Owner'], [['', '', '', ''], ['', '', '', '']]),
  H3('Initiatives'),
  TABLE(['Initiative', 'Owner', 'Start', 'End', 'Status'], [['', '', '', '', ''], ['', '', '', '', '']]),
  H3('Risks & Assumptions'),
  TABLE(['Risk', 'Mitigation', 'Assumption'], [['', '', ''], ['', '', '']])
];

// 1) SWOT
const SWOT: StrategyTemplate = {
  key: 'swot',
  title: 'SWOT Analysis',
  description: 'Strengths, Weaknesses, Opportunities, Threats with linked implications.',
  requiredMetaObjects: ['Force', 'Driver', 'Market/Segment', 'Customer/Stakeholder', 'Risk', 'Objective/Goal', 'Measure/KPI'],
  doc: [
    H1('SWOT Analysis'),
    P('Summarize scope, business unit, time horizon, and context.'),
    DIV(),
    H2('Strengths'), UL(['', '', '']),
    H2('Weaknesses'), UL(['', '', '']),
    H2('Opportunities'), UL(['', '', '']),
    H2('Threats'), UL(['', '', '']),
    ...IMPLICATIONS_SECTION()
  ],
  notes: [
    'Each bullet can be a Force/Driver instance; allow attaching evidence.',
    'Use meta_mention to link specific Objectives and KPIs inside the tables.'
  ]
};

// 2) Five Forces
const FIVE_FORCES: StrategyTemplate = {
  key: 'five_forces',
  title: "Porter's Five Forces",
  description: 'Assess industry structure and competitive intensity.',
  requiredMetaObjects: ['Force', 'Market/Segment', 'Supplier', 'Customer/Stakeholder', 'Competitor', 'Risk', 'Objective/Goal'],
  doc: [
    H1("Porter's Five Forces"),
    P('Define the industry, segment, and geographic scope.'),
    DIV(),
    H2('Supplier Power'), UL(['', '', '']),
    H2('Buyer Power'), UL(['', '', '']),
    H2('Threat of New Entrants'), UL(['', '', '']),
    H2('Threat of Substitutes'), UL(['', '', '']),
    H2('Competitive Rivalry'), UL(['', '', '']),
    ...IMPLICATIONS_SECTION()
  ],
  notes: [
    'Enable evidence attachments (10-K competition sections).',
    'Aggregate an “Overall Attractiveness” note at the top.'
  ]
};

// 3) Value Chain
const VALUE_CHAIN: StrategyTemplate = {
  key: 'value_chain',
  title: "Porter's Value Chain",
  description: 'Primary and support activities, resources, capabilities, and enablers.',
  requiredMetaObjects: ['Activity', 'Process', 'Capability', 'Resource/Asset', 'Cost Structure', 'Application', 'Measure/KPI'],
  doc: [
    H1("Porter's Value Chain"),
    P('Define scope (company-wide, BU, or product). Map activities and cost drivers.'),
    DIV(),
    H2('Primary Activities'),
    TABLE(['Activity', 'Description', 'Capabilities', 'Applications', 'KPIs'], [["Inbound Logistics", '', '', '', ''], ["Operations", '', '', '', ''], ["Outbound Logistics", '', '', '', ''], ["Marketing & Sales", '', '', '', ''], ["Service", '', '', '', '']]),
    H2('Support Activities'),
    TABLE(['Activity', 'Description', 'Capabilities', 'Applications', 'KPIs'], [["Firm Infrastructure", '', '', '', ''], ["HRM", '', '', '', ''], ["Technology Development", '', '', '', ''], ["Procurement", '', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Link activities to measurable cost/throughput KPIs; allow evidence for unit costs.']
};

// 4) Strategy Map
const STRATEGY_MAP: StrategyTemplate = {
  key: 'strategy_map',
  title: 'Strategy Map (4 Perspectives)',
  description: 'Cause–effect map across Financial, Customer, Internal, Learning & Growth.',
  requiredMetaObjects: ['Objective/Goal', 'Measure/KPI', 'Initiative/Program', 'Capability'],
  doc: [
    H1('Strategy Map'),
    P('Describe the strategy theme and horizon; then define objectives and causal links.'),
    DIV(),
    H2('Financial'), TABLE(['Objective', 'KPI', 'Target'], [['', '', ''], ['', '', '']]),
    H2('Customer'), TABLE(['Objective', 'KPI', 'Target'], [['', '', ''], ['', '', '']]),
    H2('Internal'), TABLE(['Objective', 'KPI', 'Target'], [['', '', ''], ['', '', '']]),
    H2('Learning & Growth'), TABLE(['Objective', 'KPI', 'Target'], [['', '', ''], ['', '', '']]),
    H3('Initiatives'), TABLE(['Objective Link', 'Initiative', 'Owner', 'Due'], [['', '', '', ''], ['', '', '', '']])
  ],
  notes: ['Render arrows in a graph view if available; enforce Objective → KPI link.']
};

// 5) Balanced Scorecard
const BALANCED_SCORECARD: StrategyTemplate = {
  key: 'balanced_scorecard',
  title: 'Balanced Scorecard',
  description: 'Objectives, measures, targets, and initiatives across 4 perspectives.',
  requiredMetaObjects: ['Objective/Goal', 'Measure/KPI', 'Initiative/Program', 'Owner/Organization/Role'],
  doc: [
    H1('Balanced Scorecard'),
    P('Define scope, cadence (monthly/quarterly), and owners.'),
    DIV(),
    TABLE(['Perspective', 'Objective', 'Measure', 'Target', 'Current', 'Owner', 'Status'], [["Financial", '', '', '', '', '', ''], ["Customer", '', '', '', '', '', ''], ["Internal", '', '', '', '', '', ''], ["Learning & Growth", '', '', '', '', '', '']]),
    H3('Initiatives'), TABLE(['Name', 'Objective', 'Owner', 'Start', 'End', 'Status'], [['', '', '', '', '', ''], ['', '', '', '', '', '']])
  ],
  notes: ['Add RAG status; compute trend from KPI history.']
};

// 6) Business Model Canvas
const BMC: StrategyTemplate = {
  key: 'bmc',
  title: 'Business Model Canvas',
  description: 'Nine building blocks tied to underlying meta objects.',
  requiredMetaObjects: ['Value Proposition', 'Customer/Stakeholder', 'Channel', 'Relationship', 'Key Activities (Process/Activity)', 'Key Resources (Resource/Asset)', 'Key Partners (Partnership/Alliance)', 'Cost Structure', 'Revenue Model'],
  doc: [
    H1('Business Model Canvas'),
    P('State the business scope and segment focus.'),
    DIV(),
    H2('Key Partners'), UL(['', '', '']),
    H2('Key Activities'), UL(['', '', '']),
    H2('Key Resources'), UL(['', '', '']),
    H2('Value Proposition'), UL(['', '', '']),
    H2('Customer Relationships'), UL(['', '', '']),
    H2('Channels'), UL(['', '', '']),
    H2('Customer Segments'), UL(['', '', '']),
    H2('Cost Structure'), UL(['', '', '']),
    H2('Revenue Streams'), UL(['', '', ''])
  ],
  notes: ['Bind bullets to actual object instances wherever possible.']
};

// 7) Blue Ocean Strategy Canvas
const BLUE_OCEAN: StrategyTemplate = {
  key: 'blue_ocean_canvas',
  title: 'Blue Ocean Strategy Canvas',
  description: 'Value curve across competing factors; ERRC grid.',
  requiredMetaObjects: ['Value Proposition', 'Competitor', 'Product/Service Attribute', 'Market/Segment'],
  doc: [
    H1('Blue Ocean Strategy Canvas'),
    P('List factors customers consider and chart relative performance.'),
    DIV(),
    H2('Competing Factors'), UL(['Price', 'Convenience', 'Assurance', 'Warranty', 'Financing']),
    FIG('Insert your value-curve visualization here (custom component).'),
    H2('ERRC Grid'),
    TABLE(['Eliminate', 'Reduce', 'Raise', 'Create'], [["", "", "", ""], ["", "", "", ""]]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Lock factor definitions and reuse across products; add series for competitors.']
};

// 8) Ansoff Matrix
const ANSOFF: StrategyTemplate = {
  key: 'ansoff',
  title: 'Ansoff Product–Market Matrix',
  description: 'Growth options by existing/new products and markets.',
  requiredMetaObjects: ['Market/Segment', 'Product', 'Objective/Goal', 'Risk', 'Initiative/Program'],
  doc: [
    H1('Ansoff Matrix'),
    TABLE(['', 'Existing Markets', 'New Markets'], [["Existing Products", '', ''], ["New Products", '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Each quadrant cell should accept linked objectives/risks/initiatives.']
};

// 9) BCG Matrix
const BCG: StrategyTemplate = {
  key: 'bcg',
  title: 'BCG Growth–Share Matrix',
  description: 'Portfolio categorization by market growth and relative share.',
  requiredMetaObjects: ['Product', 'Measure/KPI', 'Investment Decision'],
  doc: [
    H1('BCG Matrix'),
    P('Define the portfolio scope and metrics for growth and share.'),
    FIG('Quadrant chart placeholder (Stars, Cash Cows, Question Marks, Dogs).'),
    TABLE(['Business/BU', 'Growth %', 'Rel. Share', 'Category', 'Action'], [['', '', '', '', ''], ['', '', '', '', '']])
  ],
  notes: ['Compute categories from measures; drive action guidance per quadrant.']
};

// 10) McKinsey 7-S
const MCK_7S: StrategyTemplate = {
  key: 'mckinsey_7s',
  title: 'McKinsey 7-S Framework',
  description: 'Alignment across Strategy, Structure, Systems, Skills, Staff, Style, Shared Values.',
  requiredMetaObjects: ['Strategy', 'Structure', 'Systems', 'Skills', 'Staff', 'Style', 'Values/Culture'],
  doc: [
    H1('McKinsey 7-S'),
    TABLE(['S', 'Current State', 'Target State', 'Actions'], [["Strategy", '', '', ''], ["Structure", '', '', ''], ["Systems", '', '', ''], ["Skills", '', '', ''], ["Staff", '', '', ''], ["Style", '', '', ''], ["Shared Values", '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Use this during transformations; link to org roles and capability gaps.']
};

// 11) Mintzberg 5 Ps
const FIVE_PS: StrategyTemplate = {
  key: 'mintzberg_5ps',
  title: 'Mintzberg 5Ps',
  description: 'Plan, Pattern, Position, Perspective, Ploy.',
  requiredMetaObjects: ['Strategy', 'Driver', 'Force', 'Initiative/Program'],
  doc: [
    H1('Mintzberg 5Ps of Strategy'),
    H2('Plan'), P(''),
    H2('Pattern'), P(''),
    H2('Position'), P(''),
    H2('Perspective'), P(''),
    H2('Ploy'), P(''),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Great for narrative framing—bind to evidence and outcomes.']
};

// 12) Activity-Based Costing (ABC)
const ABC: StrategyTemplate = {
  key: 'activity_based_costing',
  title: 'Activity-Based Costing (ABC)',
  description: 'Costs assigned to activities/processes via cost drivers.',
  requiredMetaObjects: ['Process', 'Activity', 'Resource/Asset', 'Cost Structure', 'Measure/KPI'],
  doc: [
    H1('Activity-Based Costing'),
    TABLE(['Activity', 'Driver', 'Volume', 'Unit Cost', 'Total'], [['', '', '', '', ''], ['', '', '', '', '']]),
    H3('Insights'), UL(['', '', '']),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Allow per-activity evidence (time studies, invoices).']
};

// 13) Benchmarking
const BENCHMARKING: StrategyTemplate = {
  key: 'benchmarking',
  title: 'Benchmarking',
  description: 'Compare KPIs to peers and identify practice gaps.',
  requiredMetaObjects: ['Measure/KPI', 'Capability', 'Peer Set', 'Target'],
  doc: [
    H1('Benchmarking'),
    TABLE(['KPI', 'Our Value', 'Peer Median', 'Gap', 'Target'], [['', '', '', '', ''], ['', '', '', '', '']]),
    H3('Best Practices / Gaps'), TABLE(['Practice', 'Current State', 'Target State', 'Owner'], [['', '', '', ''], ['', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Tie practices to capabilities; maintain peer set definitions.']
};

// 14) BHAG
const BHAG: StrategyTemplate = {
  key: 'bhag',
  title: 'BHAG (Big Hairy Audacious Goal)',
  description: 'A long-term, compelling vision with measurable waypoints.',
  requiredMetaObjects: ['Vision', 'Objective/Goal', 'Measure/KPI', 'Milestone'],
  doc: [
    H1('BHAG'),
    P('State the BHAG succinctly and vividly.'),
    KPI('North Star Metric', ''),
    H2('Milestones'), TIMELINE([{ date: '', text: '' }, { date: '', text: '' }]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Ensure milestone realism and KPI continuity over long horizons.']
};

// 15) Business Definition (Abell)
const ABELL: StrategyTemplate = {
  key: 'abell',
  title: 'Abell Business Definition',
  description: 'Define business in terms of customers, needs, and technologies.',
  requiredMetaObjects: ['Customer/Stakeholder', 'Need', 'Technology/Platform'],
  doc: [
    H1('Abell Business Definition'),
    TABLE(['Dimension', 'Values'], [["Customer Groups", ''], ["Customer Needs", ''], ["Technologies", '']]),
    P('Narrative synthesis goes here.'),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Great intake for portfolio clarity; reuse across other templates.']
};

// 16) Core Competencies
const CORE_COMPETENCIES: StrategyTemplate = {
  key: 'core_competencies',
  title: 'Core Competencies',
  description: 'Identify and invest in distinctive competencies.',
  requiredMetaObjects: ['Competency', 'Capability', 'Resource/Asset', 'Measure/KPI'],
  doc: [
    H1('Core Competencies'),
    TABLE(['Competency', 'Proof Points', 'KPIs', 'Investment'], [['', '', '', ''], ['', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Map competencies to value creation and portfolio bets.']
};

// 17) Strategic Planning Process
const STRAT_PROCESS: StrategyTemplate = {
  key: 'strategic_planning_process',
  title: 'Strategic Planning Process',
  description: 'Lifecycle stages, decisions, and artifacts.',
  requiredMetaObjects: ['Lifecycle Phase', 'Decision', 'Artifact', 'Owner/Organization/Role'],
  doc: [
    H1('Strategic Planning Process'),
    TIMELINE([{ date: 'Phase 1', text: 'Analyse & Understand' }, { date: 'Phase 2', text: 'Options & Design' }, { date: 'Phase 3', text: 'Develop' }, { date: 'Phase 4', text: 'Execute' }, { date: 'Phase 5', text: 'Govern' }, { date: 'Phase 6', text: 'Continuous Improvement' }]),
    TABLE(['Phase', 'Decisions', 'Artifacts', 'Owner'], [['', '', '', ''], ['', '', '', '']])
  ],
  notes: ['Bind artifacts to actual documents. Show review cadence.']
};

// 18) Greiner Growth Model
const GREINER: StrategyTemplate = {
  key: 'greiner',
  title: "Greiner's Growth Model",
  description: 'Organizational growth phases and crises.',
  requiredMetaObjects: ['Phase', 'Crisis', 'Response', 'Measure/KPI'],
  doc: [
    H1("Greiner's Growth Model"),
    TABLE(['Phase', 'Crisis', 'Symptoms', 'Response', 'Indicators'], [['Leadership', '', '', '', ''], ['Autonomy', '', '', '', ''], ['Control', '', '', '', ''], ['Red Tape', '', '', '', ''], ['Collaboration', '', '', '', '']])
  ],
  notes: ['Track leading indicators and target transitions carefully.']
};

// 19) House of Purchasing & Supply
const HOPS: StrategyTemplate = {
  key: 'house_purchasing_supply',
  title: 'House of Purchasing & Supply',
  description: 'Purchasing policy, supplier capabilities, and performance.',
  requiredMetaObjects: ['Policy/Principle', 'Supplier', 'Capability', 'Risk', 'Measure/KPI'],
  doc: [
    H1('House of Purchasing & Supply'),
    P('Summarize purchasing strategy and governance.'),
    TABLE(['Supplier', 'Capability', 'SLA/KPI', 'Risk', 'Mitigation'], [['', '', '', '', ''], ['', '', '', '', '']])
  ],
  notes: ['Include compliance tags and contract references.']
};

// 20) EFQM
const EFQM: StrategyTemplate = {
  key: 'efqm',
  title: 'EFQM Model',
  description: 'Self-assessment across Enablers and Results.',
  requiredMetaObjects: ['Enabler', 'Result', 'Measure/KPI', 'Initiative/Program'],
  doc: [
    H1('EFQM Self-Assessment'),
    TABLE(['Criterion', 'Current', 'Target', 'Evidence', 'Actions'], [['Leadership', '', '', '', ''], ['Strategy', '', '', '', ''], ['People', '', '', '', ''], ['Partnerships & Resources', '', '', '', ''], ['Processes/Services', '', '', '', ''], ['Customer Results', '', '', '', ''], ['People Results', '', '', '', ''], ['Society Results', '', '', '', ''], ['Key Results', '', '', '', '']])
  ],
  notes: ['Keep scoring rubrics consistent; attach evidence.']
};

// 21) Offshoring/Outsourcing
const OUTSOURCING: StrategyTemplate = {
  key: 'outsourcing',
  title: 'Offshoring / Outsourcing Strategy',
  description: 'Sourcing decisions, SLAs, and controls.',
  requiredMetaObjects: ['Process', 'Capability', 'Vendor', 'Risk', 'Cost Structure', 'Control/Level of Control'],
  doc: [
    H1('Offshoring / Outsourcing'),
    TABLE(['Process', 'Vendor', 'SLA', 'Cost', 'Risk', 'Control'], [['', '', '', '', '', ''], ['', '', '', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Include data protection and compliance fields.']
};

// 22) Organizational Configurations (Mintzberg)
const ORG_CONFIG: StrategyTemplate = {
  key: 'organizational_configurations',
  title: 'Organizational Configurations',
  description: 'Choose configuration by function and context.',
  requiredMetaObjects: ['Structure', 'Roles', 'Coordination Mechanism'],
  doc: [
    H1('Organizational Configurations'),
    TABLE(['Function', 'Current Config', 'Target Config', 'Rationale'], [['R&D', '', '', ''], ['Operations', '', '', ''], ['Sales/Marketing', '', '', '']])
  ],
  notes: ['Render org graphs as a secondary view if available.']
};

// 23) Overhead Value Analysis
const OVA: StrategyTemplate = {
  key: 'overhead_value_analysis',
  title: 'Overhead Value Analysis',
  description: 'Assess overhead activities for value contribution.',
  requiredMetaObjects: ['Activity', 'Cost Structure', 'Value Contribution', 'Decision'],
  doc: [
    H1('Overhead Value Analysis'),
    TABLE(['Activity', 'Cost', 'Value Contribution', 'Decision'], [['', '', '', ''], ['', '', '', '']])
  ],
  notes: ['Sort by value/cost for quick wins.']
};

// 24) Generic Strategies (Porter)
const GENERIC_STRATS: StrategyTemplate = {
  key: 'generic_strategies',
  title: "Porter's Generic Strategies",
  description: 'Choose Cost Leadership, Differentiation, or Focus.',
  requiredMetaObjects: ['Strategy', 'Target Segment', 'Capability', 'Risk'],
  doc: [
    H1("Porter's Generic Strategies"),
    TABLE(['Choice', 'Segment', 'Required Capabilities', 'Risks'], [['Cost Leadership', '', '', ''], ['Differentiation', '', '', ''], ['Focus', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Gate downstream investments based on chosen posture.']
};

// 25) Scenario Planning
const SCENARIOS: StrategyTemplate = {
  key: 'scenario_planning',
  title: 'Scenario Planning',
  description: 'Explore uncertainty axes and define strategic responses.',
  requiredMetaObjects: ['Force', 'Driver', 'Uncertainty', 'Scenario/Option', 'Leading Indicator', 'Initiative/Program'],
  doc: [
    H1('Scenario Planning'),
    H2('Critical Uncertainties'), TABLE(['Axis', 'Low', 'High'], [['', '', ''], ['', '', '']]),
    H2('Scenarios (2×2)'), TABLE(['Scenario', 'Narrative', 'Risks', 'Options'], [['S1', '', '', ''], ['S2', '', '', ''], ['S3', '', '', ''], ['S4', '', '', '']]),
    H2('Signposts / Leading Indicators'), UL(['', '', '']),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Bind triggers to options; monitor signposts on a cadence.']
};

// 26) Value Disciplines (Treacy & Wiersema)
const VALUE_DISCIPLINES: StrategyTemplate = {
  key: 'value_disciplines',
  title: 'Value Disciplines',
  description: 'Choose Operational Excellence, Customer Intimacy, or Product Leadership.',
  requiredMetaObjects: ['Strategy', 'Capability', 'Measure/KPI', 'Risk'],
  doc: [
    H1('Value Disciplines'),
    TABLE(['Discipline', 'Why', 'Critical Capabilities', 'KPIs'], [['Operational Excellence', '', '', ''], ['Customer Intimacy', '', '', ''], ['Product Leadership', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Align all initiatives to the selected discipline.']
};

// 27) Internationalisation Strategy
const INTERNATIONAL: StrategyTemplate = {
  key: 'internationalisation',
  title: 'Internationalisation Strategy',
  description: 'Balance global integration with local responsiveness.',
  requiredMetaObjects: ['Market/Segment', 'Capability', 'Risk', 'Policy/Principle'],
  doc: [
    H1('Internationalisation Strategy'),
    TABLE(['Country/Region', 'Integration vs Local', 'Capabilities', 'Risks', 'Policies'], [['', '', '', '', ''], ['', '', '', '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Capture regulatory constraints per region.']
};

// 28) Road-mapping
const ROADMAP: StrategyTemplate = {
  key: 'roadmap',
  title: 'Strategy Roadmap',
  description: 'Initiatives, dependencies, and milestones.',
  requiredMetaObjects: ['Initiative/Program', 'Dependency', 'Milestone', 'Capability', 'Application'],
  doc: [
    H1('Strategy Roadmap'),
    TIMELINE([{ date: '', text: 'Initiative A → Milestone 1' }, { date: '', text: 'Initiative B → Milestone 1' }]),
    TABLE(['Initiative', 'Owner', 'Start', 'End', 'Depends On', 'Status'], [['', '', '', '', '', ''], ['', '', '', '', '', '']])
  ],
  notes: ['Add Gantt or swimlane visualization as a secondary view.']
};

// 29) Competing Values Framework
const CVF: StrategyTemplate = {
  key: 'competing_values',
  title: 'Competing Values Framework',
  description: 'Culture profile (Create, Collaborate, Control, Compete).',
  requiredMetaObjects: ['Values/Culture', 'Objective/Goal', 'Initiative/Program', 'Measure/KPI'],
  doc: [
    H1('Competing Values Framework'),
    FIG('Culture quadrant heatmap placeholder.'),
    TABLE(['Quadrant', 'Current', 'Target', 'Actions'], [['Create', '', '', ''], ['Collaborate', '', '', ''], ['Control', '', '', ''], ['Compete', '', '', '']])
  ],
  notes: ['Pair with engagement metrics; iterate quarterly.']
};

// 30) Levels of Control (Simons)
const LEVELS_OF_CONTROL: StrategyTemplate = {
  key: 'levels_of_control',
  title: 'Levers/Levels of Control',
  description: 'Beliefs, boundaries, diagnostic, and interactive controls.',
  requiredMetaObjects: ['Policy/Principle', 'Measure/KPI', 'Risk', 'Initiative/Program'],
  doc: [
    H1('Levels of Control'),
    TABLE(['Lever', 'Definition', 'Instances / Links'], [["Beliefs", '', ''], ["Boundaries", '', ''], ["Diagnostic Controls", '', ''], ["Interactive Controls", '', '']]),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Map to governance policies and dashboards.']
};

// 31) MABA (Market Attractiveness Business Assessment)
const MABA: StrategyTemplate = {
  key: 'maba',
  title: 'MABA Screening',
  description: 'Portfolio screen by market attractiveness and business strength.',
  requiredMetaObjects: ['Market/Segment', 'Measure/KPI', 'Business Unit/Product', 'Decision'],
  doc: [
    H1('MABA Screening'),
    FIG('Bubble chart placeholder (Attractiveness vs Strength).'),
    TABLE(['Unit', 'Attractiveness Score', 'Strength Score', 'Decision'], [['', '', '', ''], ['', '', '', '']])
  ],
  notes: ['Standardize factor lists and weightings across the org.']
};

// 32) Agile Strategy Management Cycle
const AGILE_STRAT: StrategyTemplate = {
  key: 'agile_strategy_cycle',
  title: 'Agile Strategy Management Cycle',
  description: 'Hypotheses, experiments, and iteration cadence.',
  requiredMetaObjects: ['Hypothesis', 'Experiment', 'Measure/KPI', 'Objective/Goal'],
  doc: [
    H1('Agile Strategy Cycle'),
    TABLE(['Hypothesis', 'Experiment', 'Metric', 'Result', 'Next Step'], [['', '', '', '', ''], ['', '', '', '', '']]),
    KPI('North Star', ''),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Treat as continuous OKR/experiment loop; integrate A/B tools.']
};

// 33) Ashridge Mission Model
const ASHRIDGE: StrategyTemplate = {
  key: 'ashridge_mission',
  title: 'Ashridge Mission Model',
  description: 'Purpose, strategy, values, and policies/standards.',
  requiredMetaObjects: ['Purpose', 'Strategy', 'Values/Culture', 'Policy/Principle'],
  doc: [
    H1('Ashridge Mission Model'),
    H2('Purpose'), P(''),
    H2('Strategy'), P(''),
    H2('Values'), UL(['', '', '']),
    H2('Policies & Behavior Standards'), UL(['', '', '']),
    ...IMPLICATIONS_SECTION()
  ],
  notes: ['Connect to code of conduct and leadership principles.']
};

export const STRATEGY_TEMPLATES: StrategyTemplate[] = [
  SWOT,
  FIVE_FORCES,
  VALUE_CHAIN,
  STRATEGY_MAP,
  BALANCED_SCORECARD,
  BMC,
  BLUE_OCEAN,
  ANSOFF,
  BCG,
  MCK_7S,
  FIVE_PS,
  ABC,
  BENCHMARKING,
  BHAG,
  ABELL,
  CORE_COMPETENCIES,
  STRAT_PROCESS,
  GREINER,
  HOPS,
  EFQM,
  OUTSOURCING,
  ORG_CONFIG,
  OVA,
  GENERIC_STRATS,
  SCENARIOS,
  VALUE_DISCIPLINES,
  INTERNATIONAL,
  ROADMAP,
  CVF,
  LEVELS_OF_CONTROL,
  MABA,
  AGILE_STRAT,
  ASHRIDGE,
];

// Optional: look up by key
export const getStrategyTemplate = (key: string) => STRATEGY_TEMPLATES.find(t => t.key === key);

