import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusConfig {
  label: string
  variant?: "default" | "secondary" | "destructive" | "outline"
  className?: string
}

interface StatusBadgeProps {
  status: string
  config: Record<string, StatusConfig>
  className?: string
}

export function StatusBadge({ status, config, className }: StatusBadgeProps) {
  const statusConfig = config[status]

  if (!statusConfig) {
    return null
  }

  return (
    <Badge variant={statusConfig.variant || "outline"} className={cn(statusConfig.className, className)}>
      {statusConfig.label}
    </Badge>
  )
}
