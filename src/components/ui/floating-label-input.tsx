"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Pill } from "./pill"

interface FloatingLabelInputProps extends Omit<React.ComponentProps<"textarea">, "size"> {
  label?: string
  error?: string
  multiline?: boolean
  rows?: number
}

const FloatingLabelInput = React.forwardRef<HTMLTextAreaElement, FloatingLabelInputProps>(
  ({ className, label = "Label", error, id, multiline = false, rows = 3, ...props }, ref) => {
    const [hasValue, setHasValue] = React.useState(Boolean(props.value || props.defaultValue))
    const [isFocused, setIsFocused] = React.useState(false)
    const inputId = id || React.useId()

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
        <textarea
          id={inputId}
          rows={rows}
          className={cn(
            // Base textarea styles adapted from shadcn/ui
            "flex w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow,border-color] outline-none resize-y",
            "placeholder:text-transparent", // Hide placeholder to avoid conflict with label
            // Focus and validation states
            "focus:border-ring focus:ring-ring/50 focus:ring-[3px]",
            // Error state - RED BORDER for error state
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            // Disabled state
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            // Minimum height for multiline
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
            // Floating state - pill appears above input border
            shouldFloatLabel ? [
              "transform -translate-y-1/2 scale-90 origin-left",
              "top-0"
            ] : [
              // Non-floating state - position based on multiline
              multiline ? "top-3" : "top-1/2 -translate-y-1/2"
            ]
          )}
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
        {error && (
          <p className="mt-1 text-sm text-destructive">{error}</p>
        )}
      </div>
    )
  }
)

FloatingLabelInput.displayName = "FloatingLabelInput"

export { FloatingLabelInput, type FloatingLabelInputProps }
