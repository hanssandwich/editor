"use client";

import React, { useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  EllipsisVertical,
  FileText,
  Folder,
  Image as ImageIcon,
  Link,
  Paperclip,
  Plus,
  Search,
  SendHorizontal,
  StickyNote,
} from "lucide-react";
import {
  STRATEGY_TEMPLATES,
  getStrategyTemplate,
  getTemplatesByCategory,
  getTemplatesByComplexity,
  recommendTemplates,
  type StrategyTemplate
} from '../../../strategy-templates-platejs'

interface StrategySidebarProps {
  onTemplateSelect?: (template: StrategyTemplate) => void;
  currentTemplate?: StrategyTemplate | null;
}

export function StrategySidebar({ onTemplateSelect, currentTemplate }: StrategySidebarProps) {
  const [activeCategory, setActiveCategory] = useState<string>('analysis');
  const [searchQuery, setSearchQuery] = useState('');
  const [navOpen, setNavOpen] = useState(true);
  const [loadingTemplate, setLoadingTemplate] = useState<string | null>(null);

  const categories = [
    { key: 'analysis', label: 'Analysis', count: getTemplatesByCategory('analysis').length },
    { key: 'planning', label: 'Planning', count: getTemplatesByCategory('planning').length },
    { key: 'execution', label: 'Execution', count: getTemplatesByCategory('execution').length },
    { key: 'evaluation', label: 'Evaluation', count: getTemplatesByCategory('evaluation').length },
    { key: 'transformation', label: 'Transformation', count: getTemplatesByCategory('transformation').length },
  ];

  const templatesByCategory = getTemplatesByCategory(activeCategory as any);
  const filteredTemplates = searchQuery
    ? STRATEGY_TEMPLATES.filter(template =>
        template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : templatesByCategory;

  const getComplexityColor = (complexity: number) => {
    if (complexity <= 2) return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
    if (complexity <= 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
    return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      analysis: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
      planning: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
      execution: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      evaluation: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400',
      transformation: 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
  };

  const handleTemplateSelect = async (template: StrategyTemplate) => {
    if (!onTemplateSelect) return;

    setLoadingTemplate(template.key);
    console.log('🎯 Sidebar: Template selected:', template.title);
    console.log('📄 Template document structure:', template.doc.slice(0, 3)); // Log first 3 elements
    console.log('📊 Template document length:', template.doc.length);
    console.log('🔑 Template key:', template.key);

    try {
      console.log('📤 Sidebar: Calling onTemplateSelect with template');
      onTemplateSelect(template);
      console.log('✅ Sidebar: Template selection completed');
    } catch (error) {
      console.error('❌ Sidebar: Error selecting template:', error);
    } finally {
      setTimeout(() => setLoadingTemplate(null), 1000); // Keep loading state for 1 second
    }
  };

  const popularTemplates = ['swot', 'bmc', 'five_forces', 'balanced_scorecard'].map(key => {
    const template = getStrategyTemplate(key);
    return template ? { key, template } : null;
  }).filter(Boolean);

  const aiRecommendations = recommendTemplates({ strategicFocus: 'growth' });

  return (
    <aside className="h-[92vh] sticky top-6 rounded-2xl bg-white dark:bg-zinc-900 ring-1 ring-black/5 dark:ring-white/10 shadow-sm p-4 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-2 px-1">
        <div className="grid size-7 place-items-center rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900">
          <FileText className="size-4" />
        </div>
        <div className="font-semibold">Strategy Studio</div>
        <div className="ml-auto text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-full">
          {STRATEGY_TEMPLATES.length} templates
        </div>
      </div>

      {/* Search */}
      <div className="px-1">
        <div className="flex items-center gap-2 rounded-lg ring-1 ring-zinc-200 dark:ring-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-2 text-sm">
          <Search className="size-4 text-zinc-500" />
          <input
            className="w-full bg-transparent outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-500"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-1 text-xs font-medium text-zinc-500 uppercase tracking-wider">Categories</div>
      <ul className="space-y-1">
        {categories.map((category) => (
          <li key={category.key}>
            <button
              onClick={() => {
                setActiveCategory(category.key);
                setSearchQuery('');
              }}
              className={`w-full text-left rounded-lg px-3 py-2 text-sm flex items-center justify-between ${
                activeCategory === category.key && !searchQuery
                  ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                  : "hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
              }`}
            >
              <span className="capitalize">{category.label}</span>
              <span className="text-xs bg-zinc-200 dark:bg-zinc-700 px-1.5 py-0.5 rounded-full">
                {category.count}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Templates */}
      <div className="px-1 text-xs font-medium text-zinc-500 uppercase tracking-wider">
        {searchQuery ? 'Search Results' : 'Templates'}
      </div>
      <div className="space-y-2 overflow-auto pr-1 flex-1">
        {filteredTemplates.map((template) => (
          <button
            key={template.key}
            onClick={() => handleTemplateSelect(template)}
            disabled={loadingTemplate === template.key}
            className={`w-full rounded-xl border px-3 py-3 text-left transition-colors ${
              currentTemplate?.key === template.key
                ? "border-zinc-900 dark:border-zinc-100 ring-1 ring-zinc-900/10 dark:ring-zinc-100/10 bg-zinc-50 dark:bg-zinc-800"
                : loadingTemplate === template.key
                ? "border-blue-500 ring-2 ring-blue-500/50 bg-blue-50 dark:bg-blue-900/20 animate-pulse"
                : "border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                {loadingTemplate === template.key ? `Loading ${template.title}...` : template.title}
              </div>
              <div className={`size-1.5 rounded-full ${
                currentTemplate?.key === template.key ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-300 dark:bg-zinc-600"
              }`} />
            </div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-snug line-clamp-2">
              {template.description}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${getCategoryColor(template.category)}`}>
                {template.category}
              </span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${getComplexityColor(template.complexity)}`}>
                {template.complexity}/5
              </span>
              <span className="text-[10px] text-zinc-400">
                ⏱️ {template.estimatedTime}min
              </span>
            </div>
            <div className="mt-1 text-[11px] text-zinc-400 dark:text-zinc-500">
              Modified just now • {template.requiredMetaObjects.length} meta-objects
            </div>
          </button>
        ))}

        {filteredTemplates.length === 0 && (
          <div className="text-center py-8 text-zinc-500 dark:text-zinc-400">
            <FileText className="size-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No templates found</p>
          </div>
        )}
      </div>

      {/* Quick Access */}
      {!searchQuery && (
        <>
          <div className="px-1 text-xs font-medium text-zinc-500 uppercase tracking-wider">Quick Access</div>
          <div className="space-y-2">
            {/* Popular Templates */}
            <div>
              <div className="text-xs font-medium text-zinc-500 mb-2">Popular Templates</div>
              {popularTemplates.slice(0, 2).map(({ key, template }) => (
                <button
                  key={key}
                  onClick={() => handleTemplateSelect(template!)}
                  className="w-full text-left rounded-lg px-3 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {template!.title}
                </button>
              ))}
            </div>

            {/* AI Recommendations */}
            <div>
              <div className="text-xs font-medium text-zinc-500 mb-2">AI Recommendations</div>
              {aiRecommendations.slice(0, 2).map((template) => (
                <button
                  key={template.key}
                  onClick={() => handleTemplateSelect(template)}
                  className="w-full text-left rounded-lg px-3 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {template.title}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Footer Actions */}
      <div className="mt-auto space-y-2">
        <button className="w-full rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm py-2 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
          + Create New Template
        </button>

        {/* More Options */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setNavOpen((v) => !v)}
            className="group flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            {navOpen ? (
              <ChevronDown className="size-4 text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300" />
            ) : (
              <ChevronRight className="size-4 text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300" />
            )}
            <span>More</span>
          </button>

          <button className="rounded-lg p-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 active:scale-95 transition">
            <Plus className="size-4 text-zinc-400" />
          </button>
        </div>

        {navOpen && (
          <ul className="space-y-2">
            <li>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition">
                <StickyNote className="size-4" />
                <span>New Document</span>
              </button>
            </li>
            <li>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition">
                <Folder className="size-4" />
                <span>Templates Library</span>
              </button>
            </li>
            <li>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition">
                <Bell className="size-4" />
                <span>Notifications</span>
              </button>
            </li>
          </ul>
        )}
      </div>
    </aside>
  );
}
