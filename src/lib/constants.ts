import { RaceType, DistanceUnit } from "./types"

export const RACE_TYPE_LABELS: Record<RaceType, string> = {
  [RaceType.ROAD_RACE]: "Carrera en ruta",
  [RaceType.TRAIL_RUNNING]: "Trail running",
  [RaceType.MARATHON]: "Maratón",
  [RaceType.HALF_MARATHON]: "Medio maratón",
  [RaceType.ULTRAMARATHON]: "Ultramaratón",
  [RaceType.FIVE_K]: "5K",
  [RaceType.TEN_K]: "10K",
}

export const DISTANCE_UNIT_LABELS: Record<DistanceUnit, string> = {
  [DistanceUnit.KILOMETERS]: "KM",
  [DistanceUnit.MILES]: "MILES",
}

export const STATUS_COLORS = {
  DRAFT: "bg-gray-500",
  PUBLISHED: "bg-blue-500",
  REGISTRATION_OPEN: "bg-green-500",
  REGISTRATION_CLOSED: "bg-orange-500",
  COMPLETED: "bg-purple-500",
  CANCELLED: "bg-red-500",
}

export const STATUS_LABELS = {
  DRAFT: "Borrador",
  PUBLISHED: "Publicado",
  REGISTRATION_OPEN: "Inscripción Abierta",
  REGISTRATION_CLOSED: "Inscripción Cerrada",
  COMPLETED: "Completado",
  CANCELLED: "Cancelado",
}

export const COUNTRIES = [
  "Argentina",
  "Bolivia",
  "Brasil",
  "Chile",
  "Colombia",
  "Costa Rica",
  "Cuba",
  "Ecuador",
  "El Salvador",
  "España",
  "Guatemala",
  "Honduras",
  "México",
  "Nicaragua",
  "Panamá",
  "Paraguay",
  "Perú",
  "Puerto Rico",
  "República Dominicana",
  "Uruguay",
  "Venezuela",
]
