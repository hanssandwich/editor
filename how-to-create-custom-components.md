# How to Create Custom Components: Floating Label Input Experience

This guide documents the complete process of creating advanced custom React components with animations, state management, and modern design patterns. Based on our experience building floating label inputs with pill-style labels, this tutorial covers everything from concept to production.

## 🎯 Overview

In this comprehensive guide, we'll walk through the creation of:

1. **Floating Label Input Component** - A textarea with animated floating labels
2. **Pill Component** - A flexible badge component with multiple variants
3. **Plate.js Integration** - Rich text editor integration
4. **Advanced Animations** - Smooth transitions and state-based styling
5. **Error Handling** - Validation states and user feedback

## 📋 Prerequisites

- React 18+ with TypeScript
- Tailwind CSS for styling
- Class Variance Authority (cva) for component variants
- Lucide React for icons
- Plate.js (optional, for rich text integration)

## 🏗️ Architecture & Planning

### Step 1: Component Requirements Analysis

Before writing code, define your component's requirements:

```typescript
interface FloatingLabelInputProps extends Omit<React.ComponentProps<"textarea">, "size"> {
  label?: string                    // Label text
  error?: string                    // Error message
  multiline?: boolean               // Single line vs multiline
  rows?: number                     // Number of rows for multiline
}
```

### Step 2: State Management Strategy

Identify all states your component needs to handle:

```typescript
const [hasValue, setHasValue] = React.useState(Boolean(props.value || props.defaultValue))
const [isFocused, setIsFocused] = React.useState(false)
const inputId = id || React.useId() // Generate unique ID
```

### Step 3: Animation Logic

Calculate animation states based on component state:

```typescript
const shouldFloatLabel = hasValue || isFocused
```

## 🎨 Building the Pill Component

### Core Pill Component Structure

```typescript
// pill.tsx
import { cva, type VariantProps } from "class-variance-authority"

const pillVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        success: "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400",
        error: "bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400",
        warning: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400",
        info: "bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900/20 dark:text-blue-400",
        ghost: "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        outline: "border border-border bg-background hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        default: "px-3 py-1 text-sm",
        lg: "px-4 py-1.5 text-base",
      },
      pulse: {
        true: "animate-pulse",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      pulse: false,
    },
  }
)
```

### Advanced Pill Features

```typescript
export interface PillProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof pillVariants> {
  children: React.ReactNode
  icon?: LucideIcon | React.ReactNode
  avatar?: {
    src?: string
    fallback?: string
    alt?: string
  }
  delta?: {
    value: number
    type: 'increase' | 'decrease' | 'neutral'
  }
  dismissible?: boolean
  onDismiss?: () => void
}
```

## 🏷️ Floating Label Input Component

### Base Component Structure

```typescript
// floating-label-input.tsx
const FloatingLabelInput = React.forwardRef<HTMLTextAreaElement, FloatingLabelInputProps>(
  ({ className, label = "Label", error, id, multiline = false, rows = 3, ...props }, ref) => {
    // State management
    const [hasValue, setHasValue] = React.useState(Boolean(props.value || props.defaultValue))
    const [isFocused, setIsFocused] = React.useState(false)
    const inputId = id || React.useId()

    // Event handlers
    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(Boolean(e.target.value))
      props.onChange?.(e)
    }

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true)
      props.onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false)
      props.onBlur?.(e)
    }

    const shouldFloatLabel = hasValue || isFocused

    return (
      <div className="relative">
        {/* Textarea */}
        <textarea
          id={inputId}
          rows={rows}
          className={cn(
            "flex w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow,border-color] outline-none resize-y",
            "placeholder:text-transparent", // Hide placeholder to avoid conflict with label
            "focus:border-ring focus:ring-ring/50 focus:ring-[3px]",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            multiline ? "min-h-[80px]" : "h-11",
            className
          )}
          ref={ref}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {/* Pill-based floating label */}
        <div
          className={cn(
            "absolute left-3 pointer-events-none transition-all duration-200 ease-out z-10",
            shouldFloatLabel ? [
              "transform -translate-y-1/2 scale-90 origin-left",
              "top-0"
            ] : [
              multiline ? "top-3" : "top-1/2 -translate-y-1/2"
            ]
          )}
        >
          <Pill
            size="sm"
            variant={error ? "error" : "ghost"}
            className={cn(
              "text-xs font-medium",
              "px-2 py-0.5",
              !shouldFloatLabel && "bg-transparent border-transparent"
            )}
          >
            {label}
          </Pill>
        </div>

        {/* Error message */}
        {error && (
          <p className="mt-1 text-sm text-destructive">{error}</p>
        )}
      </div>
    )
  }
)

FloatingLabelInput.displayName = "FloatingLabelInput"
```

