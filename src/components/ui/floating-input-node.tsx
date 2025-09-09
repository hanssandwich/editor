'use client';

import * as React from 'react';
import { FormInputIcon } from 'lucide-react';
import {
  type PlateElementProps,
  PlateElement,
  useElement,
  useEditorRef,
} from 'platejs/react';

import { cn } from '@/lib/utils';
import { Pill } from './pill';

export interface TFloatingInputElement {
  type: 'floatingInput';
  label?: string;
  placeholder?: string;
  value?: string;
  inputType?: string;
  required?: boolean;
  error?: string;
}

export function FloatingInputElement(props: PlateElementProps<TFloatingInputElement>) {
  const { attributes, children, element } = props;
  const [isFocused, setIsFocused] = React.useState(false);

  // Ensure element has required properties with defaults
  const label = element.label || 'Label';
  const placeholder = element.placeholder || 'Enter text...';
  const inputType = element.inputType || 'text';
  const error = element.error;

  // Get text content from Slate children to determine if label should float
  const textContent = React.useMemo(() => {
    const extractText = (node: any): string => {
      if (typeof node === 'string') return node;
      if (React.isValidElement(node)) {
        // Handle Slate text nodes
        if (node.props?.text !== undefined) {
          return node.props.text;
        }
        if (node.props?.children) {
          if (Array.isArray(node.props.children)) {
            return node.props.children.map(extractText).join('');
          }
          return extractText(node.props.children);
        }
      }
      if (Array.isArray(node)) {
        return node.map(extractText).join('');
      }
      return '';
    };
    return extractText(children);
  }, [children]);

  const hasValue = Boolean(textContent.trim());
  const shouldFloatLabel = hasValue || isFocused;

  // Monitor content changes for label floating
  React.useEffect(() => {
    // Optional: Add any side effects needed when content changes
  }, [textContent, hasValue, isFocused, shouldFloatLabel]);

  return (
    <div 
      {...attributes}
      className="relative my-4 rounded-lg border bg-background p-4"
    >
      <div className="relative">
        {/* Input-like styled div that contains the editable Slate content */}
        <div
          className={cn(
            'flex w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow,border-color] outline-none',
            'focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]',
            'min-h-[44px]',
            // Error state - RED BORDER
            error && 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500/20',
            isFocused && !error && 'border-ring ring-ring/50 ring-[3px]',
            isFocused && error && 'ring-red-500/20 ring-[3px]'
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        >
          {/* This is where Slate renders the editable text - MUST render children */}
          <div
            className="flex-1 outline-none"
            style={{
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              minHeight: '1.5em',
              lineHeight: '1.5'
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          >
            {children}
          </div>
        </div>

        {/* Pill-based floating label */}
        <div
          className={cn(
            'absolute left-3 pointer-events-none transition-all duration-200 ease-out z-10',
            shouldFloatLabel ? [
              'transform -translate-y-1/2 scale-90 origin-left',
              'top-0'
            ] : [
              'transform translate-y-3 scale-100',
              'top-0'
            ]
          )}
          style={{
            transformOrigin: 'left center'
          }}
        >
          <Pill
            size="sm"
            variant={error ? "error" : "ghost"}
            className={cn(
              "text-xs font-medium",
              // Override pill padding for tighter fit
              "px-2 py-0.5",
              // Make pill background transparent when not floating
              !shouldFloatLabel && "bg-transparent border-transparent"
            )}
          >
            {label}
          </Pill>
        </div>
        
        {/* Error message */}
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>

      {/* Block toolbar for editing properties */}
      <div 
        className="mt-2 flex items-center gap-2 text-xs text-muted-foreground"
        contentEditable={false}
      >
        <FormInputIcon className="h-3 w-3" />
        <span>Floating Input: {label}</span>
        <span className="mx-1">•</span>
        <span>Type: {inputType}</span>
        {error && (
          <>
            <span className="mx-1">•</span>
            <span className="text-red-500">Error: {error}</span>
          </>
        )}
      </div>
    </div>
  );
}
