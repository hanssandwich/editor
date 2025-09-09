// Strategy Studio — Enhanced Plate.js Templates (33 Strategy Models)
// ==================================================================
// This file contains fully Plate.js compliant templates for Strategy Studio
// Each template includes:
//  - key: unique identifier
//  - title, description: human-readable info
//  - requiredMetaObjects: ontology objects this template expects
//  - doc: Plate.js (Slate) document ready for editor loading
//  - category: strategic category for organization
//  - complexity: estimated complexity (1-5)
//  - estimatedTime: suggested completion time in minutes
//
// Enhanced features:
//  - Full Plate.js compliance with proper descendant structure
//  - Custom elements: callout, table, kpi_card, timeline, meta_mention
//  - Rich content with examples and guidance
//  - Ontology integration with meta_mention elements
//  - Enhanced tables with better structure
//  - Callout blocks for key insights and warnings

// Type definitions for Plate.js compatibility
export type PlateDescendant = { [key: string]: any }
export type PlateDocument = PlateDescendant[]

export interface StrategyTemplate {
  key: string
  title: string
  description: string
  category: 'analysis' | 'planning' | 'execution' | 'evaluation' | 'transformation'
  complexity: 1 | 2 | 3 | 4 | 5
  estimatedTime: number // minutes
  requiredMetaObjects: string[]
  doc: PlateDocument
  notes?: string[]
  tags?: string[]
}

// Enhanced helper functions for Plate.js compliance
const H1 = (text: string): PlateDescendant => ({
  type: 'h1',
  children: [{ text }]
})

const H2 = (text: string): PlateDescendant => ({
  type: 'h2',
  children: [{ text }]
})

const H3 = (text: string): PlateDescendant => ({
  type: 'h3',
  children: [{ text }]
})

const P = (text = ''): PlateDescendant => ({
  type: 'p',
  children: [{ text }]
})

const UL = (items: string[]): PlateDescendant => ({
  type: 'ul',
  children: items.map((text) => ({
    type: 'li',
    children: [{ text }]
  }))
})

const OL = (items: string[]): PlateDescendant => ({
  type: 'ol',
  children: items.map((text) => ({
    type: 'li',
    children: [{ text }]
  }))
})

const CALL = (
  variant: 'info' | 'warning' | 'success' | 'danger' = 'info',
  text: string
): PlateDescendant => ({
  type: 'callout',
  variant,
  children: [{ text }]
})

const DIV = (): PlateDescendant => ({
  type: 'divider',
  children: [{ text: '' }]
})

const TH = (text: string): PlateDescendant => ({
  type: 'th',
  children: [{ text }]
})

const TD = (text: string): PlateDescendant => ({
  type: 'td',
  children: [{ text }]
})

const TR = (cells: PlateDescendant[]): PlateDescendant => ({
  type: 'tr',
  children: cells
})

const TABLE = (header: string[], rows: string[][]): PlateDescendant => ({
  type: 'table',
  children: [
    TR(header.map(TH)),
    ...rows.map((row) => TR(row.map(TD)))
  ]
})

const KPI = (name: string, target = '', current = ''): PlateDescendant => ({
  type: 'kpi_card',
  kpiName: name,
  target,
  current,
  children: [{ text: '' }]
})

const META = (metaType: string, metaId?: string): PlateDescendant => ({
  type: 'meta_mention',
  metaType,
  metaId: metaId || null,
  children: [{ text: '' }]
})

const TIMELINE = (items: { date?: string; text: string }[]): PlateDescendant => ({
  type: 'timeline',
  children: items.map((item) => ({
    type: 'timeline_item',
    date: item.date || '',
    children: [{ text: item.text }]
  }))
})

const FIG = (caption = '', alt = ''): PlateDescendant => ({
  type: 'figure',
  caption,
  alt,
  children: [{ text: '' }]
})

// Common sections used across templates
const EXECUTIVE_SUMMARY = (): PlateDescendant[] => [
  H2('Executive Summary'),
  P('Provide a concise overview of the analysis, key findings, and recommended actions.'),
  CALL('info', 'Keep this section to 1-2 paragraphs. Focus on the most critical insights that will drive decision-making.')
]

const SCOPE_DEFINITION = (): PlateDescendant[] => [
  H2('Scope & Context'),
  TABLE(
    ['Dimension', 'Definition', 'Timeframe'],
    [
      ['Business Unit', 'Define the specific business unit or product line', ''],
      ['Geographic Scope', 'Specify markets, regions, or countries included', ''],
      ['Time Horizon', 'Short-term (1-2 years), Medium-term (3-5 years), Long-term (5+ years)', '']
    ]
  )
]

const IMPLICATIONS_SECTION = (): PlateDescendant[] => [
  H2('Strategic Implications & Actions'),
  H3('Key Objectives'),
  P('Define measurable objectives that address the analysis findings.'),
  TABLE(
    ['Objective', 'KPI', 'Target', 'Owner', 'Timeline'],
    [['', '', '', '', ''], ['', '', '', '', '']]
  ),
  H3('Initiatives & Actions'),
  TABLE(
    ['Initiative', 'Description', 'Owner', 'Budget', 'Timeline', 'Success Criteria'],
    [['', '', '', '', '', ''], ['', '', '', '', '', '']]
  ),
  H3('Risks & Mitigations'),
  TABLE(
    ['Risk', 'Probability', 'Impact', 'Mitigation', 'Owner'],
    [['', '', '', '', ''], ['', '', '', '', '']]
  ),
  H3('Dependencies & Prerequisites'),
  UL([
    'List any dependencies that must be addressed before implementation',
    'Identify prerequisite capabilities or resources needed',
    'Note any organizational changes required'
  ])
]

const MONITORING_SECTION = (): PlateDescendant[] => [
  H2('Monitoring & Review'),
  TABLE(
    ['KPI', 'Current Value', 'Target', 'Frequency', 'Owner', 'Action Threshold'],
    [['', '', '', '', '', ''], ['', '', '', '', '', '']]
  ),
  H3('Review Cadence'),
  UL([
    'Monthly: KPI tracking and early warning signals',
    'Quarterly: Comprehensive review of progress and adjustments',
    'Annually: Full strategy refresh and alignment check'
  ]),
  CALL('warning', 'Establish clear triggers for when to escalate issues or revise the strategy.')
]

// ============================================================================
// STRATEGY TEMPLATES
// ============================================================================

