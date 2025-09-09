// Quick test to verify template loading works
import { getStrategyTemplate } from './strategy-templates-platejs'

console.log('🧪 Testing Template Loading...')

// Test getting a template
const swotTemplate = getStrategyTemplate('swot')
console.log('SWOT Template:', swotTemplate ? '✅ Found' : '❌ Not found')

if (swotTemplate) {
  console.log('Title:', swotTemplate.title)
  console.log('Category:', swotTemplate.category)
  console.log('Document length:', swotTemplate.doc.length)
  console.log('First 3 elements:', swotTemplate.doc.slice(0, 3))
}

// Test template structure
const testTemplate = {
  key: 'test',
  title: 'Test Template',
  description: 'Test description',
  category: 'analysis' as const,
  complexity: 1,
  estimatedTime: 10,
  requiredMetaObjects: ['Test'],
  doc: [
    { type: 'h1', children: [{ text: 'Test Template' }] },
    { type: 'p', children: [{ text: 'This is a test template content.' }] }
  ]
}

console.log('Test template structure:', testTemplate.doc)