## 🔧 Rich Text Editor Integration: Slate.js & Plate.js

### Understanding Slate.js Custom Elements

Before diving into Plate.js, let's understand the underlying Slate.js concepts for custom elements. Slate.js provides a powerful API for creating rich text editors with custom block types.

#### Element Renderer Components

Slate.js element renderers are React components that receive special props:

```typescript
interface ElementRendererProps {
  attributes: Record<string, any>    // DOM attributes for accessibility and selection
  children: React.ReactNode         // Rendered child nodes (text or other elements)
  element: SlateElement            // The element data from your value
}

// Basic element renderer pattern
const CustomElement = (props: ElementRendererProps) => {
  return (
    <div {...props.attributes}>
      {props.children}
    </div>
  )
}
```

**Important Notes:**
- **`props.attributes`** - Must be spread onto your top-level element for proper selection and accessibility
- **`props.children`** - Automatically renders all child nodes (text and nested elements)
- **Element Type Checking** - Use `props.element.type` to determine which component to render

#### The renderElement Callback

Connect your custom elements to Slate's rendering system:

```typescript
const renderElement = useCallback((props: ElementRendererProps) => {
  switch (props.element.type) {
    case 'code':
      return <CodeElement {...props} />
    case 'blockquote':
      return <BlockquoteElement {...props} />
    case 'floatingInput':
      return <FloatingInputElement {...props} />
    default:
      return <DefaultElement {...props} />
  }
}, [])

// In your editor component
<Editable
  renderElement={renderElement}
  // ... other props
/>
```

#### Keyboard Shortcuts for Block Toggling

Add keyboard shortcuts to transform blocks:

```typescript
import { Editor, Transforms, Element } from 'slate'

const onKeyDown = (event: React.KeyboardEvent) => {
  if (event.key === '`' && event.ctrlKey) {
    event.preventDefault()

    // Check if any selected blocks are already code blocks
    const [match] = Editor.nodes(editor, {
      match: n => n.type === 'code',
    })

    // Toggle between paragraph and code block
    Transforms.setNodes(
      editor,
      { type: match ? 'paragraph' : 'code' },
      { match: n => Element.isElement(n) && Editor.isBlock(editor, n) }
    )
  }
}
```

#### Working with Element Data

Your element objects can contain custom properties:

```typescript
// Element with custom properties
const element = {
  type: 'floatingInput',
  label: 'Custom Label',
  placeholder: 'Enter text...',
  error: undefined,
  inputType: 'text',
  children: [{ text: 'Initial content' }]
}

// Access in renderer
const FloatingInputElement = (props) => {
  const { element } = props
  const { label, placeholder, error, inputType } = element

  return (
    <div {...props.attributes}>
      {/* Use element properties */}
      <label>{label}</label>
      {/* Render children */}
      {props.children}
    </div>
  )
}
```

### Plate.js Integration (Modern Slate.js Wrapper)

Plate.js provides a more modern, plugin-based approach to Slate.js development.

### Creating a Slate Plugin

```typescript
// floating-input-kit.tsx
import { createSlatePlugin } from 'platejs'
import { FloatingInputElement } from '@/components/ui/floating-input-node'

export const FloatingInputPlugin = createSlatePlugin({
  key: 'floatingInput',
  node: {
    isElement: true,
    isVoid: false,
    component: FloatingInputElement,
  },
})

