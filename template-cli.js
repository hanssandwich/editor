// Simple CLI utility to explore Strategy Templates
// Run with: node template-cli.js

const fs = require('fs')
const path = require('path')

// Read the templates file
const templatesPath = path.join(__dirname, 'strategy-templates-platejs.ts')
const templatesContent = fs.readFileSync(templatesPath, 'utf8')

// Extract template keys (simple regex - not perfect but works for demo)
const keyMatches = templatesContent.match(/key: '([^']+)'/g)
const templateKeys = keyMatches ? keyMatches.map(match => match.match(/'([^']+)'/)[1]) : []

console.log('🎯 Strategy Templates CLI Explorer')
console.log('====================================')
console.log(`📊 Total Templates: ${templateKeys.length}`)
console.log()

// Show categories
const categories = ['analysis', 'planning', 'execution', 'evaluation', 'transformation']
categories.forEach(category => {
  const categoryMatches = templatesContent.match(new RegExp(`category: '${category}'`, 'g'))
  const count = categoryMatches ? categoryMatches.length : 0
  console.log(`📁 ${category.charAt(0).toUpperCase() + category.slice(1)}: ${count} templates`)
})

console.log()
console.log('🔍 Available Template Keys:')
console.log('==========================')

// Group by category (simplified)
const categorySections = templatesContent.split(/\/\/ \d+\) /).slice(1)

categorySections.forEach((section, index) => {
  const lines = section.split('\n')
  const titleLine = lines.find(line => line.includes('title:'))
  const keyLine = lines.find(line => line.includes('key:'))

  if (titleLine && keyLine) {
    const titleMatch = titleLine.match(/'([^']+)'/)
    const keyMatch = keyLine.match(/'([^']+)'/)

    if (titleMatch && keyMatch) {
      const title = titleMatch[1]
      const key = keyMatch[1]
      console.log(`  ${key.padEnd(25)} - ${title}`)
    }
  }
})

console.log()
console.log('💡 Usage Examples:')
console.log('==================')
console.log('// Import in your code:')
console.log('import { getStrategyTemplate } from "./strategy-templates-platejs"')
console.log()
console.log('// Get a specific template:')
console.log('const swot = getStrategyTemplate("swot")')
console.log()
console.log('// Get all templates:')
console.log('import { STRATEGY_TEMPLATES } from "./strategy-templates-platejs"')
console.log()
console.log('// Filter by category:')
console.log('import { getTemplatesByCategory } from "./strategy-templates-platejs"')
console.log('const analysisTemplates = getTemplatesByCategory("analysis")')
console.log()
console.log('// Get recommendations:')
console.log('import { recommendTemplates } from "./strategy-templates-platejs"')
console.log('const growthTemplates = recommendTemplates({ strategicFocus: "growth" })')

console.log()
console.log('🌐 Demo Page:')
console.log('=============')
console.log('Visit: http://localhost:3002/strategy-templates-demo')
console.log('(Make sure your dev server is running)')
