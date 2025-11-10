import { EventStatus } from "./types"

export const EVENT_STATUS_CONFIG = {
  [EventStatus.DRAFT]: {
    label: "Borrador",
    variant: "outline" as const,
    className: "bg-muted text-muted-foreground border-muted-foreground/20",
  },
  [EventStatus.PUBLISHED]: {
    label: "Publicado",
    variant: "outline" as const,
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  [EventStatus.REGISTRATION_OPEN]: {
    label: "Inscripciones Abiertas",
    variant: "outline" as const,
    className: "bg-green-50 text-green-700 border-green-200",
  },
  [EventStatus.REGISTRATION_CLOSED]: {
    label: "Inscripciones Cerradas",
    variant: "outline" as const,
    className: "bg-orange-50 text-orange-700 border-orange-200",
  },
  [EventStatus.COMPLETED]: {
    label: "Completado",
    variant: "outline" as const,
    className: "bg-gray-50 text-gray-700 border-gray-200",
  },
  [EventStatus.CANCELLED]: {
    label: "Cancelado",
    variant: "outline" as const,
    className: "bg-red-50 text-red-700 border-red-200",
  },
}

export const EVENT_FILTER_OPTIONS = [
  { value: "all", label: "Todos los estados" },
  { value: EventStatus.DRAFT, label: "Borrador" },
  { value: EventStatus.PUBLISHED, label: "Publicado" },
  { value: EventStatus.REGISTRATION_OPEN, label: "Inscripciones Abiertas" },
  { value: EventStatus.REGISTRATION_CLOSED, label: "Inscripciones Cerradas" },
  { value: EventStatus.COMPLETED, label: "Completado" },
  { value: EventStatus.CANCELLED, label: "Cancelado" },
]

export const EVENT_TABLE_COLUMNS = [
  { header: "Nombre" },
  { header: "Ubicación" },
  { header: "Fecha" },
  { header: "Distancia" },
  { header: "Precio" },
  { header: "Lugares" },
  { header: "Estado" },
  { header: "Acciones", className: "text-right" },
]