export const FloatingInputKit = [FloatingInputPlugin]
```

### Adding Slash Commands and Toolbar Buttons

A common pattern is to add slash commands (like `/input`) or toolbar buttons to insert floating inputs:

#### Slash Command Integration

```typescript
// In your editor's onKeyDown handler
const onKeyDown = (event) => {
  const { selection } = editor

  if (event.key === '/' && !event.shiftKey) {
    // Show slash menu at cursor position
    setShowSlashMenu(true)
    return
  }

  if (showSlashMenu && event.key === 'Enter') {
    if (slashQuery === 'input') {
      // Insert floating input
      Transforms.insertNodes(editor, {
        type: 'floatingInput',
        label: 'Input Label',
        placeholder: 'Enter text...',
        children: [{ text: '' }]
      })
      setShowSlashMenu(false)
      event.preventDefault()
    }
  }
}

// Slash menu component
const SlashMenu = ({ position }) => {
  return (
    <div
      className="absolute bg-popover border rounded-md shadow-lg p-2 z-50"
      style={{ left: position.x, top: position.y }}
    >
      <div className="space-y-1">
        <button
          className="w-full text-left px-3 py-2 rounded hover:bg-accent"
          onClick={() => insertFloatingInput()}
        >
          📝 Floating Input
        </button>
        <button
          className="w-full text-left px-3 py-2 rounded hover:bg-accent"
          onClick={() => insertCodeBlock()}
        >
          💻 Code Block
        </button>
      </div>
    </div>
  )
}
```

#### Toolbar Button Integration

```typescript
// Toolbar button component
const FloatingInputToolbarButton = ({ editor }) => {
  const insertFloatingInput = () => {
    Transforms.insertNodes(editor, {
      type: 'floatingInput',
      label: 'Input Label',
      placeholder: 'Enter text...',
      children: [{ text: '' }]
    })
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={insertFloatingInput}
      className="h-8 w-8 p-0"
    >
      <FormInputIcon className="h-4 w-4" />
    </Button>
  )
}

