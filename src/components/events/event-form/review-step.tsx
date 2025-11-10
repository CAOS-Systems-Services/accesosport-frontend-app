"use client"

import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Trophy, Users, DollarSign } from "lucide-react"
import { type EventFormData, RaceType, DistanceUnit } from "@/lib/types"

interface ReviewStepProps {
  formData: EventFormData
}

const raceTypeLabels = {
  [RaceType.ROAD_RACE]: "Carrera de Ruta",
  [RaceType.TRAIL_RUNNING]: "Trail Running",
  [RaceType.MARATHON]: "Maratón",
  [RaceType.HALF_MARATHON]: "Medio Maratón",
  [RaceType.ULTRAMARATHON]: "Ultramaratón",
  [RaceType.FIVE_K]: "5K",
  [RaceType.TEN_K]: "10K",
}

export function ReviewStep({ formData }: ReviewStepProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price)
  }

  const distanceUnit = formData.distanceUnit === DistanceUnit.KILOMETERS ? "km" : "mi"

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          Revisa la información de tu evento antes de crearlo. Podrás editarla después si es necesario.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información Básica</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">{formData.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{formData.description}</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{formData.eventDate ? format(formData.eventDate, "PPP", { locale: es }) : "No especificada"}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ubicación</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
            <div className="text-sm">
              <p className="font-medium">{formData.place}</p>
              <p className="text-muted-foreground">
                {formData.city}, {formData.country}
              </p>
              {(formData.latitude !== 0 || formData.longitude !== 0) && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Coordenadas: {formData.latitude}, {formData.longitude}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detalles de Carrera</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Trophy className="h-4 w-4 text-muted-foreground" />
            <span>{formData.raceType ? raceTypeLabels[formData.raceType as RaceType] : "No especificado"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Distancia:</span>
            <span className="font-medium">
              {formData.distance} {distanceUnit}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inscripción</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span>{formatPrice(formData.price)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{formData.maxParticipants} participantes máximo</span>
          </div>
          <div className="text-sm">
            <p className="text-muted-foreground">Periodo de inscripción:</p>
            <p className="font-medium">
              {formData.registrationStartDate
                ? format(formData.registrationStartDate, "PPP", { locale: es })
                : "No especificada"}{" "}
              -{" "}
              {formData.registrationEndDate
                ? format(formData.registrationEndDate, "PPP", { locale: es })
                : "No especificada"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
