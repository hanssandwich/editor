// Example: How to use Strategy Templates in your application
import React, { useState } from 'react'
import {
  STRATEGY_TEMPLATES,
  getStrategyTemplate,
  getTemplatesByCategory,
  getTemplatesByComplexity,
  recommendTemplates,
  type StrategyTemplate,
  type PlateDocument
} from './strategy-templates-platejs'

// 1. ACCESS ALL TEMPLATES
const allTemplates = STRATEGY_TEMPLATES // Array of all 33 templates
console.log(`Available templates: ${allTemplates.length}`)

// 2. GET SPECIFIC TEMPLATE BY KEY
const swotTemplate = getStrategyTemplate('swot')
const bmcTemplate = getStrategyTemplate('bmc')

// 3. GET TEMPLATES BY CATEGORY
const analysisTemplates = getTemplatesByCategory('analysis') // SWOT, Five Forces, etc.
const planningTemplates = getTemplatesByCategory('planning') // BMC, Blue Ocean, etc.
const executionTemplates = getTemplatesByCategory('execution') // BSC, Roadmap, etc.

// 4. FILTER BY COMPLEXITY
const simpleTemplates = getTemplatesByComplexity(2) // Templates with complexity 1-2
const mediumTemplates = getTemplatesByComplexity(3) // Templates with complexity 1-3

// 5. GET RECOMMENDATIONS BASED ON BUSINESS CONTEXT
const startupRecommendations = recommendTemplates({
  companySize: 'startup',
  strategicFocus: 'growth'
})

const enterpriseRecommendations = recommendTemplates({
  companySize: 'enterprise',
  strategicFocus: 'efficiency'
})

// 6. USE IN REACT COMPONENT
const TemplateSelector = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<StrategyTemplate | null>(null)

  const handleTemplateSelect = (key: string) => {
    const template = getStrategyTemplate(key)
    if (template) {
      setSelectedTemplate(template)
      // Load the template's PlateDocument into your editor
      editor.setValue(template.doc)
    }
  }

  return (
    <div>
      <h2>Select a Strategy Template</h2>
      <div className="grid grid-cols-3 gap-4">
        {STRATEGY_TEMPLATES.map(template => (
          <div
            key={template.key}
            className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
            onClick={() => handleTemplateSelect(template.key)}
          >
            <h3 className="font-semibold">{template.title}</h3>
            <p className="text-sm text-gray-600">{template.description}</p>
            <div className="mt-2 flex gap-2">
              <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                {template.category}
              </span>
              <span className="text-xs bg-green-100 px-2 py-1 rounded">
                Complexity: {template.complexity}/5
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedTemplate && (
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3>Selected: {selectedTemplate.title}</h3>
          <p>{selectedTemplate.description}</p>
          <div className="mt-4">
            <h4>Time Estimate: {selectedTemplate.estimatedTime} minutes</h4>
            <h4>Meta Objects Required:</h4>
            <ul>
              {selectedTemplate.requiredMetaObjects.map(obj => (
                <li key={obj}>• {obj}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

// 7. INTEGRATE WITH PLATE.JS EDITOR
const loadTemplateIntoEditor = (templateKey: string, editor: any) => {
  const template = getStrategyTemplate(templateKey)
  if (template && editor) {
    // Load the template's document structure into Plate.js
    editor.setValue(template.doc)

    // You might want to also set some metadata
    console.log(`Loaded template: ${template.title}`)
    console.log(`Required meta objects: ${template.requiredMetaObjects.join(', ')}`)
  }
}

// 8. TEMPLATE SEARCH AND FILTERING
const searchTemplates = (query: string): StrategyTemplate[] => {
  return STRATEGY_TEMPLATES.filter(template =>
    template.title.toLowerCase().includes(query.toLowerCase()) ||
    template.description.toLowerCase().includes(query.toLowerCase()) ||
    template.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  )
}

// 9. GET TEMPLATES BY TAGS
const getTemplatesByTag = (tag: string): StrategyTemplate[] => {
  return STRATEGY_TEMPLATES.filter(template =>
    template.tags?.includes(tag)
  )
}

// Example usage:
const growthTemplates = getTemplatesByTag('growth')
const competitiveTemplates = getTemplatesByTag('competitive-strategy')
const analysisTemplates = getTemplatesByTag('strategic-analysis')

// 10. EXPORT FOR USE IN OTHER FILES
export {
  loadTemplateIntoEditor,
  searchTemplates,
  getTemplatesByTag
}