// In your toolbar
const Toolbar = ({ editor }) => {
  return (
    <div className="flex items-center gap-1 border-b p-2">
      <FloatingInputToolbarButton editor={editor} />
      <BoldButton editor={editor} />
      <ItalicButton editor={editor} />
    </div>
  )
}
```

### Plate.js Element Component

```typescript
// floating-input-node.tsx
export function FloatingInputElement(props: PlateElementProps<TFloatingInputElement>) {
  const { attributes, children, element } = props
  const [isFocused, setIsFocused] = React.useState(false)

  // Extract text content from Slate children
  const textContent = React.useMemo(() => {
    const extractText = (node: any): string => {
      if (typeof node === 'string') return node
      if (React.isValidElement(node)) {
        if (node.props?.text !== undefined) {
          return node.props.text
        }
        if (node.props?.children) {
          if (Array.isArray(node.props.children)) {
            return node.props.children.map(extractText).join('')
          }
          return extractText(node.props.children)
        }
      }
      if (Array.isArray(node)) {
        return node.map(extractText).join('')
      }
      return ''
    }
    return extractText(children)
  }, [children])

  const hasValue = Boolean(textContent.trim())
  const shouldFloatLabel = hasValue || isFocused

  return (
    <div {...attributes} className="relative my-4 rounded-lg border bg-background p-4">
      <div className="relative">
        {/* Editable content area */}
        <div
          className={cn(
            'flex w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow,border-color] outline-none',
            'focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]',
            'min-h-[44px]',
            error && 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500/20'
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        >
          <div className="flex-1 outline-none" style={{
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            minHeight: '1.5em',
            lineHeight: '1.5'
          }}>
            {children}
          </div>
        </div>

        {/* Pill label */}
        <div className={cn(
          'absolute left-3 pointer-events-none transition-all duration-200 ease-out z-10',
          shouldFloatLabel ? [
            'transform -translate-y-1/2 scale-90 origin-left',
            'top-0'
          ] : [
            'transform translate-y-3 scale-100',
            'top-0'
          ]
        )}>
          <Pill size="sm" variant={error ? "error" : "ghost"} className="text-xs font-medium px-2 py-0.5">
            {element.label || 'Label'}
          </Pill>
        </div>
      </div>

      {/* Block toolbar */}
      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground" contentEditable={false}>
        <FormInputIcon className="h-3 w-3" />
        <span>Floating Input: {element.label}</span>
      </div>
    </div>
  )
}
```

#### Understanding Element Types

Elements in Slate.js follow a specific structure:

```typescript
interface SlateElement {
  type: string                    // Block type identifier
  children: SlateNode[]          // Child nodes (text or elements)
  [key: string]: any            // Custom properties
}

// Example element structures
const paragraphElement = {
  type: 'paragraph',
  children: [
    { text: 'Hello ' },
    { text: 'world', bold: true },
    { text: '!' }
  ]
}

const floatingInputElement = {
  type: 'floatingInput',
  label: 'Message',
  placeholder: 'Enter your message...',
  error: undefined,
  inputType: 'textarea',
  children: [{ text: 'Initial content' }]
}
```

#### Selection and Focus Management

Understanding selection is crucial for rich text editors:

```typescript
// Check if editor has focus
const hasFocus = ReactEditor.isFocused(editor)

// Get current selection
const { selection } = editor

// Check if selection is collapsed (cursor) or expanded (range)
const isCollapsed = selection && Range.isCollapsed(selection)

// Get selected nodes
const selectedNodes = Editor.nodes(editor, {
  match: n => Element.isElement(n),
  mode: 'all' // Get all matching nodes in selection
})
```

#### Transforms API

The Transforms API is your primary tool for modifying the editor:

```typescript
import { Transforms } from 'slate'

// Insert a new element
Transforms.insertNodes(editor, {
  type: 'floatingInput',
  label: 'New Input',
  children: [{ text: '' }]
})

// Change element properties
Transforms.setNodes(editor, {
  error: 'This field is required'
}, {
  match: n => n.type === 'floatingInput'
})

// Wrap selected content
Transforms.wrapNodes(editor, {
  type: 'blockquote',
  children: []
})

// Remove nodes
Transforms.removeNodes(editor, {
  match: n => n.type === 'floatingInput' && !n.children[0].text
})
```

#### Normalization

Slate.js automatically normalizes your document structure:

```typescript
// Custom normalization rules
const withCustomNormalization = (editor: Editor) => {
  const { normalizeNode } = editor

  editor.normalizeNode = (entry) => {
    const [node, path] = entry

    // Ensure floating inputs always have at least one text child
    if (Element.isElement(node) && node.type === 'floatingInput') {
      if (node.children.length === 0) {
        Transforms.insertNodes(editor, { text: '' }, { at: [...path, 0] })
        return
      }
    }

    // Call the original normalization
    normalizeNode(entry)
  }

  return editor
}
```

#### Common Patterns

**1. Block Type Toggling:**
```typescript
const toggleBlock = (editor: Editor, type: string) => {
  const isActive = Editor.nodes(editor, {
    match: n => n.type === type
  }).next().value

  Transforms.setNodes(editor, {
    type: isActive ? 'paragraph' : type
  }, {
    match: n => Element.isElement(n) && Editor.isBlock(editor, n)
  })
}
```

**2. Element Property Updates:**
```typescript
const updateElementProperty = (
  editor: Editor,
  elementType: string,
  property: string,
  value: any
) => {
  Transforms.setNodes(editor, {
    [property]: value
  }, {
    match: n => n.type === elementType
  })
}
```

**3. Keyboard Shortcuts:**
```typescript
const onKeyDown = (event: React.KeyboardEvent) => {
  const { selection } = editor

  // Handle specific key combinations
  if (event.key === 'Enter' && event.shiftKey) {
    // Custom behavior for Shift+Enter
    event.preventDefault()
    // Insert line break instead of new paragraph
  }

  // Pass through to default handler
  onKeyDownProp?.(event)
}
```

### Best Practices for Slate.js Custom Elements

**1. Performance Optimization:**
- Use `React.memo()` for element renderers
- Memoize expensive computations with `useMemo()`
- Avoid unnecessary re-renders by stable references

**2. Accessibility:**
- Always spread `props.attributes` for screen readers
- Provide proper ARIA labels for custom elements
- Ensure keyboard navigation works correctly

**3. Data Structure:**
- Keep element properties serializable (no functions)
- Use consistent naming conventions
- Validate element data in normalization

**4. Error Handling:**
- Handle malformed element data gracefully
- Provide fallback rendering for unknown element types
- Use normalization to repair invalid states

## 🎭 Animation Techniques

### CSS Transitions

```css
/* Smooth transitions for all state changes */
transition-all duration-200 ease-out

/* Specific property transitions */
transition-[color,box-shadow,border-color]
transition-colors
```

### Transform Animations

```css
/* Label floating animation */
transform -translate-y-1/2 scale-90 origin-left

/* Smooth scaling and positioning */
transition-all duration-200 ease-out
```

### State-Based Styling

```typescript
className={cn(
  "absolute left-3 pointer-events-none transition-all duration-200 ease-out z-10",
  shouldFloatLabel ? [
    "transform -translate-y-1/2 scale-90 origin-left",
    "top-0"
  ] : [
    multiline ? "top-3" : "top-1/2 -translate-y-1/2"
  ]
)}
```

## 🧪 Testing & Usage

### Component Usage Examples

```typescript
// Basic usage
<FloatingLabelInput
  label="Email Address"
  placeholder="Enter your email"
  type="email"
/>

// With error state
<FloatingLabelInput
  label="Password"
  error="Password must be at least 8 characters"
  type="password"
/>

// Multiline input
<FloatingLabelInput
  label="Message"
  multiline={true}
  rows={4}
  placeholder="Enter your message"
/>
```

### Plate.js Editor Integration

```typescript
// editor-kit.tsx
import { FloatingInputKit } from '@/components/editor/plugins/floating-input-kit'

export const EditorKit = [
  // ... other plugins
  ...FloatingInputKit,
]

// Usage in editor
const editor = usePlateEditor({
  plugins: EditorKit,
  value: [
    {
      type: 'floatingInput',
      label: 'Multiline Message',
      placeholder: 'Type something...',
      inputType: 'textarea',
      children: [{ text: 'Initial content' }],
    },
  ],
})
```

## 🔍 Advanced Features & Best Practices

### 1. Accessibility (A11y)

```typescript
// Proper label association
<label htmlFor={inputId} className="sr-only">{label}</label>
<textarea id={inputId} aria-describedby={error ? `${inputId}-error` : undefined} />

// Error message association
{error && (
  <p id={`${inputId}-error`} className="mt-1 text-sm text-destructive" role="alert">
    {error}
  </p>
)}
```

### 2. Performance Optimization

```typescript
// Memoize expensive calculations
const textContent = React.useMemo(() => {
  return extractText(children)
}, [children])

// Use callback refs for DOM measurements
const measureRef = React.useCallback((node: HTMLElement | null) => {
  if (node) {
    // Measure and update state
  }
}, [])
```

### 3. TypeScript Integration

```typescript
// Generic component props
interface BaseProps<T = HTMLElement> extends React.HTMLAttributes<T> {
  // Common props
}

// Specific component interfaces
export interface FloatingLabelInputProps
  extends Omit<React.ComponentProps<"textarea">, "size">,
    BaseProps<HTMLTextAreaElement> {
  label?: string
  error?: string
  multiline?: boolean
  rows?: number
}
```

### 4. Theme Integration

```typescript
// CSS custom properties for theming
:root {
  --pill-bg: hsl(var(--secondary));
  --pill-text: hsl(var(--secondary-foreground));
  --pill-hover: hsl(var(--secondary) / 0.8);
}

// Dark mode support
.dark {
  --pill-success-bg: hsl(142 76% 36% / 0.2);
  --pill-success-text: hsl(142 76% 36%);
}
```

## 🚀 Deployment & Production

### Build Optimization

```javascript
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tree shaking
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/{{member}}',
    },
  },
  // Bundle analysis
  experimental: {
    optimizePackageImports: ['@radix-ui/react-avatar', 'class-variance-authority'],
  },
}

