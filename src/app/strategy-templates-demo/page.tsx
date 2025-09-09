'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  STRATEGY_TEMPLATES,
  getStrategyTemplate,
  getTemplatesByCategory,
  getTemplatesByComplexity,
  recommendTemplates,
  type StrategyTemplate
} from '../../../strategy-templates-platejs'

const categories = ['analysis', 'planning', 'execution', 'evaluation', 'transformation'] as const

export default function StrategyTemplatesDemo() {
  const [selectedTemplate, setSelectedTemplate] = useState<StrategyTemplate | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>('analysis')

  const templatesByCategory = getTemplatesByCategory(activeCategory as any)

  const handleTemplateSelect = (template: StrategyTemplate) => {
    setSelectedTemplate(template)
    console.log('Selected template:', template.title)
    console.log('Plate.js document:', template.doc)
  }

  const getComplexityColor = (complexity: number) => {
    if (complexity <= 2) return 'bg-green-100 text-green-800'
    if (complexity <= 3) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      analysis: 'bg-blue-100 text-blue-800',
      planning: 'bg-purple-100 text-purple-800',
      execution: 'bg-green-100 text-green-800',
      evaluation: 'bg-orange-100 text-orange-800',
      transformation: 'bg-pink-100 text-pink-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Strategy Studio Templates
          </h1>
          <p className="text-xl text-gray-600">
            Choose from {STRATEGY_TEMPLATES.length} professional strategy frameworks
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Template Browser */}
          <div className="lg:col-span-2">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="grid w-full grid-cols-5">
                {categories.map(category => (
                  <TabsTrigger key={category} value={category} className="capitalize">
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>

              {categories.map(category => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {templatesByCategory.map(template => (
                      <Card
                        key={template.key}
                        className="cursor-pointer hover:shadow-lg transition-shadow"
                        onClick={() => handleTemplateSelect(template)}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-lg">{template.title}</CardTitle>
                            <div className="flex gap-2">
                              <Badge className={getCategoryColor(template.category)}>
                                {template.category}
                              </Badge>
                              <Badge className={getComplexityColor(template.complexity)}>
                                {template.complexity}/5
                              </Badge>
                            </div>
                          </div>
                          <CardDescription className="text-sm">
                            {template.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex justify-between items-center text-sm text-gray-600">
                            <span>⏱️ {template.estimatedTime} min</span>
                            <span>📋 {template.requiredMetaObjects.length} meta objects</span>
                          </div>
                          {template.tags && (
                            <div className="mt-3 flex flex-wrap gap-1">
                              {template.tags.slice(0, 3).map(tag => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                              {template.tags.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{template.tags.length - 3} more
                                </Badge>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Template Details */}
          <div className="lg:col-span-1">
            {selectedTemplate ? (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">{selectedTemplate.title}</CardTitle>
                  <CardDescription>{selectedTemplate.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Template Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Category:</span>
                        <Badge className={getCategoryColor(selectedTemplate.category)}>
                          {selectedTemplate.category}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Complexity:</span>
                        <Badge className={getComplexityColor(selectedTemplate.complexity)}>
                          {selectedTemplate.complexity}/5
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Time Estimate:</span>
                        <span>{selectedTemplate.estimatedTime} minutes</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Required Meta Objects</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedTemplate.requiredMetaObjects.map(obj => (
                        <Badge key={obj} variant="secondary" className="text-xs">
                          {obj}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {selectedTemplate.notes && (
                    <div>
                      <h4 className="font-semibold mb-2">Implementation Notes</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {selectedTemplate.notes.map((note, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4">
                    <Button
                      className="w-full"
                      onClick={() => {
                        // This would load the template into your Plate.js editor
                        console.log('Loading template into editor:', selectedTemplate.doc)
                        alert(`Template "${selectedTemplate.title}" would be loaded into the editor`)
                      }}
                    >
                      Load Template into Editor
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center h-64">
                  <div className="text-center text-gray-500">
                    <div className="text-4xl mb-4">📋</div>
                    <p>Select a template to view details</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Quick Access */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Simple Templates</CardTitle>
                <CardDescription>Easy to use frameworks (1-2 complexity)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {getTemplatesByComplexity(2).slice(0, 3).map(template => (
                    <Button
                      key={template.key}
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      {template.title}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Popular Templates</CardTitle>
                <CardDescription>Most commonly used frameworks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['swot', 'bmc', 'five_forces', 'balanced_scorecard'].map(key => {
                    const template = getStrategyTemplate(key)
                    return template ? (
                      <Button
                        key={key}
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => handleTemplateSelect(template)}
                      >
                        {template.title}
                      </Button>
                    ) : null
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">AI Recommendations</CardTitle>
                <CardDescription>Context-aware suggestions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {recommendTemplates({ strategicFocus: 'growth' }).map(template => (
                    <Button
                      key={template.key}
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      {template.title}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
