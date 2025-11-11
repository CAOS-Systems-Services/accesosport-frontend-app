import Link from "next/link";
import { Calendar, Users, TrendingUp, Clock, MapPin, Plus } from "lucide-react";

import { EventStatus } from "@/lib/types";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

// Mock data - in production this would come from API
const stats = [
  {
    title: "Total Eventos",
    value: "12",
    description: "+2 este mes",
    icon: Calendar,
    trend: "up",
  },
  {
    title: "Participantes Totales",
    value: "1,234",
    description: "+180 este mes",
    icon: Users,
    trend: "up",
  },
  {
    title: "Eventos Activos",
    value: "5",
    description: "Con inscripciones abiertas",
    icon: TrendingUp,
    trend: "neutral",
  },
  {
    title: "Próximos Eventos",
    value: "3",
    description: "En los próximos 30 días",
    icon: Clock,
    trend: "neutral",
  },
]

const recentEvents = [
  {
    id: "1",
    name: "Maratón de la Ciudad 2025",
    eventDate: "2025-03-15T09:00:00Z",
    location: "Ciudad de México, México",
    distance: "42.2 km",
    registrationsAvailable: 150,
    status: EventStatus.REGISTRATION_OPEN,
  },
  {
    id: "2",
    name: "Trail Running Sierra Norte",
    eventDate: "2025-04-20T08:00:00Z",
    location: "Oaxaca, México",
    distance: "21 km",
    registrationsAvailable: 45,
    status: EventStatus.REGISTRATION_OPEN,
  },
  {
    id: "3",
    name: "Carrera 10K Primavera",
    eventDate: "2025-05-10T07:30:00Z",
    location: "Guadalajara, México",
    distance: "10 km",
    registrationsAvailable: 200,
    status: EventStatus.PUBLISHED,
  },
]

const getStatusBadge = (status: EventStatus) => {
  const styles = {
    [EventStatus.DRAFT]: "bg-muted text-muted-foreground",
    [EventStatus.PUBLISHED]: "bg-blue-100 text-blue-700",
    [EventStatus.REGISTRATION_OPEN]: "bg-green-100 text-green-700",
    [EventStatus.REGISTRATION_CLOSED]: "bg-orange-100 text-orange-700",
    [EventStatus.COMPLETED]: "bg-gray-100 text-gray-700",
    [EventStatus.CANCELLED]: "bg-red-100 text-red-700",
  }

  const labels = {
    [EventStatus.DRAFT]: "Borrador",
    [EventStatus.PUBLISHED]: "Publicado",
    [EventStatus.REGISTRATION_OPEN]: "Inscripciones Abiertas",
    [EventStatus.REGISTRATION_CLOSED]: "Inscripciones Cerradas",
    [EventStatus.COMPLETED]: "Completado",
    [EventStatus.CANCELLED]: "Cancelado",
  }

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
          <p className="text-muted-foreground">Bienvenido a tu panel de administración de eventos</p>
        </div>
        <Button asChild size="lg">
          <Link href="/events/create">
            <Plus className="mr-2 h-5 w-5" />
            Crear Evento
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Eventos Recientes</CardTitle>
              <CardDescription>Tus últimos eventos creados</CardDescription>
            </div>
            <Button variant="outline" asChild>
              <Link href="/events">Ver Todos</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-accent"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{event.name}</h3>
                    {getStatusBadge(event.status)}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(event.eventDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {event.registrationsAvailable} lugares disponibles
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/events/${event.id}`}>Ver Detalles</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="transition-colors hover:bg-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Crear Evento
            </CardTitle>
            <CardDescription>Organiza un nuevo evento deportivo</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/events/create">Comenzar</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:bg-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Mis Eventos
            </CardTitle>
            <CardDescription>Ver y gestionar todos tus eventos</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <Link href="/events">Ver Eventos</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:bg-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Participantes
            </CardTitle>
            <CardDescription>Gestionar inscripciones y participantes</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <Link href="/events">Ver Participantes</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