export default nextConfig
```

### Component Documentation

```typescript
/**
 * FloatingLabelInput - A textarea component with animated floating labels
 *
 * @param label - The label text displayed above the input
 * @param error - Error message to display below the input
 * @param multiline - Whether to allow multiple lines (default: false)
 * @param rows - Number of rows for multiline inputs (default: 3)
 *
 * @example
 * <FloatingLabelInput
 *   label="Email"
 *   placeholder="Enter your email"
 *   error="Invalid email format"
 * />
 */
```

## 📚 Lessons Learned

### Key Takeaways

1. **State Management is Critical**: Proper state management is essential for complex animations
2. **Performance Matters**: Memoize expensive operations and use callback refs
3. **Accessibility First**: Always consider screen readers and keyboard navigation
4. **Type Safety**: Strong TypeScript usage prevents runtime errors
5. **Component Composition**: Break down complex components into smaller, reusable parts
6. **Animation Timing**: Use consistent timing functions for smooth UX
7. **Error Boundaries**: Consider error boundaries for complex state interactions

### Common Pitfalls to Avoid

1. **Race Conditions**: Always handle async state updates properly
2. **Memory Leaks**: Clean up event listeners and subscriptions
3. **Over-engineering**: Start simple and add complexity only when needed
4. **Breaking Changes**: Use proper versioning and migration strategies
5. **Performance Bottlenecks**: Profile and optimize before shipping

### Future Enhancements

1. **Animation Libraries**: Consider Framer Motion for complex animations
2. **Virtual Scrolling**: For large lists of pills or inputs
3. **Internationalization**: Add i18n support for labels and messages
4. **Theming System**: Implement CSS custom properties for full theming
5. **Testing Suite**: Add comprehensive unit and integration tests

## 🎯 Conclusion

This guide demonstrates how to create production-ready custom React components with:

- ✅ Advanced animations and transitions
- ✅ Proper TypeScript integration
- ✅ Accessibility compliance
- ✅ Performance optimization
- ✅ Rich text editor integration
- ✅ Modern design patterns
- ✅ Comprehensive error handling

The floating label input with pill styling serves as an excellent example of combining multiple advanced React concepts into a cohesive, reusable component. Use this as a foundation for building your own custom components with confidence.

## 🛠️ Real-World Implementation Examples

### Complete Editor Setup

Here's a complete example of an editor with floating inputs:

```typescript
// Complete editor component
const RichTextEditor = () => {
  const editor = usePlateEditor({
    plugins: [
      ...EditorKit,
      ...FloatingInputKit,
    ],
    value: [
      {
        type: 'paragraph',
        children: [{ text: 'Start typing or use /input to add a floating input!' }]
      }
    ]
  })

  const [showSlashMenu, setShowSlashMenu] = React.useState(false)
  const [slashQuery, setSlashQuery] = React.useState('')

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === '/' && !event.shiftKey) {
      setShowSlashMenu(true)
      return
    }

    if (showSlashMenu) {
      if (event.key === 'Enter' && slashQuery === 'input') {
        Transforms.insertNodes(editor, {
          type: 'floatingInput',
          label: 'New Input',
          placeholder: 'Enter your text...',
          children: [{ text: '' }]
        })
        setShowSlashMenu(false)
        setSlashQuery('')
        event.preventDefault()
      } else if (event.key === 'Escape') {
        setShowSlashMenu(false)
        setSlashQuery('')
      } else if (event.key === 'Backspace') {
        setSlashQuery(prev => prev.slice(0, -1))
      } else if (event.key.length === 1) {
        setSlashQuery(prev => prev + event.key)
      }
    }
  }

  return (
    <div className="relative">
      <Toolbar editor={editor} />

      <Plate editor={editor}>
        <EditorContainer>
          <Editor onKeyDown={onKeyDown} />
        </EditorContainer>
      </Plate>

      {showSlashMenu && (
        <SlashMenu
          query={slashQuery}
          onSelect={(type) => {
            if (type === 'input') {
              Transforms.insertNodes(editor, {
                type: 'floatingInput',
                label: 'Input Label',
                children: [{ text: '' }]
              })
            }
            setShowSlashMenu(false)
            setSlashQuery('')
          }}
        />
      )}
    </div>
  )
}
```

### Form Integration

Using floating inputs in forms with validation:

```typescript
const ContactForm = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  })
  const [errors, setErrors] = React.useState({})

  const editor = usePlateEditor({
    plugins: EditorKit,
    value: [
      {
        type: 'floatingInput',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        children: [{ text: formData.name }]
      },
      {
        type: 'floatingInput',
        label: 'Email Address',
        placeholder: 'Enter your email',
        children: [{ text: formData.email }]
      },
      {
        type: 'floatingInput',
        label: 'Message',
        placeholder: 'Enter your message',
        inputType: 'textarea',
        children: [{ text: formData.message }]
      }
    ]
  })

  // Sync editor changes with form state
  const handleEditorChange = (value) => {
    const inputs = value.filter(node => node.type === 'floatingInput')
    const newFormData = {}

    inputs.forEach((input, index) => {
      const fieldName = ['name', 'email', 'message'][index]
      newFormData[fieldName] = input.children[0]?.text || ''
    })

    setFormData(newFormData)
  }

  const handleSubmit = () => {
    // Validation logic
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    // Update editor with errors
    Transforms.setNodes(editor, { error: newErrors.name }, {
      match: n => n.type === 'floatingInput' && n.label === 'Full Name'
    })
  }

  return (
    <Plate editor={editor} onChange={handleEditorChange}>
      <EditorContainer>
        <Editor />
      </EditorContainer>
    </Plate>
  )
}
```

## 🔧 Troubleshooting Common Issues

### Element Not Rendering

**Problem:** Custom element doesn't appear in the editor

**Solutions:**
```typescript
// 1. Check plugin registration
const plugins = [
  ...EditorKit,
  ...FloatingInputKit, // Ensure this is included
]

