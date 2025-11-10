// Enums
export enum EventStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  REGISTRATION_OPEN = "REGISTRATION_OPEN",
  REGISTRATION_CLOSED = "REGISTRATION_CLOSED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum RaceType {
  ROAD_RACE = "ROAD_RACE",
  TRAIL_RUNNING = "TRAIL_RUNNING",
  MARATHON = "MARATHON",
  HALF_MARATHON = "HALF_MARATHON",
  ULTRAMARATHON = "ULTRAMARATHON",
  FIVE_K = "FIVE_K",
  TEN_K = "TEN_K",
}

export enum DistanceUnit {
  KILOMETERS = "KILOMETERS",
  MILES = "MILES",
}

// DTOs
export interface LocationDto {
  place: string
  city: string
  country: string
  latitude: number
  longitude: number
  fullAddress: string
}

export interface RegistrationPeriodDto {
  start: string // ISO DateTime
  end: string // ISO DateTime
}

export interface OrganizerDto {
  id: string // UUID
  email: string
}

export interface EventResponse {
  id: string // UUID
  name: string
  description: string
  eventDate: string // ISO DateTime
  location: LocationDto
  raceType: string
  Distance: string // Note: with capital D as per backend
  price: number
  registrationPeriod: RegistrationPeriodDto
  maxParticipants: number
  registeredParticipants: number
  registrationsAvailable: number
  status: EventStatus
  canRegister: boolean
  organizer: OrganizerDto
  createdAt: string // ISO DateTime
}

export interface EventSummaryResponse {
  id: string // UUID
  name: string
  eventDate: string // ISO DateTime
  location: string // fullAddress simplified
  distance: string // formatted with unit
  price: number
  registrationsAvailable: number
  status: EventStatus
  canRegister: boolean
}

export interface CreateEventRequest {
  name: string
  description?: string
  eventDate: string // ISO DateTime
  place: string
  city?: string
  country?: string
  latitude?: number
  longitude?: number
  raceType: RaceType
  distance: number
  distanceUnit: DistanceUnit
  price: number
  registrationStartDate: string // ISO DateTime
  registrationEndDate: string // ISO DateTime
  maxParticipants: number
}

// Form data for multi-step form
export interface EventFormData {
  // Step 1: Basic Info
  name: string
  description: string
  eventDate: Date | undefined

  // Step 2: Location
  place: string
  city: string
  country: string
  latitude: number
  longitude: number

  // Step 3: Race Details
  raceType: RaceType | ""
  distance: number
  distanceUnit: DistanceUnit

  // Step 4: Registration
  price: number
  registrationStartDate: Date | undefined
  registrationEndDate: Date | undefined
  maxParticipants: number
}
