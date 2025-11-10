import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface DataGridProps<T> {
  data: T[]
  renderItem: (item: T) => ReactNode
  keyExtractor: (item: T) => string
  columns?: {
    default?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
  gap?: number
  className?: string
}

export function DataGrid<T>({
  data,
  renderItem,
  keyExtractor,
  columns = { md: 2, lg: 3 },
  gap = 6,
  className,
}: DataGridProps<T>) {
  const gridClasses = cn(
    "grid",
    `gap-${gap}`,
    columns.default && `grid-cols-${columns.default}`,
    columns.sm && `sm:grid-cols-${columns.sm}`,
    columns.md && `md:grid-cols-${columns.md}`,
    columns.lg && `lg:grid-cols-${columns.lg}`,
    columns.xl && `xl:grid-cols-${columns.xl}`,
    className,
  )

  return (
    <div className={gridClasses}>
      {data.map((item) => (
        <div key={keyExtractor(item)}>{renderItem(item)}</div>
      ))}
    </div>
  )
}