// 2. Verify element structure
const element = {
  type: 'floatingInput', // Must match plugin key
  children: [{ text: '' }] // Must have children
}

// 3. Check renderElement callback
const renderElement = useCallback((props) => {
  switch (props.element.type) {
    case 'floatingInput':
      return <FloatingInputElement {...props} />
    default:
      return <DefaultElement {...props} />
  }
}, [])
```

### Animation Issues

**Problem:** Label animation not working smoothly

**Solutions:**
```typescript
// 1. Ensure proper CSS transitions
className={cn(
  "transition-all duration-200 ease-out",
  // Add will-change for better performance
  "will-change-transform"
)}

// 2. Check transform origin
style={{
  transformOrigin: 'left center'
}}

// 3. Use layout effects for measurements
React.useLayoutEffect(() => {
  // Measure DOM elements here
}, [dependencies])
```

### State Synchronization Issues

**Problem:** Component state not syncing with editor content

**Solutions:**
```typescript
// Use editor operations instead of direct state changes
const updateElement = (property, value) => {
  Transforms.setNodes(editor, { [property]: value }, {
    match: n => n.type === 'floatingInput'
  })
}

// Use editor event handlers for state updates
const handleFocus = () => {
  // Update component state
  setIsFocused(true)

  // Update editor element
  Transforms.setNodes(editor, { focused: true })
}
```

### Performance Issues

**Problem:** Editor becomes slow with many custom elements

**Solutions:**
```typescript
// 1. Memoize element renderers
const FloatingInputElement = React.memo((props) => {
  // Component logic
})

// 2. Use stable references
const renderElement = useCallback((props) => {
  // Implementation
}, []) // Empty dependency array

// 3. Debounce expensive operations
const debouncedUpdate = useMemo(
  () => debounce((value) => setFormData(value), 300),
  []
)
```

## 📖 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Class Variance Authority](https://cva.style/)
- [Plate.js Documentation](https://platejs.org)
- [Radix UI](https://www.radix-ui.com) - For accessible component primitives
- [Slate.js Documentation](https://docs.slatejs.org) - For advanced Slate.js concepts
- [Framer Motion](https://www.framer.com/motion/) - For advanced animations</content>
</xai:function_call">Wrote contents to /Users/bry/editor/how-to-create-custom-components.md.