// 1) SWOT Analysis
const SWOT: StrategyTemplate = {
  key: 'swot',
  title: 'SWOT Analysis',
  description: 'Comprehensive assessment of internal Strengths/Weaknesses and external Opportunities/Threats with strategic implications.',
  category: 'analysis',
  complexity: 2,
  estimatedTime: 90,
  requiredMetaObjects: ['Force', 'Driver', 'Market/Segment', 'Customer/Stakeholder', 'Risk', 'Objective/Goal', 'Measure/KPI', 'Capability'],
  doc: [
    H1('SWOT Analysis'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Internal Analysis'),
    H3('Strengths'),
    P('Identify internal capabilities and resources that provide competitive advantages.'),
    UL([
      'What do we do better than our competitors?',
      'What unique resources do we have?',
      'What internal processes are highly effective?',
      'What brands/assets do we own that competitors envy?'
    ]),
    CALL('success', 'Focus on sustainable advantages that can be leveraged across multiple markets or products.'),
    H3('Weaknesses'),
    P('Identify internal limitations and areas needing improvement.'),
    UL([
      'Where do competitors have advantages over us?',
      'What internal processes are inefficient?',
      'What resources or capabilities are we lacking?',
      'What customer complaints are most common?'
    ]),
    CALL('warning', 'Prioritize weaknesses that could become critical vulnerabilities if not addressed.'),
    H2('External Analysis'),
    H3('Opportunities'),
    P('Identify external trends and situations that could benefit the organization.'),
    UL([
      'What market trends align with our strengths?',
      'What emerging technologies could we leverage?',
      'What competitor weaknesses could we exploit?',
      'What regulatory changes work in our favor?'
    ]),
    CALL('info', 'Look for opportunities where our strengths can be applied to emerging market needs.'),
    H3('Threats'),
    P('Identify external challenges and risks that could harm the organization.'),
    UL([
      'What competitive moves threaten our position?',
      'What market trends work against us?',
      'What new regulations could increase costs?',
      'What technological changes threaten our business model?'
    ]),
    CALL('danger', 'Monitor high-probability threats closely and develop contingency plans.'),
    DIV(),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Each bullet should be supported by data and evidence',
    'Use meta_mention elements to link analysis points to specific objectives or capabilities',
    'Consider both short-term tactical implications and long-term strategic shifts',
    'Involve cross-functional stakeholders to get diverse perspectives',
    'Review and update quarterly as market conditions change'
  ],
  tags: ['internal-analysis', 'external-analysis', 'competitive-positioning', 'risk-assessment']
}

// 2) Porter's Five Forces
const FIVE_FORCES: StrategyTemplate = {
  key: 'five_forces',
  title: "Porter's Five Forces Analysis",
  description: 'Assess industry attractiveness and competitive intensity through five fundamental forces.',
  category: 'analysis',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Force', 'Market/Segment', 'Supplier', 'Customer/Stakeholder', 'Competitor', 'Risk', 'Objective/Goal'],
  doc: [
    H1("Porter's Five Forces Analysis"),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Industry Structure Analysis'),
    H3('1. Threat of New Entrants'),
    TABLE(
      ['Barrier', 'Strength (High/Med/Low)', 'Evidence', 'Implications'],
      [
        ['Capital Requirements', '', '', ''],
        ['Economies of Scale', '', '', ''],
        ['Access to Distribution', '', '', ''],
        ['Regulatory Barriers', '', '', ''],
        ['Brand Loyalty', '', '', '']
      ]
    ),
    H3('2. Bargaining Power of Suppliers'),
    TABLE(
      ['Factor', 'Assessment', 'Evidence', 'Strategic Response'],
      [
        ['Supplier Concentration', '', '', ''],
        ['Switching Costs', '', '', ''],
        ['Differentiation of Inputs', '', '', ''],
        ['Importance to Supplier', '', '', ''],
        ['Threat of Forward Integration', '', '', '']
      ]
    ),
    H3('3. Bargaining Power of Buyers'),
    TABLE(
      ['Factor', 'Assessment', 'Evidence', 'Strategic Response'],
      [
        ['Buyer Concentration', '', '', ''],
        ['Purchase Volume', '', '', ''],
        ['Switching Costs', '', '', ''],
        ['Price Sensitivity', '', '', ''],
        ['Information Availability', '', '', '']
      ]
    ),
    H3('4. Threat of Substitute Products'),
    TABLE(
      ['Substitute', 'Relative Performance', 'Price Comparison', 'Switching Ease', 'Strategic Response'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('5. Rivalry Among Existing Competitors'),
    TABLE(
      ['Competitive Factor', 'Intensity Level', 'Evidence', 'Implications'],
      [
        ['Number of Competitors', '', '', ''],
        ['Industry Growth Rate', '', '', ''],
        ['Fixed Costs', '', '', ''],
        ['Exit Barriers', '', '', ''],
        ['Product Differentiation', '', '', '']
      ]
    ),
    DIV(),
    H2('Industry Attractiveness Assessment'),
    TABLE(
      ['Force', 'Overall Assessment', 'Trend', 'Strategic Implications'],
      [
        ['New Entrants', '', '', ''],
        ['Supplier Power', '', '', ''],
        ['Buyer Power', '', '', ''],
        ['Substitutes', '', '', ''],
        ['Rivalry', '', '', '']
      ]
    ),
    CALL('info', 'Overall Industry Attractiveness: Based on the five forces analysis, assess whether this is an attractive industry to compete in.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Gather competitive intelligence and market data to support assessments',
    'Consider how digital transformation affects each force',
    'Re-evaluate annually or when major market changes occur',
    'Use this framework to identify the most attractive market segments',
    'Compare results across different geographic markets'
  ],
  tags: ['industry-analysis', 'competitive-analysis', 'market-attractiveness', 'strategic-planning']
}

// 3) Business Model Canvas
const BMC: StrategyTemplate = {
  key: 'bmc',
  title: 'Business Model Canvas',
  description: 'Comprehensive framework for designing, testing, and managing business models.',
  category: 'planning',
  complexity: 3,
  estimatedTime: 150,
  requiredMetaObjects: ['Value Proposition', 'Customer/Stakeholder', 'Channel', 'Relationship', 'Key Activities (Process/Activity)', 'Key Resources (Resource/Asset)', 'Key Partners (Partnership/Alliance)', 'Cost Structure', 'Revenue Model'],
  doc: [
    H1('Business Model Canvas'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Value Propositions'),
    P('What value do we deliver to customers? What problems do we solve?'),
    TABLE(
      ['Value Proposition', 'Customer Problem Solved', 'Evidence/Validation', 'Differentiation'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H2('Customer Segments'),
    P('For whom do we create value? Who are our most important customers?'),
    TABLE(
      ['Segment', 'Description', 'Size', 'Needs', 'Willingness to Pay'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Channels'),
    P('How do we reach our customer segments? Through what channels?'),
    TABLE(
      ['Channel', 'Purpose', 'Customer Touchpoints', 'Cost', 'Effectiveness'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Customer Relationships'),
    P('What relationships do we establish with each customer segment?'),
    TABLE(
      ['Relationship Type', 'Customer Segment', 'Implementation', 'Cost', 'Retention Impact'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Revenue Streams'),
    P('How do we generate revenue from each customer segment?'),
    TABLE(
      ['Revenue Stream', 'Customer Segment', 'Pricing Model', 'Projected Revenue', 'Risks'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Key Resources'),
    P('What key resources do our value propositions require?'),
    TABLE(
      ['Resource Type', 'Description', 'Owner', 'Cost', 'Criticality'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Key Activities'),
    P('What key activities do our value propositions require?'),
    TABLE(
      ['Activity', 'Purpose', 'Owner', 'Cost', 'Frequency'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Key Partnerships'),
    P('Who are our key partners and suppliers? What key resources do they provide?'),
    TABLE(
      ['Partner', 'Purpose', 'Resources Provided', 'Relationship Type', 'Risk Assessment'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Cost Structure'),
    P('What are the most important costs inherent in our business model?'),
    TABLE(
      ['Cost Category', 'Description', 'Fixed/Variable', 'Amount', 'Driver'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Business Model Validation'),
    TABLE(
      ['Test', 'Hypothesis', 'Evidence', 'Result', 'Actions'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('success', 'Business Model Fit: Evaluate how well all nine building blocks work together and support the value propositions.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start with value propositions and customer segments, then work backwards',
    'Use this canvas for both new business models and optimizing existing ones',
    'Test assumptions through customer interviews and prototyping',
    'Consider multiple scenarios (best case, worst case, most likely)',
    'Review quarterly and update based on market feedback'
  ],
  tags: ['business-model', 'value-proposition', 'customer-segments', 'revenue-model', 'cost-structure']
}

// 4) Balanced Scorecard
const BALANCED_SCORECARD: StrategyTemplate = {
  key: 'balanced_scorecard',
  title: 'Balanced Scorecard',
  description: 'Strategic performance management system translating vision into measurable objectives across four perspectives.',
  category: 'execution',
  complexity: 4,
  estimatedTime: 180,
  requiredMetaObjects: ['Objective/Goal', 'Measure/KPI', 'Initiative/Program', 'Owner/Organization/Role', 'Strategy'],
  doc: [
    H1('Balanced Scorecard'),
    P('Strategy: Define the strategy theme that unifies all objectives.'),
    P('Timeframe: Specify the planning horizon for this scorecard.'),
    DIV(),
    H2('Financial Perspective'),
    P('How do we create value for shareholders? What financial outcomes do customers expect?'),
    TABLE(
      ['Objective', 'Measure', 'Target', 'Initiative', 'Owner', 'Status'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Customer Perspective'),
    P('How do customers see us? What is our value proposition to customers?'),
    TABLE(
      ['Objective', 'Measure', 'Target', 'Initiative', 'Owner', 'Status'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Internal Process Perspective'),
    P('What processes must we excel at to satisfy shareholders and customers?'),
    TABLE(
      ['Objective', 'Measure', 'Target', 'Initiative', 'Owner', 'Status'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Learning & Growth Perspective'),
    P('How will we sustain our ability to change and improve?'),
    TABLE(
      ['Objective', 'Measure', 'Target', 'Initiative', 'Owner', 'Status'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    DIV(),
    H2('Strategy Map'),
    P('Illustrate cause-and-effect relationships between objectives across perspectives.'),
    FIG('Strategy Map: Visual representation of objective relationships and strategic themes.'),
    CALL('info', 'Ensure all objectives are linked through cause-and-effect relationships. The learning & growth perspective should drive improvements in internal processes, which drive customer satisfaction, which drives financial results.'),
    H2('Cascading Scorecards'),
    P('How will this corporate scorecard cascade to business unit and individual scorecards?'),
    TABLE(
      ['Level', 'Owner', 'Key Objectives', 'Timeline', 'Integration Points'],
      [
        ['Corporate', '', '', '', ''],
        ['Business Unit', '', '', '', ''],
        ['Department', '', '', '', ''],
        ['Individual', '', '', '', '']
      ]
    ),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start with 3-5 objectives per perspective to maintain focus',
    'Ensure objectives are SMART (Specific, Measurable, Achievable, Relevant, Time-bound)',
    'Link initiatives directly to objectives with clear success criteria',
    'Use strategy mapping to visualize cause-and-effect relationships',
    'Review monthly for leading indicators, quarterly for comprehensive assessment'
  ],
  tags: ['performance-management', 'strategy-execution', 'kpi-management', 'strategic-alignment']
}

// 5) Blue Ocean Strategy Canvas
const BLUE_OCEAN: StrategyTemplate = {
  key: 'blue_ocean_canvas',
  title: 'Blue Ocean Strategy Canvas',
  description: 'Systematic approach to creating uncontested market space by breaking the value-cost trade-off.',
  category: 'planning',
  complexity: 4,
  estimatedTime: 200,
  requiredMetaObjects: ['Value Proposition', 'Competitor', 'Product/Service Attribute', 'Market/Segment', 'Customer/Stakeholder'],
  doc: [
    H1('Blue Ocean Strategy Canvas'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Current State Analysis'),
    H3('Industry Factors'),
    P('List the key factors that the industry competes on. Rate your offering and competitors.'),
    TABLE(
      ['Factor', 'Industry Importance', 'Our Offering', 'Competitor A', 'Competitor B'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Value Curve'),
    FIG('Value Curve: Plot your current value curve against competitors. Identify the factors where you can break the value-cost trade-off.'),
    H2('Reconstruction Process'),
    H3('Eliminate'),
    P('Which factors that the industry takes for granted should be eliminated?'),
    UL([
      'Which factors create the most cost but deliver little value?',
      'Which factors are outdated or no longer relevant?',
      'Which factors can be reduced below the industry standard?'
    ]),
    H3('Reduce'),
    P('Which factors should be reduced well below the industry standard?'),
    UL([
      'Which over-designed elements can be simplified?',
      'Which premium features create unnecessary complexity?',
      'Which factors drive up cost without proportional value?'
    ]),
    H3('Raise'),
    P('Which factors should be raised well above the industry standard?'),
    UL([
      'Which factors are under-served by the industry?',
      'Which factors would deliver exceptional value?',
      'Which factors align with emerging customer needs?'
    ]),
    H3('Create'),
    P('Which factors should be created that the industry has never offered?'),
    UL([
      'What new factors address unmet customer needs?',
      'What innovative combinations create new value?',
      'What factors would make competition irrelevant?'
    ]),
    DIV(),
    H2('ERRC Grid Summary'),
    TABLE(
      ['Action', 'Factor', 'Rationale', 'Impact on Value', 'Impact on Cost'],
      [['Eliminate', '', '', '', ''], ['Reduce', '', '', '', ''], ['Raise', '', '', '', ''], ['Create', '', '', '', '']]
    ),
    H2('New Value Curve'),
    FIG('New Value Curve: Visualize how your reconstructed offering creates a blue ocean of uncontested market space.'),
    H2('Tipping Point Factors'),
    P('Identify the factors that will make your new offering compelling enough to create a tipping point.'),
    TABLE(
      ['Factor', 'Current Level', 'Target Level', 'Tipping Point Threshold', 'Implementation Priority'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('success', 'Blue Ocean Viability: Assess whether your reconstructed offering creates sufficient value innovation to make competition irrelevant.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Focus on non-customers who are priced out, refused, or ignored by current offerings',
    'Look for factors where you can break the value-cost trade-off',
    'Start with eliminate and reduce to understand cost savings before raising and creating',
    'Test assumptions through customer discovery and prototyping',
    'Consider sequencing implementation to reach tipping points efficiently'
  ],
  tags: ['innovation', 'value-innovation', 'market-creation', 'competitive-strategy']
}

// 6) Strategy Roadmap
const STRATEGY_ROADMAP: StrategyTemplate = {
  key: 'strategy_roadmap',
  title: 'Strategy Roadmap',
  description: 'Visual timeline of strategic initiatives, dependencies, and milestones for successful execution.',
  category: 'execution',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Initiative/Program', 'Milestone', 'Dependency', 'Capability', 'Resource/Asset', 'Risk'],
  doc: [
    H1('Strategy Roadmap'),
    P('Vision: Define the strategic vision this roadmap supports.'),
    P('Horizon: Specify the timeframe covered by this roadmap.'),
    DIV(),
    H2('Strategic Themes'),
    P('Group initiatives under high-level strategic themes.'),
    TABLE(
      ['Theme', 'Description', 'Key Objectives', 'Timeline'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H2('Initiative Portfolio'),
    TABLE(
      ['Initiative', 'Theme', 'Description', 'Owner', 'Start Date', 'End Date', 'Budget', 'Priority', 'Status'],
      [['', '', '', '', '', '', '', '', ''], ['', '', '', '', '', '', '', '', '']]
    ),
    H2('Dependencies & Sequencing'),
    P('Identify dependencies between initiatives and optimal execution sequence.'),
    TABLE(
      ['Initiative', 'Dependencies', 'Predecessor', 'Successor', 'Risk of Delay'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Milestones & Checkpoints'),
    TIMELINE([
      { date: 'Q1', text: 'Foundation initiatives complete' },
      { date: 'Q2', text: 'Core capabilities operational' },
      { date: 'Q3', text: 'Market validation achieved' },
      { date: 'Q4', text: 'Full rollout and optimization' }
    ]),
    H2('Resource Requirements'),
    TABLE(
      ['Resource Type', 'Initiative', 'Quantity', 'Timeline', 'Cost', 'Sourcing Strategy'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Risk Mitigation'),
    TABLE(
      ['Risk', 'Affected Initiatives', 'Probability', 'Impact', 'Mitigation Plan', 'Owner'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Success Metrics'),
    TABLE(
      ['Initiative', 'Success Metric', 'Target', 'Measurement Method', 'Review Cadence'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('warning', 'Critical Path: Identify the sequence of initiatives that must succeed for the overall strategy to work. Monitor these closely.'),
    DIV(),
    H2('Contingency Planning'),
    P('Define backup plans for high-risk initiatives.'),
    TABLE(
      ['Initiative', 'Risk Scenario', 'Contingency Plan', 'Trigger Conditions', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Use visual timeline tools to make the roadmap more accessible',
    'Identify and protect the critical path initiatives',
    'Build in flexibility for learning and adaptation',
    'Communicate the roadmap clearly to all stakeholders',
    'Review quarterly and adjust based on progress and market conditions'
  ],
  tags: ['execution-planning', 'project-management', 'resource-planning', 'risk-management']
}

// 7) Scenario Planning
const SCENARIO_PLANNING: StrategyTemplate = {
  key: 'scenario_planning',
  title: 'Scenario Planning',
  description: 'Systematic approach to anticipating and preparing for multiple future scenarios.',
  category: 'planning',
  complexity: 4,
  estimatedTime: 160,
  requiredMetaObjects: ['Force', 'Driver', 'Uncertainty', 'Scenario/Option', 'Leading Indicator', 'Initiative/Program', 'Risk'],
  doc: [
    H1('Scenario Planning'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Critical Uncertainties'),
    P('Identify the key uncertainties that will most impact your strategy.'),
    TABLE(
      ['Uncertainty', 'Description', 'Time Horizon', 'Current Trend', 'Impact Level'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Scenario Framework'),
    P('Create a 2x2 matrix of the most critical uncertainties.'),
    TABLE(
      ['Scenario', 'Uncertainty 1 (Low)', 'Uncertainty 1 (High)'],
      [
        ['Uncertainty 2 (Low)', '', ''],
        ['Uncertainty 2 (High)', '', '']
      ]
    ),
    H2('Scenario Development'),
    H3('Scenario 1: [Name]'),
    P('Narrative description of this scenario.'),
    TABLE(
      ['Key Drivers', 'Implications', 'Probability', 'Early Warning Signals'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H3('Scenario 2: [Name]'),
    P('Narrative description of this scenario.'),
    TABLE(
      ['Key Drivers', 'Implications', 'Probability', 'Early Warning Signals'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H3('Scenario 3: [Name]'),
    P('Narrative description of this scenario.'),
    TABLE(
      ['Key Drivers', 'Implications', 'Probability', 'Early Warning Signals'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H3('Scenario 4: [Name]'),
    P('Narrative description of this scenario.'),
    TABLE(
      ['Key Drivers', 'Implications', 'Probability', 'Early Warning Signals'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H2('Strategic Options'),
    P('Develop strategic options that work across multiple scenarios.'),
    TABLE(
      ['Option', 'Description', 'Robustness', 'Cost', 'Timeline', 'Triggers'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Signposts & Leading Indicators'),
    P('Identify indicators that will signal which scenario is unfolding.'),
    TABLE(
      ['Indicator', 'Scenario Association', 'Current Value', 'Threshold', 'Monitoring Frequency', 'Owner'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('No-Regrets Moves'),
    P('Identify actions that create value regardless of which scenario unfolds.'),
    UL([
      'Actions that are low-cost but high-value across scenarios',
      'Capabilities that provide flexibility for multiple futures',
      'Relationships that open multiple strategic options'
    ]),
    CALL('info', 'Scenario Planning is not about predicting the future but preparing for multiple futures. Focus on building strategic flexibility.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Focus on uncertainties you can influence, not just external factors',
    'Develop narratives for each scenario to make them vivid and memorable',
    'Identify signposts that are leading indicators, not lagging ones',
    'Build options that are robust across scenarios rather than optimizing for one',
    'Review scenarios annually and update based on new information'
  ],
  tags: ['future-planning', 'risk-management', 'strategic-flexibility', 'uncertainty-management']
}

// 8) Ansoff Matrix
const ANSOFF: StrategyTemplate = {
  key: 'ansoff',
  title: 'Ansoff Growth Matrix',
  description: 'Framework for evaluating growth opportunities through product-market combinations.',
  category: 'planning',
  complexity: 2,
  estimatedTime: 60,
  requiredMetaObjects: ['Market/Segment', 'Product', 'Objective/Goal', 'Risk', 'Initiative/Program'],
  doc: [
    H1('Ansoff Growth Matrix'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Market Penetration'),
    P('Grow existing products in existing markets through increased market share.'),
    TABLE(
      ['Strategy', 'Tactics', 'Objectives', 'Risks', 'Resources Needed'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Product Development'),
    P('Develop new products for existing markets.'),
    TABLE(
      ['Strategy', 'Tactics', 'Objectives', 'Risks', 'Resources Needed'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Market Development'),
    P('Enter new markets with existing products.'),
    TABLE(
      ['Strategy', 'Tactics', 'Objectives', 'Risks', 'Resources Needed'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Diversification'),
    P('Enter new markets with new products.'),
    TABLE(
      ['Strategy', 'Tactics', 'Objectives', 'Risks', 'Resources Needed'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Strategic Assessment'),
    TABLE(
      ['Quadrant', 'Attractiveness', 'Feasibility', 'Priority', 'Timeline'],
      [
        ['Market Penetration', '', '', '', ''],
        ['Product Development', '', '', '', ''],
        ['Market Development', '', '', '', ''],
        ['Diversification', '', '', '', '']
      ]
    ),
    CALL('info', 'Focus on 1-2 quadrants that align with your core competencies and market opportunities.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Assess each quadrant based on your current capabilities and market knowledge',
    'Market penetration is usually lowest risk, diversification is highest risk',
    'Consider hybrid strategies that combine elements from multiple quadrants',
    'Validate assumptions through market research and customer feedback'
  ],
  tags: ['growth-strategy', 'product-market-expansion', 'risk-assessment']
}

// 9) Value Disciplines
const VALUE_DISCIPLINES: StrategyTemplate = {
  key: 'value_disciplines',
  title: 'Value Disciplines',
  description: 'Choose between Operational Excellence, Customer Intimacy, or Product Leadership.',
  category: 'planning',
  complexity: 3,
  estimatedTime: 90,
  requiredMetaObjects: ['Strategy', 'Capability', 'Measure/KPI', 'Customer/Stakeholder', 'Process'],
  doc: [
    H1('Value Disciplines Analysis'),
    ...EXECUTIVE_SUMMARY(),
    H2('Operational Excellence'),
    P('Compete on price and convenience through operational efficiency.'),
    TABLE(
      ['Aspect', 'Current State', 'Target State', 'Key Initiatives', 'KPIs'],
      [
        ['Cost Structure', '', '', '', ''],
        ['Process Efficiency', '', '', '', ''],
        ['Supply Chain', '', '', '', ''],
        ['Quality Control', '', '', '', '']
      ]
    ),
    H2('Customer Intimacy'),
    P('Compete on service and relationship through deep customer understanding.'),
    TABLE(
      ['Aspect', 'Current State', 'Target State', 'Key Initiatives', 'KPIs'],
      [
        ['Customer Segmentation', '', '', '', ''],
        ['Relationship Management', '', '', '', ''],
        ['Customization', '', '', '', ''],
        ['Service Quality', '', '', '', '']
      ]
    ),
    H2('Product Leadership'),
    P('Compete on innovation and brand through breakthrough products.'),
    TABLE(
      ['Aspect', 'Current State', 'Target State', 'Key Initiatives', 'KPIs'],
      [
        ['Innovation Pipeline', '', '', '', ''],
        ['R&D Investment', '', '', '', ''],
        ['Time to Market', '', '', '', ''],
        ['Brand Strength', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Strategic Choice'),
    TABLE(
      ['Discipline', 'Fit with Strategy', 'Current Capabilities', 'Required Investments', 'Recommendation'],
      [
        ['Operational Excellence', '', '', '', ''],
        ['Customer Intimacy', '', '', '', ''],
        ['Product Leadership', '', '', '', '']
      ]
    ),
    CALL('success', 'Choose ONE primary value discipline to avoid diluting your competitive advantage.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Most companies should choose one primary discipline and excel at it',
    'Assess your current position honestly before choosing',
    'The chosen discipline should align with your competitive advantage',
    'Success requires trade-offs - you cannot excel at all three simultaneously'
  ],
  tags: ['competitive-strategy', 'value-creation', 'capability-building']
}

// 11) Porter's Value Chain
const VALUE_CHAIN: StrategyTemplate = {
  key: 'value_chain',
  title: "Porter's Value Chain",
  description: 'Analyze primary and support activities to identify competitive advantages and cost drivers.',
  category: 'analysis',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Activity', 'Process', 'Capability', 'Resource/Asset', 'Cost Structure', 'Measure/KPI'],
  doc: [
    H1("Porter's Value Chain Analysis"),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Primary Activities'),
    P('Activities that create and deliver the product or service to customers.'),
    H3('Inbound Logistics'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Operations'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Outbound Logistics'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Marketing & Sales'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Service'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Support Activities'),
    P('Activities that support the primary activities and provide infrastructure.'),
    H3('Firm Infrastructure'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Human Resource Management'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Technology Development'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Procurement'),
    TABLE(
      ['Activity', 'Description', 'Cost Drivers', 'Efficiency Opportunities', 'KPIs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Value Chain Analysis'),
    TABLE(
      ['Activity Category', 'Current Cost', 'Industry Average', 'Gap Analysis', 'Improvement Priority'],
      [
        ['Inbound Logistics', '', '', '', ''],
        ['Operations', '', '', '', ''],
        ['Outbound Logistics', '', '', '', ''],
        ['Marketing & Sales', '', '', '', ''],
        ['Service', '', '', '', ''],
        ['Infrastructure', '', '', '', ''],
        ['HR Management', '', '', '', ''],
        ['Technology', '', '', '', ''],
        ['Procurement', '', '', '', '']
      ]
    ),
    H2('Competitive Advantages'),
    P('Identify activities where you have or can develop sustainable competitive advantages.'),
    TABLE(
      ['Activity', 'Competitive Advantage', 'Sustainability', 'Investment Needed', 'Timeline'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('success', 'Focus on activities where you can achieve cost leadership, differentiation, or both.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Map out your entire value creation process from input to customer delivery',
    'Identify cost drivers for each activity to understand where costs originate',
    'Look for linkages between activities that create competitive advantages',
    'Compare your cost structure with industry benchmarks',
    'Focus improvement efforts on activities with highest cost impact'
  ],
  tags: ['value-chain-analysis', 'cost-analysis', 'competitive-advantage', 'operations']
}

// 12) BCG Matrix
const BCG_MATRIX: StrategyTemplate = {
  key: 'bcg_matrix',
  title: 'BCG Growth-Share Matrix',
  description: 'Portfolio analysis framework categorizing business units by market growth and relative share.',
  category: 'analysis',
  complexity: 2,
  estimatedTime: 75,
  requiredMetaObjects: ['Product', 'Measure/KPI', 'Business Unit/Product', 'Investment Decision'],
  doc: [
    H1('BCG Growth-Share Matrix'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Portfolio Assessment'),
    P('Evaluate each business unit/product based on market growth rate and relative market share.'),
    TABLE(
      ['Business Unit/Product', 'Market Size', 'Market Growth %', 'Our Market Share %', 'Industry Leader Share %', 'Relative Share Ratio'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    DIV(),
    H2('BCG Matrix Positioning'),
    P('Categorize each business unit based on the matrix quadrants.'),
    TABLE(
      ['Business Unit', 'Matrix Position', 'Cash Flow', 'Investment Strategy', 'Strategic Action'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Stars (High Growth, High Share)'),
    P('High growth, high share businesses that require significant investment to maintain leadership.'),
    TABLE(
      ['Business Unit', 'Current Investment', 'Required Investment', 'Expected Returns', 'Risks'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Cash Cows (Low Growth, High Share)'),
    P('Mature, high share businesses that generate significant cash flow.'),
    TABLE(
      ['Business Unit', 'Cash Generation', 'Reinvestment Needs', 'Divestment Potential', 'Support Strategy'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Question Marks (High Growth, Low Share)'),
    P('High growth businesses with low market share requiring investment decisions.'),
    TABLE(
      ['Business Unit', 'Investment Required', 'Market Potential', 'Competitive Position', 'Decision'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Dogs (Low Growth, Low Share)'),
    P('Low growth, low share businesses that may need divestment or turnaround.'),
    TABLE(
      ['Business Unit', 'Current Performance', 'Turnaround Potential', 'Divestment Value', 'Action Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Portfolio Strategy'),
    TABLE(
      ['Strategic Objective', 'Key Actions', 'Timeline', 'Resources Required', 'Success Metrics'],
      [
        ['Build Stars', '', '', '', ''],
        ['Milk Cash Cows', '', '', '', ''],
        ['Fix or Divest Question Marks', '', '', '', ''],
        ['Manage Dogs', '', '', '', '']
      ]
    ),
    CALL('info', 'The goal is to achieve portfolio balance: Stars for growth, Cash Cows for funding, minimal Question Marks and Dogs.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Use consistent definitions for market size and growth across all business units',
    'Validate market share data with reliable industry sources',
    'Consider qualitative factors beyond just quantitative metrics',
    'Regular portfolio reviews should happen quarterly or annually',
    'Balance short-term cash needs with long-term growth investments'
  ],
  tags: ['portfolio-analysis', 'growth-strategy', 'resource-allocation', 'business-unit-strategy']
}

// 13) McKinsey 7-S Framework
const MCKINSEY_7S: StrategyTemplate = {
  key: 'mckinsey_7s',
  title: 'McKinsey 7-S Framework',
  description: 'Organizational alignment framework ensuring all elements work together harmoniously.',
  category: 'transformation',
  complexity: 4,
  estimatedTime: 180,
  requiredMetaObjects: ['Strategy', 'Structure', 'Systems', 'Skills', 'Staff', 'Style', 'Values/Culture'],
  doc: [
    H1('McKinsey 7-S Analysis'),
    ...EXECUTIVE_SUMMARY(),
    H2('Framework Overview'),
    P('The 7-S Framework examines seven interdependent elements that determine organizational effectiveness.'),
    TABLE(
      ['Element', 'Type', 'Definition', 'Current State', 'Target State', 'Gaps'],
      [
        ['Strategy', 'Hard', 'Plan for competitive advantage', '', '', ''],
        ['Structure', 'Hard', 'Organizational hierarchy and reporting', '', '', ''],
        ['Systems', 'Hard', 'Processes, procedures, and routines', '', '', ''],
        ['Skills', 'Soft', 'Capabilities and competencies', '', '', ''],
        ['Staff', 'Soft', 'Human resources and demographics', '', '', ''],
        ['Style', 'Soft', 'Leadership and management approach', '', '', ''],
        ['Shared Values', 'Soft', 'Organizational culture and beliefs', '', '', '']
      ]
    ),
    DIV(),
    H2('Detailed Analysis'),
    H3('Strategy'),
    P('What is our competitive strategy and how does it create value?'),
    TABLE(
      ['Aspect', 'Current Strategy', 'Effectiveness', 'Alignment with Market', 'Recommended Changes'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Structure'),
    P('How is the organization structured and does it support strategy execution?'),
    TABLE(
      ['Structural Element', 'Current Design', 'Effectiveness', 'Strategy Alignment', 'Recommended Changes'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Systems'),
    P('What systems and processes enable strategy execution?'),
    TABLE(
      ['System Type', 'Current System', 'Effectiveness', 'Integration Level', 'Improvement Needs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Skills'),
    P('What capabilities and competencies do we need and possess?'),
    TABLE(
      ['Skill Category', 'Current Level', 'Required Level', 'Gap', 'Development Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Staff'),
    P('Do we have the right people in the right roles?'),
    TABLE(
      ['Staff Dimension', 'Current State', 'Ideal State', 'Gap Analysis', 'Action Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Style'),
    P('What is our leadership and management approach?'),
    TABLE(
      ['Leadership Aspect', 'Current Style', 'Effective Style', 'Cultural Fit', 'Development Needs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Shared Values'),
    P('What beliefs and values drive our organizational culture?'),
    TABLE(
      ['Value Category', 'Current Values', 'Desired Values', 'Alignment Level', 'Reinforcement Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('7-S Alignment Assessment'),
    P('Evaluate how well the seven elements work together.'),
    TABLE(
      ['Element Pair', 'Current Alignment', 'Issues', 'Improvement Priority', 'Action Plan'],
      [
        ['Strategy ↔ Structure', '', '', '', ''],
        ['Strategy ↔ Systems', '', '', '', ''],
        ['Strategy ↔ Skills', '', '', '', ''],
        ['Strategy ↔ Staff', '', '', '', ''],
        ['Strategy ↔ Style', '', '', '', ''],
        ['Strategy ↔ Values', '', '', '', ''],
        ['Structure ↔ Systems', '', '', '', ''],
        ['Structure ↔ Skills', '', '', '', ''],
        ['Structure ↔ Staff', '', '', '', ''],
        ['Structure ↔ Style', '', '', '', ''],
        ['Structure ↔ Values', '', '', '', '']
      ]
    ),
    CALL('warning', 'Organizational change requires addressing all 7-S elements. Ignoring soft elements (Skills, Staff, Style, Values) is a common failure point.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'All elements must be mutually reinforcing - change one and you affect all others',
    'Start with strategy and structure, then address systems and soft elements',
    'Soft elements are often more important than hard elements for long-term success',
    'Use this framework for both organizational assessment and change management',
    'Regular alignment check-ups prevent strategy execution failures'
  ],
  tags: ['organizational-alignment', 'change-management', 'organizational-design', 'strategy-execution']
}

// 14) Mintzberg 5Ps of Strategy
const MINTZBERG_5PS: StrategyTemplate = {
  key: 'mintzberg_5ps',
  title: 'Mintzberg 5Ps of Strategy',
  description: 'Five different ways to understand and approach strategy development.',
  category: 'planning',
  complexity: 3,
  estimatedTime: 90,
  requiredMetaObjects: ['Strategy', 'Driver', 'Force', 'Initiative/Program'],
  doc: [
    H1('Mintzberg 5Ps of Strategy'),
    ...EXECUTIVE_SUMMARY(),
    H2('Strategy Perspectives'),
    P('Mintzberg identified five different ways to view strategy, each providing unique insights.'),
    DIV(),
    H2('Plan'),
    P('Strategy as an intended course of action - deliberate, analytical planning.'),
    TABLE(
      ['Planning Element', 'Current State', 'Effectiveness', 'Improvement Areas', 'Actions'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Strategic Planning Process'),
    UL([
      'Environmental analysis and forecasting',
      'Goal setting and objective definition',
      'Strategy formulation and evaluation',
      'Implementation planning and resource allocation',
      'Monitoring and control systems'
    ]),
    H2('Pattern'),
    P('Strategy as a consistent pattern of behavior - what actually happens over time.'),
    TABLE(
      ['Behavioral Pattern', 'Observed Behavior', 'Consistency', 'Effectiveness', 'Alignment with Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Emergent Strategy Elements'),
    UL([
      'Learning from experience and adaptation',
      'Opportunistic responses to market changes',
      'Incremental adjustments based on feedback',
      'Experimental approaches and pilot programs',
      'Bottom-up innovation and improvement'
    ]),
    H2('Position'),
    P('Strategy as an organization\'s position in its environment - competitive positioning.'),
    TABLE(
      ['Positioning Element', 'Current Position', 'Competitive Advantage', 'Sustainability', 'Threats'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Market Positioning Analysis'),
    UL([
      'Target market segments and customer needs',
      'Competitive differentiation and unique value',
      'Resource and capability deployment',
      'Network position and partnerships',
      'Regulatory and environmental positioning'
    ]),
    H2('Perspective'),
    P('Strategy as a conceptual framework for interpreting the world - organizational worldview.'),
    TABLE(
      ['Perspective Element', 'Current View', 'Alignment', 'Effectiveness', 'Development Needs'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Organizational Perspective'),
    UL([
      'Core beliefs and assumptions about the business',
      'Interpretation of market signals and trends',
      'Understanding of competitive dynamics',
      'View of organizational capabilities and limitations',
      'Perception of stakeholder expectations and needs'
    ]),
    H2('Ploy'),
    P('Strategy as a specific maneuver to outwit competitors - competitive tactics.'),
    TABLE(
      ['Strategic Ploy', 'Objective', 'Feasibility', 'Risk Level', 'Expected Impact'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Competitive Maneuvers'),
    UL([
      'Preemptive moves to secure market position',
      'Disruptive actions to change industry rules',
      'Defensive responses to competitive threats',
      'Cooperative strategies with competitors',
      'Timing and sequencing of strategic moves'
    ]),
    DIV(),
    H2('5Ps Integration'),
    P('How do the five perspectives work together in your strategy?'),
    TABLE(
      ['Integration Area', 'Plan', 'Pattern', 'Position', 'Perspective', 'Ploy', 'Overall Alignment'],
      [
        ['Market Strategy', '', '', '', '', '', ''],
        ['Operational Strategy', '', '', '', '', '', ''],
        ['Organizational Strategy', '', '', '', '', '', ''],
        ['Competitive Strategy', '', '', '', '', '', '']
      ]
    ),
    CALL('info', 'Effective strategy requires balance across all five perspectives. Over-reliance on any single view limits strategic effectiveness.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Use all five perspectives to get a complete picture of your strategy',
    'The pattern perspective often reveals what actually happens vs. what was planned',
    'Perspectives should reinforce each other rather than conflict',
    'Regular assessment of all five Ps prevents strategic blind spots',
    'Different perspectives may be more or less relevant at different organizational levels'
  ],
  tags: ['strategy-formulation', 'strategic-thinking', 'organizational-behavior', 'competitive-strategy']
}

// 15) Activity-Based Costing
const ACTIVITY_BASED_COSTING: StrategyTemplate = {
  key: 'activity_based_costing',
  title: 'Activity-Based Costing (ABC)',
  description: 'Cost accounting methodology that assigns overhead costs to specific activities.',
  category: 'analysis',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Process', 'Activity', 'Resource/Asset', 'Cost Structure', 'Measure/KPI'],
  doc: [
    H1('Activity-Based Costing Analysis'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Activity Identification'),
    P('Identify all activities that consume resources and drive costs.'),
    TABLE(
      ['Activity', 'Description', 'Activity Type', 'Frequency', 'Resource Intensity'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Cost Driver Analysis'),
    P('Identify the factors that cause costs to be incurred (cost drivers).'),
    TABLE(
      ['Activity', 'Primary Cost Driver', 'Cost Driver Volume', 'Cost per Driver', 'Total Activity Cost'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Resource Consumption'),
    P('Analyze how resources are consumed by different activities.'),
    TABLE(
      ['Resource Type', 'Total Cost', 'Activity A', 'Activity B', 'Activity C', 'Unallocated'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Activity Cost Pools'),
    P('Group activities into cost pools for analysis and allocation.'),
    TABLE(
      ['Cost Pool', 'Activities Included', 'Total Pool Cost', 'Cost Allocation Base', 'Allocation Rate'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Product/Service Costing'),
    P('Calculate accurate costs for products and services using activity-based costing.'),
    TABLE(
      ['Product/Service', 'Volume', 'Activity 1 Cost', 'Activity 2 Cost', 'Activity 3 Cost', 'Total Cost per Unit'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    DIV(),
    H2('Cost Analysis Insights'),
    H3('Cost Distortion Analysis'),
    TABLE(
      ['Product/Service', 'Traditional Cost', 'ABC Cost', 'Cost Difference', 'Profit Impact'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Activity Efficiency Analysis'),
    TABLE(
      ['Activity', 'Current Cost', 'Benchmark Cost', 'Efficiency Gap', 'Improvement Potential'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Process Improvement Opportunities'),
    TABLE(
      ['Process', 'Current Cost Drivers', 'Improvement Options', 'Expected Savings', 'Implementation Effort'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('success', 'ABC often reveals that traditional costing methods significantly distort product profitability and resource consumption patterns.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'ABC is particularly valuable for companies with diverse product lines and complex overhead structures',
    'Start with high-value activities and work down to lower-value ones',
    'Cost drivers must be measurable and have a clear causal relationship with costs',
    'Regular updates are needed as processes and cost structures change',
    'Use ABC insights to drive process improvements and pricing decisions'
  ],
  tags: ['cost-analysis', 'cost-accounting', 'activity-analysis', 'profitability-analysis']
}

// 16) Benchmarking
const BENCHMARKING: StrategyTemplate = {
  key: 'benchmarking',
  title: 'Benchmarking Analysis',
  description: 'Systematic process of comparing organizational performance against industry leaders.',
  category: 'analysis',
  complexity: 2,
  estimatedTime: 90,
  requiredMetaObjects: ['Measure/KPI', 'Capability', 'Peer Set', 'Target'],
  doc: [
    H1('Benchmarking Analysis'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Benchmarking Framework'),
    P('Define the scope, peer group, and key performance indicators for benchmarking.'),
    TABLE(
      ['Benchmarking Element', 'Definition', 'Scope', 'Data Sources'],
      [
        ['Peer Group Selection', '', '', ''],
        ['KPI Selection', '', '', ''],
        ['Data Collection Method', '', '', ''],
        ['Analysis Approach', '', '', '']
      ]
    ),
    H2('Peer Group Definition'),
    P('Identify comparable organizations for performance comparison.'),
    TABLE(
      ['Peer Company', 'Industry Position', 'Size Comparison', 'Geographic Focus', 'Relevance Rating'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Key Performance Indicators'),
    P('Define metrics to benchmark against industry leaders.'),
    TABLE(
      ['KPI Category', 'Specific Metric', 'Current Value', 'Industry Leader', 'Industry Average', 'Gap Analysis'],
      [
        ['Financial Performance', '', '', '', '', ''],
        ['Operational Efficiency', '', '', '', '', ''],
        ['Customer Satisfaction', '', '', '', '', ''],
        ['Innovation', '', '', '', '', ''],
        ['Employee Engagement', '', '', '', '', '']
      ]
    ),
    H2('Process Benchmarking'),
    P('Compare specific processes and practices with best-in-class performers.'),
    TABLE(
      ['Process Area', 'Current Practice', 'Best Practice', 'Gap Analysis', 'Adoption Priority'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Capability Assessment'),
    P('Evaluate organizational capabilities against industry leaders.'),
    TABLE(
      ['Capability', 'Current Level', 'Leader Level', 'Development Priority', 'Investment Required'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Benchmarking Insights'),
    H3('Performance Gaps'),
    TABLE(
      ['KPI', 'Current Performance', 'Best in Class', 'Gap Size', 'Gap Type'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Best Practice Identification'),
    TABLE(
      ['Practice Area', 'Leading Company', 'Practice Description', 'Transferability', 'Adoption Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Improvement Roadmap'),
    TIMELINE([
      { date: 'Q1', text: 'Complete gap analysis and prioritize improvements' },
      { date: 'Q2', text: 'Implement quick-win improvements' },
      { date: 'Q3', text: 'Adopt best practices from leaders' },
      { date: 'Q4', text: 'Measure improvement impact and adjust' }
    ]),
    CALL('info', 'Benchmarking is not about copying competitors but learning from best practices to achieve superior performance.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Select peers that are truly comparable in size, market, and business model',
    'Focus on processes and practices, not just outcomes',
    'Ensure data quality and comparability across organizations',
    'Look for "pockets of excellence" within your own organization first',
    'Combine benchmarking with internal process improvement initiatives'
  ],
  tags: ['performance-comparison', 'best-practices', 'process-improvement', 'competitive-analysis']
}

// 17) BHAG (Big Hairy Audacious Goal)
const BHAG: StrategyTemplate = {
  key: 'bhag',
  title: 'BHAG (Big Hairy Audacious Goal)',
  description: 'Ambitious, long-term goal that inspires and focuses organizational effort.',
  category: 'planning',
  complexity: 2,
  estimatedTime: 75,
  requiredMetaObjects: ['Vision', 'Objective/Goal', 'Measure/KPI', 'Milestone'],
  doc: [
    H1('BHAG Development'),
    ...EXECUTIVE_SUMMARY(),
    H2('BHAG Definition'),
    P('A BHAG should be clear, compelling, and challenging enough to require 10-25 years of effort.'),
    TABLE(
      ['BHAG Element', 'Description', 'Example', 'Our BHAG'],
      [
        ['Big', 'Significant, industry-changing scale', 'Put a man on the moon', ''],
        ['Hairy', 'Challenging, uncomfortable stretch', 'Revolutionary breakthrough', ''],
        ['Audacious', 'Bold, daring, seemingly impossible', 'Transform healthcare delivery', ''],
        ['Goal', 'Specific, measurable endpoint', 'Achieve zero carbon emissions', '']
      ]
    ),
    H2('BHAG Criteria Assessment'),
    P('Evaluate your BHAG against key success criteria.'),
    TABLE(
      ['Criteria', 'Description', 'Assessment', 'Strengths', 'Weaknesses'],
      [
        ['Clarity', 'Clear, understandable, memorable', '', '', ''],
        ['Inspiration', 'Motivates and energizes people', '', '', ''],
        ['Focus', 'Aligns efforts and resources', '', '', ''],
        ['Feasibility', 'Possible with extreme effort', '', '', ''],
        ['Measurability', 'Progress can be tracked', '', '', ''],
        ['Time-bound', 'Has a clear timeframe', '', '', '']
      ]
    ),
    H2('BHAG Refinement'),
    P('Iterate on your BHAG to make it more compelling and achievable.'),
    TABLE(
      ['Version', 'BHAG Statement', 'Strengths', 'Weaknesses', 'Improvements'],
      [['1.0', '', '', '', ''], ['2.0', '', '', '', '']]
    ),
    H2('BHAG Cascade'),
    P('Break down the BHAG into intermediate milestones and objectives.'),
    TABLE(
      ['Timeframe', 'Milestone', 'Key Objectives', 'Success Metrics', 'Resource Needs'],
      [
        ['Years 1-3', '', '', '', ''],
        ['Years 4-7', '', '', '', ''],
        ['Years 8-10', '', '', '', ''],
        ['Years 11-15', '', '', '', ''],
        ['Years 16-20', '', '', '', ''],
        ['Years 21-25', '', '', '', '']
      ]
    ),
    H2('BHAG Communication'),
    P('Develop communication strategy to inspire and align the organization.'),
    TABLE(
      ['Stakeholder Group', 'Key Messages', 'Communication Method', 'Frequency', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('BHAG Tracking Dashboard'),
    TABLE(
      ['KPI Category', 'Specific Metric', 'Current Value', 'Year 5 Target', 'Year 10 Target', 'Year 15 Target'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    CALL('success', 'A great BHAG should make people uncomfortable but excited. It should be so big that it forces you to think and act differently.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'BHAGs should be about 10x bigger than current goals to truly stretch the organization',
    'Focus on the journey as much as the destination - BHAGs evolve over time',
    'Regularly communicate progress and celebrate milestones',
    'BHAGs should align with core values and organizational purpose',
    'Be prepared to adjust the BHAG as market conditions and capabilities change'
  ],
  tags: ['vision-setting', 'strategic-goals', 'organizational-inspiration', 'long-term-planning']
}

// 18) Abell Business Definition
const ABELL_MODEL: StrategyTemplate = {
  key: 'abell_business_definition',
  title: 'Abell Business Definition Model',
  description: 'Three-dimensional framework for defining business scope and strategy.',
  category: 'planning',
  complexity: 2,
  estimatedTime: 60,
  requiredMetaObjects: ['Customer/Stakeholder', 'Need', 'Technology/Platform'],
  doc: [
    H1('Abell Business Definition'),
    ...EXECUTIVE_SUMMARY(),
    H2('Business Definition Framework'),
    P('Define your business across three dimensions: Customer Groups, Customer Needs, and Technologies.'),
    TABLE(
      ['Dimension', 'Definition', 'Current Scope', 'Target Scope', 'Strategic Implications'],
      [
        ['Customer Groups', 'Who are your customers?', '', '', ''],
        ['Customer Needs', 'What needs do you satisfy?', '', '', ''],
        ['Technologies', 'How do you satisfy those needs?', '', '', '']
      ]
    ),
    DIV(),
    H2('Customer Groups Analysis'),
    P('Define the customer segments you serve or could serve.'),
    TABLE(
      ['Customer Group', 'Description', 'Size', 'Needs', 'Current Focus', 'Future Potential'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H2('Customer Needs Analysis'),
    P('Identify the fundamental needs you address for each customer group.'),
    TABLE(
      ['Customer Need', 'Description', 'Importance', 'Current Satisfaction', 'Competitive Position'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Technology Analysis'),
    P('Define the technologies and capabilities used to satisfy customer needs.'),
    TABLE(
      ['Technology', 'Description', 'Maturity', 'Competitive Advantage', 'Future Potential'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Business Definition Matrix'),
    P('Map the relationships between customer groups, needs, and technologies.'),
    TABLE(
      ['Customer Group → Need', 'Primary Technology', 'Secondary Technologies', 'Gaps', 'Opportunities'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Strategic Positioning'),
    P('Evaluate your current position and identify strategic moves.'),
    TABLE(
      ['Strategic Dimension', 'Current Position', 'Target Position', 'Required Changes', 'Timeline'],
      [
        ['Customer Groups', '', '', '', ''],
        ['Customer Needs', '', '', '', ''],
        ['Technologies', '', '', '', '']
      ]
    ),
    H2('Growth Opportunities'),
    P('Identify expansion opportunities within the three dimensions.'),
    TABLE(
      ['Opportunity Type', 'Description', 'Feasibility', 'Strategic Fit', 'Priority'],
      [
        ['New Customer Groups', '', '', '', ''],
        ['New Customer Needs', '', '', '', ''],
        ['New Technologies', '', '', '', ''],
        ['Technology Substitution', '', '', '', '']
      ]
    ),
    CALL('info', 'The Abell model helps identify whether you are in the right business and where you have growth opportunities.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Use this model to clarify your business definition and identify growth opportunities',
    'Changes in any dimension affect the other two - consider interdependencies',
    'Regularly reassess your business definition as markets and technologies evolve',
    'Use this framework for strategic planning and portfolio management decisions',
    'Clear business definition prevents mission creep and resource dilution'
  ],
  tags: ['business-definition', 'strategic-scope', 'market-expansion', 'portfolio-strategy']
}

// 19) Core Competencies
const CORE_COMPETENCIES: StrategyTemplate = {
  key: 'core_competencies',
  title: 'Core Competencies Analysis',
  description: 'Identify and develop distinctive capabilities that provide sustainable competitive advantage.',
  category: 'analysis',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Competency', 'Capability', 'Resource/Asset', 'Measure/KPI'],
  doc: [
    H1('Core Competencies Analysis'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Competency Identification'),
    P('Identify organizational capabilities that could be sources of competitive advantage.'),
    TABLE(
      ['Potential Competency', 'Description', 'Evidence', 'Rarity', 'Value to Customers'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('VRIO Framework Analysis'),
    P('Evaluate each potential competency using the VRIO framework.'),
    TABLE(
      ['Competency', 'Valuable', 'Rare', 'Inimitable', 'Organized', 'Competitive Implication'],
      [['', '', '', '', '', ''], ['', '', '', '', '', '']]
    ),
    H3('Valuable'),
    P('Does this competency allow you to exploit opportunities or neutralize threats?'),
    H3('Rare'),
    P('Do few competitors possess this competency?'),
    H3('Inimitable'),
    P('Is this competency difficult or costly for competitors to imitate?'),
    H3('Organized'),
    P('Is the organization structured to exploit this competency?'),
    DIV(),
    H2('Core Competencies'),
    P('Based on VRIO analysis, identify your true core competencies.'),
    TABLE(
      ['Core Competency', 'VRIO Score', 'Evidence', 'Competitive Advantage', 'Sustainability'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Competency Development'),
    P('Assess current competency levels and development needs.'),
    TABLE(
      ['Competency', 'Current Level', 'Target Level', 'Development Plan', 'Timeline'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Resource Allocation'),
    P('Determine resource allocation to support core competency development.'),
    TABLE(
      ['Competency', 'Annual Investment', 'Resource Types', 'Expected ROI', 'Risk Assessment'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Competency Leveraging'),
    P('Identify opportunities to leverage core competencies across the business.'),
    TABLE(
      ['Competency', 'Current Applications', 'New Opportunities', 'Synergies', 'Implementation Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('success', 'Core competencies should be the foundation of your strategy. They define what you do better than anyone else.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Focus on competencies that meet all four VRIO criteria',
    'Core competencies should be difficult for competitors to imitate or acquire',
    'Regularly reassess your core competencies as markets evolve',
    'Invest in competency development even during cost-cutting periods',
    'Use core competencies as the basis for strategic decision-making'
  ],
  tags: ['capability-analysis', 'competitive-advantage', 'resource-development', 'strategic-focus']
}

// 20) Strategic Planning Process
const STRATEGIC_PLANNING_PROCESS: StrategyTemplate = {
  key: 'strategic_planning_process',
  title: 'Strategic Planning Process',
  description: 'Comprehensive framework for developing and executing strategic plans.',
  category: 'execution',
  complexity: 4,
  estimatedTime: 240,
  requiredMetaObjects: ['Lifecycle Phase', 'Decision', 'Artifact', 'Owner/Organization/Role'],
  doc: [
    H1('Strategic Planning Process'),
    ...EXECUTIVE_SUMMARY(),
    H2('Process Overview'),
    P('Define the phases, decisions, and artifacts for your strategic planning process.'),
    TIMELINE([
      { date: 'Phase 1', text: 'Analysis & Assessment' },
      { date: 'Phase 2', text: 'Strategy Development' },
      { date: 'Phase 3', text: 'Strategy Selection & Planning' },
      { date: 'Phase 4', text: 'Implementation Planning' },
      { date: 'Phase 5', text: 'Execution & Monitoring' },
      { date: 'Phase 6', text: 'Review & Adaptation' }
    ]),
    DIV(),
    H2('Phase 1: Analysis & Assessment'),
    TABLE(
      ['Activity', 'Purpose', 'Methods/Tools', 'Owner', 'Timeline', 'Deliverables'],
      [
        ['Environmental Scan', '', '', '', '', ''],
        ['Stakeholder Analysis', '', '', '', '', ''],
        ['SWOT Analysis', '', '', '', '', ''],
        ['Competitive Analysis', '', '', '', '', ''],
        ['Capability Assessment', '', '', '', '', '']
      ]
    ),
    H2('Phase 2: Strategy Development'),
    TABLE(
      ['Activity', 'Purpose', 'Methods/Tools', 'Owner', 'Timeline', 'Deliverables'],
      [
        ['Vision Development', '', '', '', '', ''],
        ['Mission Refinement', '', '', '', '', ''],
        ['Goal Setting', '', '', '', '', ''],
        ['Strategy Formulation', '', '', '', '', ''],
        ['Scenario Planning', '', '', '', '', '']
      ]
    ),
    H2('Phase 3: Strategy Selection & Planning'),
    TABLE(
      ['Activity', 'Purpose', 'Methods/Tools', 'Owner', 'Timeline', 'Deliverables'],
      [
        ['Strategy Evaluation', '', '', '', '', ''],
        ['Strategy Selection', '', '', '', '', ''],
        ['Resource Planning', '', '', '', '', ''],
        ['Risk Assessment', '', '', '', '', ''],
        ['Success Metrics', '', '', '', '', '']
      ]
    ),
    H2('Phase 4: Implementation Planning'),
    TABLE(
      ['Activity', 'Purpose', 'Methods/Tools', 'Owner', 'Timeline', 'Deliverables'],
      [
        ['Action Plan Development', '', '', '', '', ''],
        ['Initiative Definition', '', '', '', '', ''],
        ['Resource Allocation', '', '', '', '', ''],
        ['Communication Plan', '', '', '', '', ''],
        ['Change Management', '', '', '', '', '']
      ]
    ),
    H2('Phase 5: Execution & Monitoring'),
    TABLE(
      ['Activity', 'Purpose', 'Methods/Tools', 'Owner', 'Timeline', 'Deliverables'],
      [
        ['Implementation', '', '', '', '', ''],
        ['Progress Monitoring', '', '', '', '', ''],
        ['Performance Measurement', '', '', '', '', ''],
        ['Issue Resolution', '', '', '', '', ''],
        ['Stakeholder Communication', '', '', '', '', '']
      ]
    ),
    H2('Phase 6: Review & Adaptation'),
    TABLE(
      ['Activity', 'Purpose', 'Methods/Tools', 'Owner', 'Timeline', 'Deliverables'],
      [
        ['Performance Review', '', '', '', '', ''],
        ['Strategy Validation', '', '', '', '', ''],
        ['Learning Capture', '', '', '', '', ''],
        ['Strategy Adjustment', '', '', '', '', ''],
        ['Next Cycle Planning', '', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Process Governance'),
    TABLE(
      ['Governance Element', 'Purpose', 'Structure', 'Frequency', 'Owner'],
      [
        ['Strategy Committee', '', '', '', ''],
        ['Working Groups', '', '', '', ''],
        ['Executive Sponsorship', '', '', '', ''],
        ['Stakeholder Engagement', '', '', '', ''],
        ['Progress Reporting', '', '', '', '']
      ]
    ),
    H2('Success Factors'),
    UL([
      'Clear process ownership and accountability',
      'Adequate time and resources allocated',
      'Regular communication and stakeholder engagement',
      'Integration with operational planning cycles',
      'Continuous learning and adaptation mechanisms'
    ]),
    CALL('warning', 'Strategic planning is an iterative process. Success depends on execution discipline and adaptability.'),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Customize this process to fit your organizational culture and complexity',
    'Ensure adequate time for each phase - rushing leads to poor decisions',
    'Maintain flexibility to adapt to new information and changing conditions',
    'Regular check-ins and course corrections improve success rates',
    'Document lessons learned for continuous process improvement'
  ],
  tags: ['strategic-planning', 'process-management', 'organizational-development', 'strategy-execution']
}

// 21) Greiner Growth Model
const GREINER_MODEL: StrategyTemplate = {
  key: 'greiner_growth_model',
  title: "Greiner's Growth Model",
  description: 'Framework for understanding organizational growth phases and required transitions.',
  category: 'transformation',
  complexity: 3,
  estimatedTime: 100,
  requiredMetaObjects: ['Phase', 'Crisis', 'Response', 'Measure/KPI'],
  doc: [
    H1("Greiner's Growth Model Analysis"),
    ...EXECUTIVE_SUMMARY(),
    H2('Growth Phases & Crises'),
    P("Greiner identified five phases of growth, each followed by a predictable crisis requiring organizational change."),
    TABLE(
      ['Phase', 'Growth Driver', 'Age Range', 'Size Range', 'Dominant Crisis', 'Resolution Approach'],
      [
        ['1. Creativity', 'Entrepreneurial spirit', '0-2 years', '<20 employees', 'Leadership', 'Formalization'],
        ['2. Direction', 'Market expansion', '2-5 years', '20-50 employees', 'Autonomy', 'Delegation'],
        ['3. Delegation', 'Functional structure', '5-10 years', '50-200 employees', 'Control', 'Coordination'],
        ['4. Coordination', 'Decentralization', '10-20 years', '200-1000 employees', 'Red Tape', 'Collaboration'],
        ['5. Collaboration', 'Teamwork & culture', '20+ years', '1000+ employees', 'Internal Growth', 'New Values']
      ]
    ),
    DIV(),
    H2('Current Phase Assessment'),
    P('Determine which phase your organization is currently in.'),
    TABLE(
      ['Assessment Dimension', 'Current State', 'Phase Alignment', 'Evidence', 'Confidence Level'],
      [
        ['Organizational Structure', '', '', '', ''],
        ['Decision Making', '', '', '', ''],
        ['Growth Rate', '', '', '', ''],
        ['Size Metrics', '', '', '', ''],
        ['Dominant Problems', '', '', '', '']
      ]
    ),
    H2('Crisis Indicators'),
    P('Identify signs that your organization is approaching or experiencing a growth crisis.'),
    TABLE(
      ['Crisis Type', 'Indicators', 'Current Evidence', 'Severity', 'Timeline'],
      [
        ['Leadership Crisis', '', '', '', ''],
        ['Autonomy Crisis', '', '', '', ''],
        ['Control Crisis', '', '', '', ''],
        ['Red Tape Crisis', '', '', '', ''],
        ['Internal Growth Crisis', '', '', '', '']
      ]
    ),
    H2('Transition Strategy'),
    P('Develop strategy for navigating the current or upcoming crisis.'),
    TABLE(
      ['Transition Element', 'Current Approach', 'Required Changes', 'Implementation Plan', 'Success Metrics'],
      [
        ['Structure', '', '', '', ''],
        ['Systems', '', '', '', ''],
        ['Culture', '', '', '', ''],
        ['Leadership', '', '', '', ''],
        ['Processes', '', '', '', '']
      ]
    ),
    H2('Next Phase Preparation'),
    P('Prepare for the next growth phase to avoid future crises.'),
    TABLE(
      ['Preparation Area', 'Current Readiness', 'Required Actions', 'Timeline', 'Owner'],
      [
        ['Organizational Structure', '', '', '', ''],
        ['Management Systems', '', '', '', ''],
        ['Culture & Values', '', '', '', ''],
        ['Processes & Procedures', '', '', '', ''],
        ['Skills & Capabilities', '', '', '', '']
      ]
    ),
    CALL('info', 'Growth crises are inevitable and necessary for evolution. The key is recognizing them early and managing transitions effectively.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Each organization moves through phases at different rates',
    'Crises become more complex and expensive to resolve as organization grows',
    'Successful transitions require both structural and cultural changes',
    'Prevention is better than crisis - prepare for transitions in advance',
    'External consultants can be valuable during major transitions'
  ],
  tags: ['organizational-growth', 'change-management', 'organizational-development', 'crisis-management']
}

// 22) House of Purchasing & Supply
const HOUSE_OF_PURCHASING: StrategyTemplate = {
  key: 'house_of_purchasing_supply',
  title: 'House of Purchasing & Supply',
  description: 'Framework for developing world-class purchasing and supply chain capabilities.',
  category: 'analysis',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Policy/Principle', 'Supplier', 'Capability', 'Risk', 'Measure/KPI'],
  doc: [
    H1('House of Purchasing & Supply'),
    ...EXECUTIVE_SUMMARY(),
    H2('Purchasing Strategy Foundation'),
    P('Establish the foundational elements of your purchasing strategy.'),
    TABLE(
      ['Foundation Element', 'Current State', 'Target State', 'Action Plan', 'Timeline'],
      [
        ['Strategic Vision', '', '', '', ''],
        ['Organizational Structure', '', '', '', ''],
        ['Policies & Procedures', '', '', '', ''],
        ['Performance Metrics', '', '', '', ''],
        ['Technology Enablement', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Supplier Relationship Management'),
    P('Define your approach to supplier relationships and segmentation.'),
    TABLE(
      ['Supplier Segment', 'Relationship Type', 'Strategic Importance', 'Management Approach', 'KPIs'],
      [
        ['Strategic Suppliers', '', '', '', ''],
        ['Key Suppliers', '', '', '', ''],
        ['Preferred Suppliers', '', '', '', ''],
        ['Approved Suppliers', '', '', '', '']
      ]
    ),
    H2('Purchasing Capabilities'),
    P('Assess and develop core purchasing capabilities.'),
    TABLE(
      ['Capability', 'Current Level', 'Target Level', 'Development Plan', 'Priority'],
      [
        ['Strategic Sourcing', '', '', '', ''],
        ['Supplier Development', '', '', '', ''],
        ['Contract Management', '', '', '', ''],
        ['Cost Management', '', '', '', ''],
        ['Risk Management', '', '', '', ''],
        ['Innovation Management', '', '', '', '']
      ]
    ),
    H2('Performance Management'),
    P('Define KPIs and performance management systems for purchasing.'),
    TABLE(
      ['KPI Category', 'Specific Metric', 'Target', 'Current Value', 'Owner', 'Frequency'],
      [
        ['Cost Savings', '', '', '', '', ''],
        ['Supplier Performance', '', '', '', '', ''],
        ['Process Efficiency', '', '', '', '', ''],
        ['Quality', '', '', '', '', ''],
        ['Innovation', '', '', '', '', '']
      ]
    ),
    H2('Risk Management'),
    P('Identify and manage purchasing and supply chain risks.'),
    TABLE(
      ['Risk Category', 'Specific Risks', 'Likelihood', 'Impact', 'Mitigation Strategy', 'Owner'],
      [
        ['Supply Disruption', '', '', '', '', ''],
        ['Quality Issues', '', '', '', '', ''],
        ['Cost Volatility', '', '', '', '', ''],
        ['Regulatory Compliance', '', '', '', '', ''],
        ['Geopolitical Risks', '', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Technology & Digital Transformation'),
    TABLE(
      ['Technology Area', 'Current Usage', 'Target Usage', 'Benefits', 'Implementation Plan'],
      [
        ['E-Sourcing Platforms', '', '', '', ''],
        ['Supplier Portals', '', '', '', ''],
        ['Contract Management Systems', '', '', '', ''],
        ['Spend Analysis Tools', '', '', '', ''],
        ['Supplier Performance Systems', '', '', '', '']
      ]
    ),
    CALL('success', 'World-class purchasing organizations achieve 10-20% cost savings while improving quality and reducing risk.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Purchasing should be treated as a strategic function, not just a cost center',
    'Develop strategic relationships with key suppliers based on mutual value creation',
    'Invest in capabilities that provide sustainable competitive advantage',
    'Balance cost reduction with quality, innovation, and risk management',
    'Regular benchmarking against industry leaders is essential'
  ],
  tags: ['supply-chain', 'procurement', 'supplier-management', 'cost-management', 'risk-management']
}

// 23) EFQM Excellence Model
const EFQM: StrategyTemplate = {
  key: 'efqm',
  title: 'EFQM Excellence Model',
  description: 'Comprehensive framework for organizational excellence across leadership, strategy, people, partnerships, and processes.',
  category: 'evaluation',
  complexity: 4,
  estimatedTime: 200,
  requiredMetaObjects: ['Enabler', 'Result', 'Measure/KPI', 'Initiative/Program', 'Process', 'Capability'],
  doc: [
    H1('EFQM Excellence Model Assessment'),
    ...EXECUTIVE_SUMMARY(),
    H2('EFQM Framework Overview'),
    P('The EFQM model assesses organizational excellence across nine criteria: five Enablers and four Results.'),
    TABLE(
      ['Criterion', 'Type', 'Weight (%)', 'Current Assessment', 'Target Assessment', 'Action Priority'],
      [
        ['Leadership', 'Enabler', '10%', '', '', ''],
        ['Strategy', 'Enabler', '10%', '', '', ''],
        ['People', 'Enabler', '10%', '', '', ''],
        ['Partnerships & Resources', 'Enabler', '10%', '', '', ''],
        ['Processes, Products & Services', 'Enabler', '10%', '', '', ''],
        ['Customer Results', 'Result', '15%', '', '', ''],
        ['People Results', 'Result', '10%', '', '', ''],
        ['Society Results', 'Result', '5%', '', '', ''],
        ['Business Results', 'Result', '20%', '', '', '']
      ]
    ),
    DIV(),
    H2('Enablers Assessment'),
    H3('Leadership'),
    P('How leaders develop and facilitate the achievement of the mission and vision.'),
    TABLE(
      ['Leadership Element', 'Current State', 'Evidence', 'Strengths', 'Improvement Areas'],
      [
        ['Direction & Culture', '', '', '', ''],
        ['Stakeholder Engagement', '', '', '', ''],
        ['Change Management', '', '', '', ''],
        ['Sustainability', '', '', '', '']
      ]
    ),
    H3('Strategy'),
    P('How the organization implements its mission and vision through a stakeholder-focused strategy.'),
    TABLE(
      ['Strategy Element', 'Current State', 'Evidence', 'Strengths', 'Improvement Areas'],
      [
        ['Strategic Context', '', '', '', ''],
        ['Stakeholder Focus', '', '', '', ''],
        ['Strategic Objectives', '', '', '', ''],
        ['Implementation', '', '', '', '']
      ]
    ),
    H3('People'),
    P('How the organization manages, develops, and releases the knowledge and capabilities of its people.'),
    TABLE(
      ['People Element', 'Current State', 'Evidence', 'Strengths', 'Improvement Areas'],
      [
        ['Workforce Planning', '', '', '', ''],
        ['Workforce Development', '', '', '', ''],
        ['Workforce Engagement', '', '', '', ''],
        ['Workforce Wellbeing', '', '', '', '']
      ]
    ),
    H3('Partnerships & Resources'),
    P('How the organization plans and manages its external partnerships and internal resources.'),
    TABLE(
      ['Resource Element', 'Current State', 'Evidence', 'Strengths', 'Improvement Areas'],
      [
        ['Financial Resources', '', '', '', ''],
        ['Buildings & Equipment', '', '', '', ''],
        ['Technology & Information', '', '', '', ''],
        ['Intellectual Property', '', '', '', ''],
        ['External Partnerships', '', '', '', '']
      ]
    ),
    H3('Processes, Products & Services'),
    P('How the organization designs, manages, and improves its processes, products, and services.'),
    TABLE(
      ['Process Element', 'Current State', 'Evidence', 'Strengths', 'Improvement Areas'],
      [
        ['Process Design', '', '', '', ''],
        ['Process Management', '', '', '', ''],
        ['Process Improvement', '', '', '', ''],
        ['Product/Service Design', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Results Assessment'),
    H3('Customer Results'),
    P('What the organization is achieving in relation to its customers.'),
    TABLE(
      ['Customer Metric', 'Current Performance', 'Target', 'Trend', 'Evidence'],
      [
        ['Customer Satisfaction', '', '', '', ''],
        ['Customer Loyalty', '', '', '', ''],
        ['Customer Retention', '', '', '', ''],
        ['Net Promoter Score', '', '', '', '']
      ]
    ),
    H3('People Results'),
    P('What the organization is achieving in relation to its people.'),
    TABLE(
      ['People Metric', 'Current Performance', 'Target', 'Trend', 'Evidence'],
      [
        ['Employee Satisfaction', '', '', '', ''],
        ['Employee Engagement', '', '', '', ''],
        ['Employee Retention', '', '', '', ''],
        ['Training & Development', '', '', '', '']
      ]
    ),
    H3('Society Results'),
    P('What the organization is achieving in relation to society.'),
    TABLE(
      ['Society Metric', 'Current Performance', 'Target', 'Trend', 'Evidence'],
      [
        ['Environmental Impact', '', '', '', ''],
        ['Community Involvement', '', '', '', ''],
        ['Ethical Practices', '', '', '', ''],
        ['Regulatory Compliance', '', '', '', '']
      ]
    ),
    H3('Business Results'),
    P('What the organization is achieving in relation to its planned business objectives.'),
    TABLE(
      ['Business Metric', 'Current Performance', 'Target', 'Trend', 'Evidence'],
      [
        ['Financial Performance', '', '', '', ''],
        ['Market Share', '', '', '', ''],
        ['Productivity', '', '', '', ''],
        ['Innovation Output', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Improvement Roadmap'),
    TABLE(
      ['Criterion', 'Current Score', 'Target Score', 'Key Initiatives', 'Timeline', 'Owner'],
      [
        ['Leadership', '', '', '', '', ''],
        ['Strategy', '', '', '', '', ''],
        ['People', '', '', '', '', ''],
        ['Partnerships & Resources', '', '', '', '', ''],
        ['Processes', '', '', '', '', ''],
        ['Customer Results', '', '', '', '', ''],
        ['People Results', '', '', '', '', ''],
        ['Society Results', '', '', '', '', ''],
        ['Business Results', '', '', '', '', '']
      ]
    ),
    CALL('success', 'EFQM excellence is achieved when all enablers are effectively deployed to deliver outstanding results for all stakeholders.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'EFQM uses a scoring system from 0-100% for each criterion',
    'Self-assessment should be validated through external feedback',
    'Focus on identifying strengths to leverage and gaps to close',
    'Excellence is a journey - regular assessments drive continuous improvement',
    'Use RADAR logic (Results, Approach, Deployment, Assessment, Review) for detailed analysis'
  ],
  tags: ['organizational-excellence', 'quality-management', 'performance-assessment', 'continuous-improvement']
}

// 24) Offshoring/Outsourcing Strategy
const OUTSOURCING: StrategyTemplate = {
  key: 'outsourcing',
  title: 'Offshoring/Outsourcing Strategy',
  description: 'Strategic framework for evaluating and managing offshoring and outsourcing decisions.',
  category: 'execution',
  complexity: 3,
  estimatedTime: 150,
  requiredMetaObjects: ['Process', 'Capability', 'Vendor', 'Risk', 'Cost Structure', 'Control/Level of Control'],
  doc: [
    H1('Offshoring/Outsourcing Strategy'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Strategic Rationale'),
    P('Define the business case and strategic objectives for offshoring/outsourcing.'),
    TABLE(
      ['Strategic Objective', 'Business Case', 'Expected Benefits', 'Risk Assessment', 'Timeline'],
      [
        ['Cost Reduction', '', '', '', ''],
        ['Access to Skills', '', '', '', ''],
        ['Capacity Management', '', '', '', ''],
        ['Focus on Core', '', '', '', ''],
        ['Innovation Access', '', '', '', '']
      ]
    ),
    H2('Process Assessment'),
    P('Evaluate processes for offshoring/outsourcing potential.'),
    TABLE(
      ['Process', 'Complexity', 'Strategic Importance', 'Offshoring Potential', 'Recommended Action'],
      [
        ['IT Support', '', '', '', ''],
        ['HR Administration', '', '', '', ''],
        ['Finance & Accounting', '', '', '', ''],
        ['Customer Service', '', '', '', ''],
        ['Manufacturing', '', '', '', ''],
        ['R&D', '', '', '', '']
      ]
    ),
    H2('Vendor Selection Framework'),
    TABLE(
      ['Evaluation Criterion', 'Weight', 'Assessment Method', 'Must-Have', 'Nice-to-Have'],
      [
        ['Cost Competitiveness', '', '', '', ''],
        ['Quality Capability', '', '', '', ''],
        ['Technical Expertise', '', '', '', ''],
        ['Cultural Compatibility', '', '', '', ''],
        ['Financial Stability', '', '', '', ''],
        ['References & Track Record', '', '', '', '']
      ]
    ),
    H2('Governance & Control'),
    P('Define governance structure and control mechanisms.'),
    TABLE(
      ['Control Area', 'Current Level', 'Target Level', 'Implementation Plan', 'Owner'],
      [
        ['Performance Monitoring', '', '', '', ''],
        ['Quality Assurance', '', '', '', ''],
        ['Compliance Oversight', '', '', '', ''],
        ['Relationship Management', '', '', '', ''],
        ['Knowledge Transfer', '', '', '', '']
      ]
    ),
    H2('Transition Planning'),
    TABLE(
      ['Phase', 'Activities', 'Timeline', 'Resources Needed', 'Risk Mitigation'],
      [
        ['Planning & Analysis', '', '', '', ''],
        ['Vendor Selection', '', '', '', ''],
        ['Contract Negotiation', '', '', '', ''],
        ['Transition Execution', '', '', '', ''],
        ['Post-Transition Optimization', '', '', '', '']
      ]
    ),
    H2('Financial Analysis'),
    TABLE(
      ['Cost Category', 'Current Cost', 'Target Cost', 'Savings Potential', 'Payback Period'],
      [
        ['Labor Costs', '', '', '', ''],
        ['Overhead Allocation', '', '', '', ''],
        ['Transition Costs', '', '', '', ''],
        ['Ongoing Management', '', '', '', ''],
        ['Quality Assurance', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Risk Management'),
    TABLE(
      ['Risk Category', 'Probability', 'Impact', 'Mitigation Strategy', 'Contingency Plan'],
      [
        ['Service Quality Degradation', '', '', '', ''],
        ['Knowledge Loss', '', '', '', ''],
        ['Vendor Dependency', '', '', '', ''],
        ['Cultural/Communication Issues', '', '', '', ''],
        ['Regulatory Compliance', '', '', '', ''],
        ['Geopolitical Risks', '', '', '', '']
      ]
    ),
    CALL('warning', 'Offshoring/outsourcing decisions should balance cost savings with quality, control, and strategic flexibility.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start with pilot programs to test offshoring/outsourcing approaches',
    'Maintain core competencies in-house while outsourcing commodity processes',
    'Invest in strong governance and relationship management',
    'Plan for knowledge transfer and capability building',
    'Regular vendor performance reviews and relationship management are critical'
  ],
  tags: ['outsourcing', 'offshoring', 'vendor-management', 'cost-optimization', 'process-management']
}

// 25) Organizational Configurations (Mintzberg)
const ORG_CONFIGURATIONS: StrategyTemplate = {
  key: 'organizational_configurations',
  title: 'Organizational Configurations (Mintzberg)',
  description: 'Framework for understanding and designing organizational structures based on coordination mechanisms.',
  category: 'transformation',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Structure', 'Roles', 'Coordination Mechanism', 'Process', 'Capability'],
  doc: [
    H1('Organizational Configurations Analysis'),
    ...EXECUTIVE_SUMMARY(),
    H2('Mintzberg Configurations Framework'),
    P('Mintzberg identified five basic organizational configurations, each with distinct coordination mechanisms.'),
    TABLE(
      ['Configuration', 'Key Part', 'Coordination Mechanism', 'Typical Size', 'Environment'],
      [
        ['Simple Structure', 'Strategic Apex', 'Direct Supervision', 'Small', 'Simple/Dynamic'],
        ['Machine Bureaucracy', 'Techno-Structure', 'Standardization of Work', 'Large', 'Simple/Stable'],
        ['Professional Bureaucracy', 'Operating Core', 'Standardization of Skills', 'Medium-Large', 'Complex/Stable'],
        ['Divisionalized Form', 'Middle Line', 'Standardization of Outputs', 'Large', 'Complex/Dynamic'],
        ['Adhocracy', 'Support Staff', 'Mutual Adjustment', 'Medium', 'Complex/Dynamic']
      ]
    ),
    DIV(),
    H2('Current Configuration Assessment'),
    TABLE(
      ['Configuration Element', 'Current State', 'Assessment', 'Strengths', 'Weaknesses'],
      [
        ['Dominant Coordination Mechanism', '', '', '', ''],
        ['Key Organizational Part', '', '', '', ''],
        ['Design Parameters', '', '', '', ''],
        ['Situational Factors', '', '', '', '']
      ]
    ),
    H2('Configuration Analysis'),
    H3('Simple Structure'),
    P('Entrepreneurial organization with direct supervision and flexibility.'),
    TABLE(
      ['Characteristic', 'Current Fit', 'Advantages', 'Disadvantages', 'Recommendation'],
      [
        ['Centralized Decision Making', '', '', '', ''],
        ['Organic Structure', '', '', '', ''],
        ['Direct Supervision', '', '', '', ''],
        ['Adaptability', '', '', '', '']
      ]
    ),
    H3('Machine Bureaucracy'),
    P('Highly formalized organization with standardized processes.'),
    TABLE(
      ['Characteristic', 'Current Fit', 'Advantages', 'Disadvantages', 'Recommendation'],
      [
        ['Standardized Procedures', '', '', '', ''],
        ['Functional Departments', '', '', '', ''],
        ['Technical Expertise', '', '', '', ''],
        ['Efficiency Focus', '', '', '', '']
      ]
    ),
    H3('Professional Bureaucracy'),
    P('Organization of trained professionals with standardized skills.'),
    TABLE(
      ['Characteristic', 'Current Fit', 'Advantages', 'Disadvantages', 'Recommendation'],
      [
        ['Professional Training', '', '', '', ''],
        ['Autonomous Professionals', '', '', '', ''],
        ['Standardized Skills', '', '', '', ''],
        ['Quality Focus', '', '', '', '']
      ]
    ),
    H3('Divisionalized Form'),
    P('Decentralized organization with self-contained divisions.'),
    TABLE(
      ['Characteristic', 'Current Fit', 'Advantages', 'Disadvantages', 'Recommendation'],
      [
        ['Product/Service Focus', '', '', '', ''],
        ['Decentralized Autonomy', '', '', '', ''],
        ['Market Responsiveness', '', '', '', ''],
        ['Resource Duplication', '', '', '', '']
      ]
    ),
    H3('Adhocracy'),
    P('Innovative organization with mutual adjustment and flexibility.'),
    TABLE(
      ['Characteristic', 'Current Fit', 'Advantages', 'Disadvantages', 'Recommendation'],
      [
        ['Innovation Focus', '', '', '', ''],
        ['Mutual Adjustment', '', '', '', ''],
        ['Organic Structure', '', '', '', ''],
        ['Adaptability', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Target Configuration'),
    TABLE(
      ['Design Choice', 'Current Configuration', 'Target Configuration', 'Transition Strategy', 'Timeline'],
      [
        ['Dominant Coordination', '', '', '', ''],
        ['Key Organizational Part', '', '', '', ''],
        ['Structural Parameters', '', '', '', ''],
        ['Design Archetype', '', '', '', '']
      ]
    ),
    H2('Implementation Roadmap'),
    TABLE(
      ['Implementation Area', 'Current State', 'Target State', 'Key Changes', 'Priority'],
      [
        ['Organizational Structure', '', '', '', ''],
        ['Decision Rights', '', '', '', ''],
        ['Coordination Mechanisms', '', '', '', ''],
        ['Performance Management', '', '', '', ''],
        ['Culture & Values', '', '', '', '']
      ]
    ),
    CALL('info', 'The best organizational configuration aligns with your environment, size, and strategic priorities.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'No single configuration is inherently better - fit with context is key',
    'Organizations often combine elements from multiple configurations',
    'Configuration choice affects power distribution and coordination mechanisms',
    'Changes to organizational configuration require significant leadership and culture work',
    'Regular assessment ensures continued alignment with business needs'
  ],
  tags: ['organizational-design', 'structure', 'coordination', 'configuration', 'organizational-theory']
}

// 26) Overhead Value Analysis
const OVERHEAD_VALUE_ANALYSIS: StrategyTemplate = {
  key: 'overhead_value_analysis',
  title: 'Overhead Value Analysis',
  description: 'Systematic evaluation of overhead functions to assess their contribution to organizational value.',
  category: 'analysis',
  complexity: 2,
  estimatedTime: 90,
  requiredMetaObjects: ['Activity', 'Cost Structure', 'Value Contribution', 'Decision'],
  doc: [
    H1('Overhead Value Analysis'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Overhead Functions Inventory'),
    P('Identify all overhead functions and their primary activities.'),
    TABLE(
      ['Function', 'Department', 'Primary Activities', 'Headcount', 'Annual Budget'],
      [
        ['Executive Management', '', '', '', ''],
        ['Finance & Accounting', '', '', '', ''],
        ['Human Resources', '', '', '', ''],
        ['IT & Systems', '', '', '', ''],
        ['Legal & Compliance', '', '', '', ''],
        ['Facilities & Administration', '', '', '', ''],
        ['Marketing & Communications', '', '', '', ''],
        ['Procurement', '', '', '', '']
      ]
    ),
    H2('Value Contribution Assessment'),
    P('Evaluate each overhead function\'s contribution to organizational objectives.'),
    TABLE(
      ['Function', 'Strategic Importance', 'Operational Value', 'Cost Efficiency', 'Overall Contribution'],
      [
        ['Executive Management', '', '', '', ''],
        ['Finance & Accounting', '', '', '', ''],
        ['Human Resources', '', '', '', ''],
        ['IT & Systems', '', '', '', ''],
        ['Legal & Compliance', '', '', '', ''],
        ['Facilities & Administration', '', '', '', ''],
        ['Marketing & Communications', '', '', '', ''],
        ['Procurement', '', '', '', '']
      ]
    ),
    H2('Cost-Benefit Analysis'),
    TABLE(
      ['Function', 'Total Cost', 'Quantifiable Benefits', 'Qualitative Benefits', 'Cost-Benefit Ratio'],
      [
        ['Executive Management', '', '', '', ''],
        ['Finance & Accounting', '', '', '', ''],
        ['Human Resources', '', '', '', ''],
        ['IT & Systems', '', '', '', ''],
        ['Legal & Compliance', '', '', '', ''],
        ['Facilities & Administration', '', '', '', ''],
        ['Marketing & Communications', '', '', '', ''],
        ['Procurement', '', '', '', '']
      ]
    ),
    H2('Process Efficiency Analysis'),
    TABLE(
      ['Function', 'Process Maturity', 'Automation Level', 'Cycle Time', 'Quality Metrics', 'Improvement Potential'],
      [
        ['Executive Management', '', '', '', '', ''],
        ['Finance & Accounting', '', '', '', '', ''],
        ['Human Resources', '', '', '', '', ''],
        ['IT & Systems', '', '', '', '', ''],
        ['Legal & Compliance', '', '', '', '', ''],
        ['Facilities & Administration', '', '', '', '', ''],
        ['Marketing & Communications', '', '', '', '', ''],
        ['Procurement', '', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Strategic Recommendations'),
    H3('High-Value Functions'),
    P('Functions that deliver significant value and should be maintained or enhanced.'),
    TABLE(
      ['Function', 'Value Justification', 'Investment Recommendation', 'Priority Actions'],
      [['', '', '', ''], ['', '', '', '']]
    ),
    H3('Optimization Candidates'),
    P('Functions that could benefit from efficiency improvements or restructuring.'),
    TABLE(
      ['Function', 'Current Issues', 'Optimization Options', 'Expected Savings', 'Implementation Effort'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Redundancy Candidates'),
    P('Functions that may have limited value and could be reduced or eliminated.'),
    TABLE(
      ['Function', 'Redundancy Assessment', 'Elimination Options', 'Risk Assessment', 'Transition Plan'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    CALL('success', 'Overhead value analysis helps optimize organizational efficiency while maintaining strategic capabilities.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Focus on strategic contribution rather than just cost reduction',
    'Consider both quantitative and qualitative value contributions',
    'Involve function leaders in the assessment process',
    'Balance efficiency improvements with service quality',
    'Monitor impact of changes on organizational performance'
  ],
  tags: ['overhead-analysis', 'cost-optimization', 'organizational-efficiency', 'value-analysis']
}

// 27) Generic Strategies (Porter)
const GENERIC_STRATEGIES: StrategyTemplate = {
  key: 'generic_strategies',
  title: "Porter's Generic Strategies",
  description: 'Framework for choosing between Cost Leadership, Differentiation, and Focus strategies.',
  category: 'planning',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Strategy', 'Target Segment', 'Capability', 'Risk', 'Competitor'],
  doc: [
    H1("Porter's Generic Strategies Analysis"),
    ...EXECUTIVE_SUMMARY(),
    H2('Strategy Overview'),
    P('Porter identified three generic strategies that organizations can pursue to achieve competitive advantage.'),
    TABLE(
      ['Strategy', 'Description', 'Competitive Advantage', 'Target Scope', 'Requirements'],
      [
        ['Cost Leadership', 'Lowest cost producer in industry', 'Cost advantage over competitors', 'Broad market', 'High efficiency focus'],
        ['Differentiation', 'Unique products/services valued by customers', 'Uniqueness perceived by customers', 'Broad market', 'Strong marketing & innovation'],
        ['Focus', 'Target specific market segment', 'Better serving niche than competitors', 'Narrow segment', 'Deep segment understanding']
      ]
    ),
    DIV(),
    H2('Current Strategy Assessment'),
    TABLE(
      ['Strategy Dimension', 'Current Approach', 'Effectiveness', 'Competitive Position', 'Sustainability'],
      [
        ['Cost Position', '', '', '', ''],
        ['Differentiation Factors', '', '', '', ''],
        ['Target Market Focus', '', '', '', ''],
        ['Resource Allocation', '', '', '', '']
      ]
    ),
    H2('Cost Leadership Analysis'),
    P('Assessment of ability to achieve and sustain cost leadership.'),
    TABLE(
      ['Cost Factor', 'Current Position', 'Industry Average', 'Improvement Potential', 'Feasibility'],
      [
        ['Economies of Scale', '', '', '', ''],
        ['Cost Control Systems', '', '', '', ''],
        ['Supply Chain Efficiency', '', '', '', ''],
        ['Production Technology', '', '', '', ''],
        ['Labor Productivity', '', '', '', '']
      ]
    ),
    H2('Differentiation Analysis'),
    P('Assessment of ability to create and sustain product/service differentiation.'),
    TABLE(
      ['Differentiation Factor', 'Current Strength', 'Customer Value', 'Competitor Response', 'Sustainability'],
      [
        ['Product Quality', '', '', '', ''],
        ['Brand Reputation', '', '', '', ''],
        ['Innovation Capability', '', '', '', ''],
        ['Customer Service', '', '', '', ''],
        ['Technology Leadership', '', '', '', '']
      ]
    ),
    H2('Focus Strategy Analysis'),
    P('Assessment of ability to serve a specific market segment better than competitors.'),
    TABLE(
      ['Focus Factor', 'Target Segment', 'Competitive Advantage', 'Entry Barriers', 'Sustainability'],
      [
        ['Segment Definition', '', '', '', ''],
        ['Customer Needs', '', '', '', ''],
        ['Specialized Capabilities', '', '', '', ''],
        ['Resource Concentration', '', '', '', ''],
        ['Competitor Deterrence', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Strategy Selection Framework'),
    TABLE(
      ['Strategy Option', 'Strategic Fit', 'Resource Requirements', 'Risk Level', 'Competitive Advantage', 'Recommendation'],
      [
        ['Cost Leadership', '', '', '', '', ''],
        ['Differentiation', '', '', '', '', ''],
        ['Cost Focus', '', '', '', '', ''],
        ['Differentiation Focus', '', '', '', '', '']
      ]
    ),
    H2('Implementation Roadmap'),
    TABLE(
      ['Strategic Initiative', 'Strategy Alignment', 'Timeline', 'Resource Requirements', 'Success Metrics'],
      [
        ['Capability Development', '', '', '', ''],
        ['Market Positioning', '', '', '', ''],
        ['Operational Changes', '', '', '', ''],
        ['Organizational Alignment', '', '', '', '']
      ]
    ),
    CALL('warning', 'Attempting to pursue multiple generic strategies simultaneously leads to "stuck in the middle" positioning.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Choose ONE primary generic strategy to avoid diluting competitive advantage',
    'Success requires consistent alignment across all organizational activities',
    'Regular assessment of competitive position and strategy effectiveness',
    'Consider hybrid approaches only when they create unique competitive advantages',
    'Strategy choice should align with organizational capabilities and market opportunities'
  ],
  tags: ['competitive-strategy', 'strategic-positioning', 'cost-leadership', 'differentiation', 'market-focus']
}

// 28) Internationalisation Strategy
const INTERNATIONALISATION: StrategyTemplate = {
  key: 'internationalisation',
  title: 'Internationalisation Strategy',
  description: 'Framework for developing and managing international expansion strategies.',
  category: 'planning',
  complexity: 4,
  estimatedTime: 180,
  requiredMetaObjects: ['Market/Segment', 'Capability', 'Risk', 'Policy/Principle', 'Process'],
  doc: [
    H1('Internationalisation Strategy'),
    ...EXECUTIVE_SUMMARY(),
    H2('Strategic Rationale'),
    P('Define the business case and strategic objectives for international expansion.'),
    TABLE(
      ['Strategic Objective', 'Business Rationale', 'Expected Benefits', 'Risk Assessment', 'Success Factors'],
      [
        ['Market Growth', '', '', '', ''],
        ['Risk Diversification', '', '', '', ''],
        ['Resource Optimization', '', '', '', ''],
        ['Knowledge Transfer', '', '', '', ''],
        ['Competitive Positioning', '', '', '', '']
      ]
    ),
    H2('Market Selection Framework'),
    TABLE(
      ['Evaluation Criterion', 'Weight', 'Assessment Method', 'Target Markets', 'Priority Ranking'],
      [
        ['Market Attractiveness', '', '', '', ''],
        ['Competitive Position', '', '', '', ''],
        ['Entry Barriers', '', '', '', ''],
        ['Cultural Distance', '', '', '', ''],
        ['Regulatory Environment', '', '', '', ''],
        ['Resource Requirements', '', '', '', ''],
        ['Strategic Alignment', '', '', '', '']
      ]
    ),
    H2('Entry Mode Strategy'),
    P('Select appropriate market entry modes for each target market.'),
    TABLE(
      ['Entry Mode', 'Description', 'Advantages', 'Disadvantages', 'Suitability', 'Selected Markets'],
      [
        ['Exporting', 'Direct/indirect export of products', '', '', '', ''],
        ['Licensing', 'Granting rights to use IP/assets', '', '', '', ''],
        ['Franchising', 'Granting rights to use business model', '', '', '', ''],
        ['Joint Venture', 'Shared ownership with local partner', '', '', '', ''],
        ['Wholly Owned Subsidiary', 'Full ownership of foreign operation', '', '', '', ''],
        ['Strategic Alliance', 'Non-equity cooperation agreement', '', '', '', '']
      ]
    ),
    H2('Organizational Structure'),
    P('Design organizational structure to support international operations.'),
    TABLE(
      ['Structural Option', 'Description', 'Advantages', 'Disadvantages', 'Recommended Use'],
      [
        ['International Division', '', '', '', ''],
        ['Geographic Divisions', '', '', '', ''],
        ['Global Product Divisions', '', '', '', ''],
        ['Matrix Structure', '', '', '', ''],
        ['Network Structure', '', '', '', '']
      ]
    ),
    H2('Integration vs. Responsiveness'),
    P('Determine the balance between global integration and local responsiveness.'),
    TABLE(
      ['Strategic Dimension', 'Integration Level', 'Responsiveness Level', 'Implementation Approach', 'Trade-offs'],
      [
        ['Product Strategy', '', '', '', ''],
        ['Marketing Strategy', '', '', '', ''],
        ['HR Strategy', '', '', '', ''],
        ['Operations Strategy', '', '', '', ''],
        ['Financial Strategy', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Implementation Roadmap'),
    TABLE(
      ['Phase', 'Key Activities', 'Timeline', 'Resource Requirements', 'Success Metrics'],
      [
        ['Market Analysis & Selection', '', '', '', ''],
        ['Entry Strategy Development', '', '', '', ''],
        ['Organizational Design', '', '', '', ''],
        ['Capability Building', '', '', '', ''],
        ['Pilot Implementation', '', '', '', ''],
        ['Full Rollout & Optimization', '', '', '', '']
      ]
    ),
    H2('Risk Management'),
    TABLE(
      ['Risk Category', 'Specific Risks', 'Probability', 'Impact', 'Mitigation Strategy', 'Owner'],
      [
        ['Political Risk', '', '', '', '', ''],
        ['Economic Risk', '', '', '', '', ''],
        ['Cultural Risk', '', '', '', '', ''],
        ['Operational Risk', '', '', '', '', ''],
        ['Financial Risk', '', '', '', '', ''],
        ['Reputational Risk', '', '', '', '', '']
      ]
    ),
    CALL('info', 'Successful internationalisation requires balancing global efficiency with local market adaptation.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start with markets that are culturally and geographically close',
    'Build local capabilities and relationships before expanding',
    'Consider psychic distance and cultural compatibility',
    'Develop global processes while allowing local adaptation',
    'Regular assessment of market performance and strategy adjustment'
  ],
  tags: ['international-expansion', 'market-entry', 'global-strategy', 'cross-cultural-management']
}

// 29) Competing Values Framework
const COMPETING_VALUES: StrategyTemplate = {
  key: 'competing_values',
  title: 'Competing Values Framework',
  description: 'Organizational culture assessment using the Competing Values Framework (CVF).',
  category: 'evaluation',
  complexity: 3,
  estimatedTime: 120,
  requiredMetaObjects: ['Values/Culture', 'Objective/Goal', 'Initiative/Program', 'Measure/KPI', 'Process'],
  doc: [
    H1('Competing Values Framework Assessment'),
    ...EXECUTIVE_SUMMARY(),
    H2('CVF Overview'),
    P('The Competing Values Framework identifies four cultural orientations that shape organizational behavior.'),
    TABLE(
      ['Quadrant', 'Characteristics', 'Leadership Style', 'Organizational Glue', 'Emphasis'],
      [
        ['Clan (Collaborate)', 'Loyalty, tradition, cohesion', 'Facilitative', 'Loyalty, commitment', 'Human development, participation'],
        ['Adhocracy (Create)', 'Innovation, creativity, risk-taking', 'Visionary', 'Innovation, development', 'Growth, new resources'],
        ['Market (Compete)', 'Results, achievement, competition', 'Directive', 'Goal achievement', 'Productivity, goal achievement'],
        ['Hierarchy (Control)', 'Order, rules, procedures', 'Coordinator', 'Rules, policies', 'Efficiency, procedures']
      ]
    ),
    DIV(),
    H2('Current Culture Assessment'),
    P('Evaluate your organization\'s current cultural orientation using the OCAI instrument.'),
    TABLE(
      ['Cultural Dimension', 'Clan', 'Adhocracy', 'Market', 'Hierarchy', 'Dominant Orientation'],
      [
        ['Characteristics of Organization', '', '', '', '', ''],
        ['Organizational Leadership', '', '', '', '', ''],
        ['Employee Management', '', '', '', '', ''],
        ['Organization Glue', '', '', '', '', ''],
        ['Emphasized Organizational Outcomes', '', '', '', '', '']
      ]
    ),
    H2('Culture Profile Analysis'),
    FIG('CVF Culture Profile: Visual representation of current culture positioning.'),
    TABLE(
      ['Culture Type', 'Score', 'Strengths', 'Weaknesses', 'Current Effectiveness'],
      [
        ['Clan', '', '', '', ''],
        ['Adhocracy', '', '', '', ''],
        ['Market', '', '', '', ''],
        ['Hierarchy', '', '', '', '']
      ]
    ),
    H2('Preferred Culture Assessment'),
    P('Define the culture that would best support your strategic objectives.'),
    TABLE(
      ['Strategic Factor', 'Preferred Culture', 'Rationale', 'Current Gap', 'Transition Priority'],
      [
        ['Innovation Requirements', '', '', '', ''],
        ['Change Management Needs', '', '', '', ''],
        ['Customer Focus', '', '', '', ''],
        ['Operational Excellence', '', '', '', ''],
        ['Employee Engagement', '', '', '', '']
      ]
    ),
    H2('Culture-Strategy Alignment'),
    TABLE(
      ['Strategic Objective', 'Required Culture', 'Current Culture', 'Alignment Level', 'Improvement Actions'],
      [
        ['Growth Objectives', '', '', '', ''],
        ['Efficiency Objectives', '', '', '', ''],
        ['Innovation Objectives', '', '', '', ''],
        ['Customer Objectives', '', '', '', ''],
        ['Employee Objectives', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Culture Change Roadmap'),
    TABLE(
      ['Change Initiative', 'Culture Target', 'Implementation Approach', 'Timeline', 'Success Metrics'],
      [
        ['Leadership Development', '', '', '', ''],
        ['Communication Enhancement', '', '', '', ''],
        ['Process Alignment', '', '', '', ''],
        ['Reward System Adjustment', '', '', '', ''],
        ['Training & Development', '', '', '', '']
      ]
    ),
    H2('Change Resistance Management'),
    TABLE(
      ['Stakeholder Group', 'Potential Resistance', 'Communication Strategy', 'Engagement Approach', 'Support Needs'],
      [
        ['Executive Team', '', '', '', ''],
        ['Middle Management', '', '', '', ''],
        ['Frontline Employees', '', '', '', ''],
        ['Board Members', '', '', '', ''],
        ['External Stakeholders', '', '', '', '']
      ]
    ),
    CALL('info', 'Organizational culture is a critical factor in strategy execution - alignment is essential for success.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Culture assessment should involve employees at all levels',
    'Use multiple assessment methods (surveys, interviews, observations)',
    'Culture change takes time - expect 2-3 years for significant shifts',
    'Start with quick wins that demonstrate the value of cultural change',
    'Regular culture assessments help track progress and identify new priorities'
  ],
  tags: ['organizational-culture', 'culture-assessment', 'change-management', 'cultural-alignment']
}

// 30) Levels of Control (Simons)
const LEVELS_OF_CONTROL: StrategyTemplate = {
  key: 'levels_of_control',
  title: 'Levels of Control (Simons)',
  description: 'Framework for designing and managing organizational control systems.',
  category: 'execution',
  complexity: 4,
  estimatedTime: 160,
  requiredMetaObjects: ['Policy/Principle', 'Measure/KPI', 'Risk', 'Initiative/Program', 'Process'],
  doc: [
    H1('Levels of Control Framework'),
    ...EXECUTIVE_SUMMARY(),
    H2('Control Systems Overview'),
    P('Simons identified four levels of control that organizations use to manage performance and risk.'),
    TABLE(
      ['Control Level', 'Purpose', 'Type', 'Focus', 'Example Mechanisms'],
      [
        ['Beliefs Systems', 'Inspire and guide organizational search', 'Interactive', 'Values and mission', 'Mission statements, credos'],
        ['Boundary Systems', 'Define acceptable risk domains', 'Interactive', 'Limits and constraints', 'Risk limits, ethical guidelines'],
        ['Diagnostic Control Systems', 'Monitor and reward achievement', 'Cybernetic', 'Critical performance variables', 'Budgets, KPIs, variance analysis'],
        ['Interactive Control Systems', 'Facilitate search and learning', 'Interactive', 'Strategic uncertainties', 'Strategic assumptions, competitor analysis']
      ]
    ),
    DIV(),
    H2('Current Control Systems Assessment'),
    H3('Beliefs Systems'),
    TABLE(
      ['Beliefs Element', 'Current State', 'Effectiveness', 'Alignment with Strategy', 'Enhancement Opportunities'],
      [
        ['Core Values', '', '', '', ''],
        ['Mission Statement', '', '', '', ''],
        ['Vision Statement', '', '', '', ''],
        ['Leadership Communication', '', '', '', '']
      ]
    ),
    H3('Boundary Systems'),
    TABLE(
      ['Boundary Element', 'Current State', 'Effectiveness', 'Risk Coverage', 'Enhancement Opportunities'],
      [
        ['Ethical Standards', '', '', '', ''],
        ['Risk Limits', '', '', '', ''],
        ['Compliance Requirements', '', '', '', ''],
        ['Strategic Boundaries', '', '', '', '']
      ]
    ),
    H3('Diagnostic Control Systems'),
    TABLE(
      ['Diagnostic Element', 'Current State', 'Effectiveness', 'Performance Focus', 'Enhancement Opportunities'],
      [
        ['Financial Controls', '', '', '', ''],
        ['Operational Controls', '', '', '', ''],
        ['Quality Controls', '', '', '', ''],
        ['Performance Measurement', '', '', '', '']
      ]
    ),
    H3('Interactive Control Systems'),
    TABLE(
      ['Interactive Element', 'Current State', 'Effectiveness', 'Learning Focus', 'Enhancement Opportunities'],
      [
        ['Strategic Planning', '', '', '', ''],
        ['Competitor Analysis', '', '', '', ''],
        ['Market Intelligence', '', '', '', ''],
        ['Innovation Processes', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Control Systems Integration'),
    P('Assess how well the four control systems work together and support strategic objectives.'),
    TABLE(
      ['Integration Area', 'Current Integration', 'Effectiveness', 'Gaps', 'Improvement Actions'],
      [
        ['Strategy Alignment', '', '', '', ''],
        ['Risk Management', '', '', '', ''],
        ['Performance Management', '', '', '', ''],
        ['Learning & Adaptation', '', '', '', '']
      ]
    ),
    H2('Control Systems Design'),
    TABLE(
      ['Control System', 'Strategic Role', 'Design Principles', 'Implementation Status', 'Enhancement Plan'],
      [
        ['Beliefs Systems', '', '', '', ''],
        ['Boundary Systems', '', '', '', ''],
        ['Diagnostic Systems', '', '', '', ''],
        ['Interactive Systems', '', '', '', '']
      ]
    ),
    H2('Levers of Control Implementation'),
    TABLE(
      ['Implementation Area', 'Key Actions', 'Timeline', 'Resource Requirements', 'Success Metrics'],
      [
        ['System Design', '', '', '', ''],
        ['Process Integration', '', '', '', ''],
        ['Technology Enablement', '', '', '', ''],
        ['Training & Development', '', '', '', ''],
        ['Monitoring & Adjustment', '', '', '', '']
      ]
    ),
    CALL('success', 'Effective control systems balance freedom and constraint, enabling innovation while managing risk.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Different control systems serve different purposes - all four are needed for comprehensive control',
    'Interactive controls drive innovation and learning, while diagnostic controls ensure efficiency',
    'Boundary systems define acceptable risk domains without stifling initiative',
    'Beliefs systems provide inspiration and direction for organizational search',
    'Regular review ensures control systems remain aligned with strategic objectives'
  ],
  tags: ['organizational-control', 'risk-management', 'performance-management', 'control-systems']
}

// 31) MABA (Market Attractiveness Business Assessment)
const MABA: StrategyTemplate = {
  key: 'maba',
  title: 'MABA Screening',
  description: 'Portfolio analysis framework combining market attractiveness and business assessment.',
  category: 'analysis',
  complexity: 3,
  estimatedTime: 110,
  requiredMetaObjects: ['Market/Segment', 'Measure/KPI', 'Business Unit/Product', 'Decision'],
  doc: [
    H1('MABA Portfolio Analysis'),
    ...EXECUTIVE_SUMMARY(),
    ...SCOPE_DEFINITION(),
    DIV(),
    H2('Market Attractiveness Assessment'),
    P('Evaluate market attractiveness using key dimensions and weighted scoring.'),
    TABLE(
      ['Attractiveness Factor', 'Weight', 'Scoring Criteria', 'Market Score', 'Weighted Score'],
      [
        ['Market Size', '', '', '', ''],
        ['Market Growth Rate', '', '', '', ''],
        ['Profitability', '', '', '', ''],
        ['Competitive Intensity', '', '', '', ''],
        ['Entry Barriers', '', '', '', ''],
        ['Regulatory Environment', '', '', '', ''],
        ['Technology Requirements', '', '', '', '']
      ]
    ),
    H2('Business Assessment'),
    P('Evaluate business unit strengths and competitive position.'),
    TABLE(
      ['Assessment Factor', 'Weight', 'Scoring Criteria', 'Business Score', 'Weighted Score'],
      [
        ['Market Share', '', '', '', ''],
        ['Relative Cost Position', '', '', '', ''],
        ['Product Quality', '', '', '', ''],
        ['Brand Strength', '', '', '', ''],
        ['Distribution Strength', '', '', '', ''],
        ['Management Quality', '', '', '', ''],
        ['Financial Strength', '', '', '', '']
      ]
    ),
    H2('MABA Matrix Construction'),
    P('Plot business units on the MABA matrix based on attractiveness and assessment scores.'),
    TABLE(
      ['Business Unit', 'Attractiveness Score', 'Business Score', 'Matrix Position', 'Strategic Priority'],
      [
        ['', '', '', '', ''],
        ['', '', '', '', ''],
        ['', '', '', '', ''],
        ['', '', '', '', ''],
        ['', '', '', '', '']
      ]
    ),
    H2('Strategic Quadrants'),
    H3('High Attractiveness / High Assessment (Invest/Grow)'),
    P('Business units with strong market positions in attractive markets.'),
    TABLE(
      ['Business Unit', 'Investment Strategy', 'Growth Objectives', 'Resource Allocation', 'Success Metrics'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('High Attractiveness / Low Assessment (Build/Develop)'),
    P('Business units in attractive markets but with weak competitive positions.'),
    TABLE(
      ['Business Unit', 'Development Strategy', 'Investment Needs', 'Timeline', 'Success Metrics'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Low Attractiveness / High Assessment (Harvest/Optimize)'),
    P('Strong business units in unattractive markets.'),
    TABLE(
      ['Business Unit', 'Optimization Strategy', 'Cash Generation', 'Exit Timeline', 'Success Metrics'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H3('Low Attractiveness / Low Assessment (Divest/Exit)'),
    P('Weak business units in unattractive markets.'),
    TABLE(
      ['Business Unit', 'Exit Strategy', 'Divestment Plan', 'Timeline', 'Success Metrics'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Portfolio Strategy'),
    TABLE(
      ['Strategic Theme', 'Key Actions', 'Resource Requirements', 'Timeline', 'Expected Outcomes'],
      [
        ['Portfolio Optimization', '', '', '', ''],
        ['Resource Reallocation', '', '', '', ''],
        ['Capability Building', '', '', '', ''],
        ['Market Expansion', '', '', '', ''],
        ['Business Exit', '', '', '', '']
      ]
    ),
    H2('MABA Implementation Roadmap'),
    TIMELINE([
      { date: 'Q1', text: 'Complete market and business assessments' },
      { date: 'Q2', text: 'Construct MABA matrix and analyze positions' },
      { date: 'Q3', text: 'Develop strategic plans for each quadrant' },
      { date: 'Q4', text: 'Implement resource reallocation and capability building' }
    ]),
    CALL('info', 'MABA provides a systematic approach to portfolio optimization by balancing market opportunities with business capabilities.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Use consistent scoring criteria across all business units',
    'Validate market attractiveness data with reliable industry sources',
    'Consider qualitative factors alongside quantitative metrics',
    'Regular portfolio reviews ensure continued strategic alignment',
    'Balance short-term cash needs with long-term growth investments'
  ],
  tags: ['portfolio-analysis', 'market-attractiveness', 'business-assessment', 'strategic-planning']
}

// 32) Agile Strategy Management Cycle
const AGILE_STRATEGY: StrategyTemplate = {
  key: 'agile_strategy_cycle',
  title: 'Agile Strategy Management Cycle',
  description: 'Dynamic approach to strategy development and execution using agile principles.',
  category: 'execution',
  complexity: 3,
  estimatedTime: 140,
  requiredMetaObjects: ['Hypothesis', 'Experiment', 'Measure/KPI', 'Objective/Goal', 'Initiative/Program'],
  doc: [
    H1('Agile Strategy Management'),
    ...EXECUTIVE_SUMMARY(),
    H2('Agile Strategy Principles'),
    P('Apply agile principles to strategy development and execution.'),
    TABLE(
      ['Agile Principle', 'Strategic Application', 'Benefits', 'Challenges', 'Implementation'],
      [
        ['Iterative Development', 'Test strategic hypotheses through small experiments', '', '', ''],
        ['Customer Focus', 'Strategy driven by customer and market feedback', '', '', ''],
        ['Collaborative Teams', 'Cross-functional strategy development teams', '', '', ''],
        ['Adaptive Planning', 'Strategy evolves based on learning and insights', '', '', ''],
        ['Continuous Improvement', 'Regular strategy review and refinement', '', '', '']
      ]
    ),
    DIV(),
    H2('Strategy Backlog'),
    P('Maintain a prioritized backlog of strategic initiatives and hypotheses.'),
    TABLE(
      ['Strategic Item', 'Type', 'Priority', 'Effort Estimate', 'Business Value', 'Dependencies'],
      [
        ['', '', '', '', '', ''],
        ['', '', '', '', '', ''],
        ['', '', '', '', '', ''],
        ['', '', '', '', '', ''],
        ['', '', '', '', '', '']
      ]
    ),
    H2('Strategic Hypotheses'),
    P('Define testable hypotheses about strategic opportunities and challenges.'),
    TABLE(
      ['Hypothesis', 'Assumptions', 'Test Method', 'Success Criteria', 'Timeline', 'Owner'],
      [
        ['', '', '', '', '', ''],
        ['', '', '', '', '', ''],
        ['', '', '', '', '', ''],
        ['', '', '', '', '', '']
      ]
    ),
    H2('Strategy Sprints'),
    P('Organize strategy development and execution into time-boxed sprints.'),
    TABLE(
      ['Sprint', 'Focus', 'Objectives', 'Deliverables', 'Timeline', 'Team'],
      [
        ['Sprint 1', '', '', '', '', ''],
        ['Sprint 2', '', '', '', '', ''],
        ['Sprint 3', '', '', '', '', ''],
        ['Sprint 4', '', '', '', '', '']
      ]
    ),
    H2('Experiment Design'),
    P('Design experiments to test strategic hypotheses and learn quickly.'),
    TABLE(
      ['Experiment', 'Hypothesis', 'Method', 'Metrics', 'Sample Size', 'Timeline', 'Budget'],
      [
        ['', '', '', '', '', '', ''],
        ['', '', '', '', '', '', ''],
        ['', '', '', '', '', '', '']
      ]
    ),
    H2('Learning Reviews'),
    P('Conduct regular reviews to capture insights and adapt strategy.'),
    TABLE(
      ['Review Type', 'Frequency', 'Participants', 'Key Questions', 'Outputs', 'Actions'],
      [
        ['Sprint Review', '', '', '', '', ''],
        ['Strategy Retrospective', '', '', '', '', ''],
        ['Hypothesis Validation', '', '', '', '', ''],
        ['Market Feedback Review', '', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Agile Strategy Metrics'),
    TABLE(
      ['Metric Category', 'Specific Metric', 'Target', 'Current Value', 'Trend', 'Actions'],
      [
        ['Strategy Execution', '', '', '', '', ''],
        ['Learning Velocity', '', '', '', '', ''],
        ['Adaptation Speed', '', '', '', '', ''],
        ['Stakeholder Satisfaction', '', '', '', '', '']
      ]
    ),
    H2('Strategy Canvas'),
    P('Visual representation of current strategy with agile elements.'),
    FIG('Agile Strategy Canvas: Backlog, current sprint, experiments, and learning outcomes.'),
    CALL('success', 'Agile strategy enables organizations to respond quickly to changing market conditions while maintaining strategic focus.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start with small, low-risk experiments to build confidence',
    'Maintain a balance between strategic focus and tactical flexibility',
    'Use retrospectives to continuously improve strategy development processes',
    'Empower cross-functional teams to make strategic decisions',
    'Regular stakeholder feedback ensures strategy remains relevant'
  ],
  tags: ['agile-strategy', 'strategic-experimentation', 'adaptive-planning', 'learning-organization']
}

// 33) Ashridge Mission Model
const ASHRIDGE_MODEL: StrategyTemplate = {
  key: 'ashridge_mission',
  title: 'Ashridge Mission Model',
  description: 'Comprehensive framework for developing organizational mission, strategy, values, and standards.',
  category: 'planning',
  complexity: 3,
  estimatedTime: 130,
  requiredMetaObjects: ['Purpose', 'Strategy', 'Values/Culture', 'Policy/Principle', 'Objective/Goal'],
  doc: [
    H1('Ashridge Mission Model'),
    ...EXECUTIVE_SUMMARY(),
    H2('Model Components'),
    P('The Ashridge Mission Model provides a comprehensive framework for organizational purpose and direction.'),
    TABLE(
      ['Component', 'Description', 'Purpose', 'Stakeholders', 'Time Horizon'],
      [
        ['Purpose', 'Fundamental reason for existence', 'Inspiration and direction', 'All stakeholders', 'Timeless'],
        ['Strategy', 'How purpose will be achieved', 'Competitive positioning', 'Leadership & management', '3-5 years'],
        ['Values', 'Beliefs that guide behavior', 'Cultural foundation', 'All employees', 'Long-term'],
        ['Policies & Standards', 'Rules and expectations', 'Behavioral guidelines', 'All employees', 'Ongoing']
      ]
    ),
    DIV(),
    H2('Purpose Development'),
    P('Define the fundamental purpose and reason for organizational existence.'),
    TABLE(
      ['Purpose Element', 'Current State', 'Target State', 'Stakeholder Input', 'Validation Method'],
      [
        ['Core Purpose Statement', '', '', '', ''],
        ['Purpose Drivers', '', '', '', ''],
        ['Purpose Impact', '', '', '', ''],
        ['Purpose Communication', '', '', '', '']
      ]
    ),
    H2('Strategy Formulation'),
    P('Develop strategy that translates purpose into competitive action.'),
    TABLE(
      ['Strategy Element', 'Current Approach', 'Target Approach', 'Competitive Advantage', 'Implementation Plan'],
      [
        ['Market Position', '', '', '', ''],
        ['Value Proposition', '', '', '', ''],
        ['Competitive Strategy', '', '', '', ''],
        ['Growth Strategy', '', '', '', '']
      ]
    ),
    H2('Values Definition'),
    P('Articulate the core values that will guide organizational behavior.'),
    TABLE(
      ['Value Category', 'Current Values', 'Target Values', 'Behavioral Indicators', 'Reinforcement Methods'],
      [
        ['Customer Focus', '', '', '', ''],
        ['Innovation', '', '', '', ''],
        ['Integrity', '', '', '', ''],
        ['Collaboration', '', '', '', ''],
        ['Excellence', '', '', '', '']
      ]
    ),
    H2('Policies & Standards'),
    P('Define policies and behavioral standards that operationalize values.'),
    TABLE(
      ['Policy Area', 'Current Standards', 'Target Standards', 'Implementation Approach', 'Compliance Monitoring'],
      [
        ['Ethical Standards', '', '', '', ''],
        ['Performance Standards', '', '', '', ''],
        ['Quality Standards', '', '', '', ''],
        ['Safety Standards', '', '', '', ''],
        ['Conduct Standards', '', '', '', '']
      ]
    ),
    DIV(),
    H2('Mission Integration'),
    P('Ensure all components work together harmoniously.'),
    TABLE(
      ['Integration Point', 'Current Alignment', 'Target Alignment', 'Integration Mechanism', 'Success Indicators'],
      [
        ['Purpose ↔ Strategy', '', '', '', ''],
        ['Strategy ↔ Values', '', '', '', ''],
        ['Values ↔ Policies', '', '', '', ''],
        ['Policies ↔ Behavior', '', '', '', '']
      ]
    ),
    H2('Stakeholder Communication'),
    TABLE(
      ['Stakeholder Group', 'Key Messages', 'Communication Method', 'Frequency', 'Feedback Mechanism'],
      [
        ['Employees', '', '', '', ''],
        ['Customers', '', '', '', ''],
        ['Investors', '', '', '', ''],
        ['Partners', '', '', '', ''],
        ['Community', '', '', '', '']
      ]
    ),
    H2('Implementation Roadmap'),
    TIMELINE([
      { date: 'Phase 1', text: 'Purpose and values development' },
      { date: 'Phase 2', text: 'Strategy formulation and alignment' },
      { date: 'Phase 3', text: 'Policies and standards development' },
      { date: 'Phase 4', text: 'Communication and engagement' },
      { date: 'Phase 5', text: 'Implementation and monitoring' }
    ]),
    CALL('info', 'The Ashridge Mission Model provides a holistic approach to organizational purpose, strategy, and culture.'),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start with purpose development before moving to strategy and values',
    'Involve diverse stakeholders to ensure comprehensive input',
    'Regular review ensures continued relevance and alignment',
    'Clear communication is essential for successful implementation',
    'Integration across all components creates organizational coherence'
  ],
  tags: ['organizational-purpose', 'mission-development', 'values-alignment', 'organizational-culture']
}

// 34) Strategy Map (Balanced Scorecard Perspective)
const STRATEGY_MAP: StrategyTemplate = {
  key: 'strategy_map',
  title: 'Strategy Map',
  description: 'Visual representation of cause-and-effect relationships between strategic objectives across balanced scorecard perspectives.',
  category: 'planning',
  complexity: 3,
  estimatedTime: 100,
  requiredMetaObjects: ['Objective/Goal', 'Measure/KPI', 'Initiative/Program', 'Capability'],
  doc: [
    H1('Strategy Map'),
    ...EXECUTIVE_SUMMARY(),
    H2('Strategic Theme'),
    P('Define the unifying strategic theme that drives all objectives.'),
    TABLE(
      ['Theme', 'Description', 'Time Horizon', 'Success Criteria'],
      [['', '', '', '']]
    ),
    DIV(),
    H2('Financial Perspective'),
    P('Objectives that create value for shareholders and stakeholders.'),
    TABLE(
      ['Objective', 'Description', 'KPI', 'Target', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Customer Perspective'),
    P('Objectives that define value propositions for customers.'),
    TABLE(
      ['Objective', 'Description', 'KPI', 'Target', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Internal Process Perspective'),
    P('Objectives for operational excellence and efficiency.'),
    TABLE(
      ['Objective', 'Description', 'KPI', 'Target', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Learning & Growth Perspective'),
    P('Objectives for capability building and organizational development.'),
    TABLE(
      ['Objective', 'Description', 'KPI', 'Target', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    DIV(),
    H2('Cause-and-Effect Relationships'),
    P('Define how objectives in lower perspectives drive outcomes in higher perspectives.'),
    FIG('Strategy Map Visualization: Create arrows showing relationships between objectives.'),
    TABLE(
      ['From Objective', 'To Objective', 'Relationship Strength', 'Evidence', 'Risks'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    H2('Strategic Themes & Pillars'),
    P('Group related objectives under strategic themes.'),
    TABLE(
      ['Theme', 'Objectives', 'Initiatives', 'KPIs', 'Owner'],
      [['', '', '', '', ''], ['', '', '', '', '']]
    ),
    ...IMPLICATIONS_SECTION(),
    ...MONITORING_SECTION()
  ],
  notes: [
    'Start from the top (financial) and work down to ensure all objectives contribute to financial results',
    'Each objective should have 1-2 KPIs that measure progress',
    'Focus on 15-20 objectives maximum to maintain clarity',
    'Regularly validate that relationships still hold as strategy evolves'
  ],
  tags: ['strategy-execution', 'performance-management', 'strategic-alignment', 'balanced-scorecard']
}

// ============================================================================
// EXPORT ALL TEMPLATES
// ============================================================================

export const STRATEGY_TEMPLATES: StrategyTemplate[] = [
  SWOT,
  FIVE_FORCES,
  VALUE_CHAIN,
  STRATEGY_MAP,
  BALANCED_SCORECARD,
  BMC,
  BLUE_OCEAN,
  ANSOFF,
  BCG_MATRIX,
  MCKINSEY_7S,
  MINTZBERG_5PS,
  ACTIVITY_BASED_COSTING,
  BENCHMARKING,
  BHAG,
  ABELL_MODEL,
  CORE_COMPETENCIES,
  STRATEGIC_PLANNING_PROCESS,
  GREINER_MODEL,
  HOUSE_OF_PURCHASING,
  EFQM,
  OUTSOURCING,
  ORG_CONFIGURATIONS,
  OVERHEAD_VALUE_ANALYSIS,
  GENERIC_STRATEGIES,
  INTERNATIONALISATION,
  COMPETING_VALUES,
  LEVELS_OF_CONTROL,
  MABA,
  AGILE_STRATEGY,
  ASHRIDGE_MODEL
]

// Template lookup utility
export const getStrategyTemplate = (key: string): StrategyTemplate | undefined => {
  return STRATEGY_TEMPLATES.find(template => template.key === key)
}

// Templates by category
export const getTemplatesByCategory = (category: StrategyTemplate['category']): StrategyTemplate[] => {
  return STRATEGY_TEMPLATES.filter(template => template.category === category)
}

// Templates by complexity
export const getTemplatesByComplexity = (maxComplexity: number): StrategyTemplate[] => {
  return STRATEGY_TEMPLATES.filter(template => template.complexity <= maxComplexity)
}

// Template recommendations based on business context
export const recommendTemplates = (context: {
  industry?: string
  companySize?: 'startup' | 'small' | 'medium' | 'large' | 'enterprise'
  strategicFocus?: 'growth' | 'efficiency' | 'innovation' | 'transformation' | 'competition'
}): StrategyTemplate[] => {
  // Simple recommendation logic - can be enhanced with AI
  const recommendations = STRATEGY_TEMPLATES.filter(template => {
    if (context.strategicFocus === 'growth') {
      return ['bmc', 'blue_ocean_canvas', 'scenario_planning'].includes(template.key)
    }
    if (context.strategicFocus === 'competition') {
      return ['five_forces', 'swot', 'bmc'].includes(template.key)
    }
    if (context.strategicFocus === 'efficiency') {
      return ['balanced_scorecard', 'strategy_roadmap'].includes(template.key)
    }
    return true // Return all if no specific focus
  })

  return recommendations.slice(0, 3) // Return top 3 recommendations
}
