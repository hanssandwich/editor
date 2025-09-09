"use client"

import * as React from "react"
import { Pill, PillGroup } from "@/components/ui/pill"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, CheckCircle, AlertCircle, Info, TrendingUp, TrendingDown } from "lucide-react"

export default function PillDemo() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Pill Component Demo</h1>
          <p className="text-muted-foreground">
            Beautiful pill components inspired by Kibo UI design
          </p>
        </div>

        {/* Basic Pills */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Basic Variants</h2>
          <div className="flex flex-wrap gap-3">
            <Pill variant="default">Default</Pill>
            <Pill variant="success">Success</Pill>
            <Pill variant="error">Error</Pill>
            <Pill variant="warning">Warning</Pill>
            <Pill variant="info">Info</Pill>
            <Pill variant="ghost">Ghost</Pill>
            <Pill variant="outline">Outline</Pill>
          </div>
        </div>

        {/* Sizes */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Sizes</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Pill size="sm">Small</Pill>
            <Pill size="default">Default</Pill>
            <Pill size="lg">Large</Pill>
          </div>
        </div>

        {/* With Icons */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">With Icons</h2>
          <div className="flex flex-wrap gap-3">
            <Pill icon={User}>With User Icon</Pill>
            <Pill icon={CheckCircle} variant="success">Success</Pill>
            <Pill icon={AlertCircle} variant="error">Error</Pill>
            <Pill icon={Info} variant="info">Info</Pill>
          </div>
        </div>

        {/* With Avatars */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">With Avatars</h2>
          <div className="flex flex-wrap gap-3">
            <Pill
              avatar={{ src: "", fallback: "JD", alt: "John Doe" }}
            >
              John Doe
            </Pill>
            <Pill
              avatar={{ src: "", fallback: "AS", alt: "Alice Smith" }}
            >
              Alice Smith
            </Pill>
            <Pill
              avatar={{ src: "", fallback: "MB", alt: "Mike Brown" }}
            >
              Mike Brown
            </Pill>
          </div>
        </div>

        {/* Delta Indicators */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Delta Indicators</h2>
          <div className="flex flex-wrap gap-3">
            <Pill delta={{ value: 10, type: 'increase' }}>Up 10%</Pill>
            <Pill delta={{ value: 5, type: 'decrease' }}>Down 5%</Pill>
            <Pill delta={{ value: 0, type: 'neutral' }}>No change</Pill>
          </div>
        </div>

        {/* Pulse Animation */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Pulse Animation</h2>
          <div className="flex flex-wrap gap-3">
            <Pill pulse variant="success">Active</Pill>
            <Pill pulse variant="error">Error</Pill>
            <Pill pulse variant="warning">Warning</Pill>
          </div>
        </div>

        {/* Dismissible Pills */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Dismissible Pills</h2>
          <div className="flex flex-wrap gap-3">
            <Pill dismissible onDismiss={() => console.log('Dismissed!')}>
              Dismissible
            </Pill>
            <Pill variant="success" dismissible onDismiss={() => console.log('Success dismissed!')}>
              Success Pill
            </Pill>
          </div>
        </div>

        {/* Avatar Groups */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Avatar Groups</h2>
          <div className="space-y-4">
            <PillGroup max={3}>
              <Pill avatar={{ fallback: "JD" }}>John Doe</Pill>
              <Pill avatar={{ fallback: "AS" }}>Alice Smith</Pill>
              <Pill avatar={{ fallback: "MB" }}>Mike Brown</Pill>
              <Pill avatar={{ fallback: "SJ" }}>Sarah Johnson</Pill>
              <Pill avatar={{ fallback: "RW" }}>Robert Wilson</Pill>
            </PillGroup>
          </div>
        </div>

        {/* Status Examples */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Status Examples</h2>
          <div className="flex flex-wrap gap-3">
            <Pill variant="success" icon={CheckCircle}>Approved</Pill>
            <Pill variant="error" icon={AlertCircle}>Rejected</Pill>
            <Pill variant="warning">Pending</Pill>
            <Pill variant="info" icon={Info}>In Review</Pill>
            <Pill variant="default">Draft</Pill>
          </div>
        </div>

        {/* Complex Example */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Complex Example</h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Pill
                avatar={{ fallback: "HB" }}
                variant="success"
                delta={{ value: 25, type: 'increase' }}
              >
                Hayden Bleasel
              </Pill>
              <Pill
                avatar={{ fallback: "AI" }}
                variant="info"
                icon={TrendingUp}
              >
                Active User
              </Pill>
            </div>
            <PillGroup max={5}>
              <Pill avatar={{ fallback: "H" }} variant="success">#kibo-ui</Pill>
              <Pill avatar={{ fallback: "A" }} variant="error">Error</Pill>
              <Pill avatar={{ fallback: "U" }} variant="warning">Up 10%</Pill>
              <Pill avatar={{ fallback: "P" }} variant="info">17 users</Pill>
              <Pill avatar={{ fallback: "S" }} variant="default">Active</Pill>
              <Pill avatar={{ fallback: "T" }} variant="success">Passed</Pill>
            </PillGroup>
          </div>
        </div>
      </div>
    </div>
  )
}
