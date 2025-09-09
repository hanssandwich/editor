'use client';

import React, { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { PlateEditor } from '@/components/editor/plate-editor';
import { StrategySidebar } from '@/components/editor/strategy-sidebar';
import { type StrategyTemplate } from '../../../strategy-templates-platejs';

export default function Page() {
  const [currentTemplate, setCurrentTemplate] = useState<StrategyTemplate | null>(null);
  const [editorValue, setEditorValue] = useState<any>(null);
  const [editorKey, setEditorKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Debug: Track editor value changes
  useEffect(() => {
    console.log('🔄 Main Editor: editorValue changed:', editorValue ? `${editorValue.length} elements` : 'null');
    if (editorValue) {
      console.log('🔄 First element type:', editorValue[0]?.type);
    }
  }, [editorValue]);

  // Debug: Track template changes
  useEffect(() => {
    console.log('📋 Main Editor: currentTemplate changed:', currentTemplate?.title || 'null');
  }, [currentTemplate]);

  const handleTemplateSelect = (template: StrategyTemplate) => {
    console.log('🎯 Main Editor: Template selected:', template.title);
    console.log('📊 Template metadata:', {
      key: template.key,
      category: template.category,
      complexity: template.complexity,
      estimatedTime: template.estimatedTime
    });
    console.log('📄 Template document length:', template.doc.length);
    console.log('📄 First few document elements:', template.doc.slice(0, 3));

    setIsLoading(true);
    setCurrentTemplate(template);
    setEditorValue(template.doc);
    // Force editor re-mount with new key to load template
    setEditorKey(prev => prev + 1);

    console.log('🔄 Editor key changed to:', editorKey + 1);
    console.log('✅ Template loading initiated');

    // Simulate loading delay for better UX
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      console.log('🎉 Template loaded successfully:', template.title);

      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="h-screen w-full bg-gray-50 dark:bg-gray-900">
      <div className="flex h-full">
        {/* Strategy Sidebar */}
        <div className="w-80 flex-shrink-0 p-6">
          <StrategySidebar
            onTemplateSelect={handleTemplateSelect}
            currentTemplate={currentTemplate}
          />
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {currentTemplate ? currentTemplate.title : 'Strategy Editor'}
                </h1>
                {currentTemplate && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {currentTemplate.description}
                  </p>
                )}
              </div>
              {currentTemplate && (
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>Category: {currentTemplate.category}</span>
                  <span>Complexity: {currentTemplate.complexity}/5</span>
                  <span>⏱️ {currentTemplate.estimatedTime} min</span>
                </div>
              )}
            </div>
          </div>

          {/* Editor */}
          <div className="flex-1 overflow-hidden relative">
            {/* Loading overlay */}
            {isLoading && currentTemplate && (
              <div className="absolute inset-0 bg-white dark:bg-gray-900 bg-opacity-75 dark:bg-opacity-75 flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Loading {currentTemplate.title}...</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    {currentTemplate.description}
                  </p>
                </div>
              </div>
            )}

            {/* Success overlay */}
            {showSuccess && currentTemplate && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-20 animate-in fade-in duration-300">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  <span className="text-sm font-medium">{currentTemplate.title} loaded successfully!</span>
                </div>
              </div>
            )}

            <PlateEditor
              key={editorKey}
              initialValue={editorValue}
            />
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
}
