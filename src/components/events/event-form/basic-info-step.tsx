"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import type { EventFormData } from "@/lib/types"

interface BasicInfoStepProps {
  formData: EventFormData
  updateFormData: (data: Partial<EventFormData>) => void
}

export function BasicInfoStep({ formData, updateFormData }: BasicInfoStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">
          Nombre del Evento <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          placeholder="Ej: Maratón de la Ciudad 2025"
          value={formData.name}
          onChange={(e) => updateFormData({ name: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Descripción <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Describe tu evento deportivo..."
          rows={5}
          value={formData.description}
          onChange={(e) => updateFormData({ description: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          Incluye detalles importantes sobre el evento, recorrido, premios, etc.
        </p>
      </div>

      <div className="space-y-2">
        <Label>
          Fecha del Evento <span className="text-destructive">*</span>
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !formData.eventDate && "text-muted-foreground",
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {formData.eventDate ? (
                format(formData.eventDate, "PPP", { locale: es })
              ) : (
                <span>Selecciona una fecha</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={formData.eventDate}
              onSelect={(date) => updateFormData({ eventDate: date })}
              disabled={(date) => date < new Date()}
              autoFocus
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
