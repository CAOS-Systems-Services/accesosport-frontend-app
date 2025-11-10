"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import type { EventFormData } from "@/lib/types"

interface LocationStepProps {
  formData: EventFormData
  updateFormData: (data: Partial<EventFormData>) => void
}

export function LocationStep({ formData, updateFormData }: LocationStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="place">
          Lugar <span className="text-destructive">*</span>
        </Label>
        <Input
          id="place"
          placeholder="Ej: Parque Central"
          value={formData.place}
          onChange={(e) => updateFormData({ place: e.target.value })}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="city">
            Ciudad <span className="text-destructive">*</span>
          </Label>
          <Input
            id="city"
            placeholder="Ej: Ciudad de México"
            value={formData.city}
            onChange={(e) => updateFormData({ city: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">
            País <span className="text-destructive">*</span>
          </Label>
          <Input
            id="country"
            placeholder="Ej: México"
            value={formData.country}
            onChange={(e) => updateFormData({ country: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="latitude">Latitud (opcional)</Label>
          <Input
            id="latitude"
            type="number"
            step="0.000001"
            placeholder="19.432608"
            value={formData.latitude || ""}
            onChange={(e) => updateFormData({ latitude: Number.parseFloat(e.target.value) || 0 })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="longitude">Longitud (opcional)</Label>
          <Input
            id="longitude"
            type="number"
            step="0.000001"
            placeholder="-99.133209"
            value={formData.longitude || ""}
            onChange={(e) => updateFormData({ longitude: Number.parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Las coordenadas GPS son opcionales pero ayudan a los participantes a encontrar el evento.
      </p>
    </div>
  )
}
