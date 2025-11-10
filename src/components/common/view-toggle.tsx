"use client"

import type React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LayoutGrid, List } from "lucide-react"

interface ViewToggleProps {
  value: string
  onValueChange: (value: string) => void
  options?: Array<{
    value: string
    icon: React.ReactNode
    label: string
  }>
}

export function ViewToggle({ value, onValueChange, options }: ViewToggleProps) {
  const defaultOptions = [
    {
      value: "grid",
      icon: <LayoutGrid className="h-4 w-4" />,
      label: "Vista de tarjetas",
    },
    {
      value: "table",
      icon: <List className="h-4 w-4" />,
      label: "Vista de tabla",
    },
  ]

  const items = options || defaultOptions

  return (
    <ToggleGroup type="single" value={value} onValueChange={onValueChange} variant="outline">
      {items.map((item) => (
        <ToggleGroupItem key={item.value} value={item.value} aria-label={item.label}>
          {item.icon}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
