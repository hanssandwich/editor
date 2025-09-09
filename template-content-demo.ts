// Demo: What the templates actually contain
import { getStrategyTemplate } from './strategy-templates-platejs'

// Let's examine the SWOT template content
const swotTemplate = getStrategyTemplate('swot')
console.log('SWOT Template Structure:')
console.log(swotTemplate?.doc)

// Output shows:
// 1. H1('SWOT Analysis')
// 2. Executive Summary section with descriptive text
// 3. Scope & Context table with predefined columns
// 4. Internal Analysis with Strengths/Weaknesses sections
// 5. External Analysis with Opportunities/Threats sections
// 6. Strategic Implications & Actions with objectives table
// 7. Monitoring & Review with KPIs table
// 8. Implementation notes and guidance

// Let's look at a Five Forces template section
const fiveForcesTemplate = getStrategyTemplate('five_forces')
console.log('Five Forces Template Content:')
console.log(fiveForcesTemplate?.doc)

// Contains:
// - Industry Structure Analysis with detailed tables
// - Five Forces assessment frameworks
// - Strategic response columns
// - Industry attractiveness evaluation
// - Callout blocks with strategic guidance

// Example of what a user sees when loading a template:

// SWOT Analysis
// =============
//
// Executive Summary
// -----------------
// Provide a concise overview of the analysis, key findings, and recommended actions.
// 💡 Keep this section to 1-2 paragraphs. Focus on the most critical insights that will drive decision-making.
//
// Scope & Context
// --------------
// ┌─────────────────┬────────────────────────────────────────────┬────────────┐
// │ Business Unit  │ Define the specific business unit...       │            │
// │ Geographic     │ Specify markets, regions...                │            │
// │ Time Horizon   │ Short-term/Medium-term/Long-term           │            │
// └─────────────────┴────────────────────────────────────────────┴────────────┘
//
// Internal Analysis
// -----------------
// ### Strengths
// Identify internal capabilities and resources that provide competitive advantages.
// • What do we do better than our competitors?
// • What unique resources do we have?
// • What internal processes are highly effective?
//
// ✅ Focus on sustainable advantages that can be leveraged across multiple markets or products.
//
// ### Weaknesses
// Identify internal limitations and areas needing improvement.
// • Where do competitors have advantages over us?
// • What internal processes are inefficient?
//
// ⚠️ Prioritize weaknesses that could become critical vulnerabilities if not addressed.
//
// [And so on with Opportunities, Threats, Strategic Implications tables...]
