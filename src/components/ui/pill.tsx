"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ChevronUp, ChevronDown, X, LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"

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

const Pill = React.forwardRef<HTMLDivElement, PillProps>(
  ({
    className,
    variant,
    size,
    pulse,
    children,
    icon: Icon,
    avatar,
    delta,
    dismissible,
    onDismiss,
    ...props
  }, ref) => {
    const renderDelta = () => {
      if (!delta) return null

      const { value, type } = delta
      const DeltaIcon = type === 'increase' ? ChevronUp : type === 'decrease' ? ChevronDown : null

      return (
        <span className={cn(
          "flex items-center gap-0.5 text-xs font-medium",
          type === 'increase' && "text-green-600 dark:text-green-400",
          type === 'decrease' && "text-red-600 dark:text-red-400",
          type === 'neutral' && "text-muted-foreground"
        )}>
          {DeltaIcon && <DeltaIcon className="h-3 w-3" />}
          {Math.abs(value)}%
        </span>
      )
    }

    const renderIcon = () => {
      if (!Icon) return null

      if (React.isValidElement(Icon)) {
        return Icon
      }

      if (typeof Icon === 'function') {
        return <Icon className="h-4 w-4 shrink-0" />
      }

      return null
    }

    const renderAvatar = () => {
      if (!avatar) return null

      return (
        <Avatar className="h-5 w-5 shrink-0">
          {avatar.src && <AvatarImage src={avatar.src} alt={avatar.alt} />}
          <AvatarFallback className="text-xs">
            {avatar.fallback || "?"}
          </AvatarFallback>
        </Avatar>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(pillVariants({ variant, size, pulse }), className)}
        {...props}
      >
        {renderAvatar()}
        {renderIcon()}
        <span className="truncate">{children}</span>
        {renderDelta()}
        {dismissible && (
          <Button
            variant="ghost"
            size="sm"
            className="h-auto p-0 hover:bg-transparent"
            onClick={onDismiss}
          >
            <X className="h-3 w-3 shrink-0" />
          </Button>
        )}
      </div>
    )
  }
)

Pill.displayName = "Pill"

// Pill Group component for avatar groups
interface PillGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  max?: number
  size?: "sm" | "default" | "lg"
}

const PillGroup = React.forwardRef<HTMLDivElement, PillGroupProps>(
  ({ className, children, max = 3, size = "default", ...props }, ref) => {
    const childArray = React.Children.toArray(children)
    const visibleChildren = childArray.slice(0, max)
    const remainingCount = childArray.length - max

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-1", className)}
        {...props}
      >
        {visibleChildren.map((child, index) => (
          <div
            key={index}
            className={cn(
              index > 0 && "-ml-1",
              size === "sm" && "z-10",
              size === "default" && "z-10",
              size === "lg" && "z-10"
            )}
          >
            {child}
          </div>
        ))}
        {remainingCount > 0 && (
          <Pill size={size} variant="outline">
            +{remainingCount}
          </Pill>
        )}
      </div>
    )
  }
)

PillGroup.displayName = "PillGroup"

export { Pill, PillGroup, pillVariants, type PillProps, type PillGroupProps }
