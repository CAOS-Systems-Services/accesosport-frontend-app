'use client';

import { use, useState } from 'react';

import Link from 'next/link';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Trophy,
  Clock,
  Edit,
  Trash2,
  ChevronLeft,
  Download,
  Mail,
  MoreVertical,
  XCircle,
} from 'lucide-react';

import { EventStatus, type EventResponse } from '@/lib/types';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SendEmailModal } from '@/components/events/modals/send-email-modal';
import { DeleteEventModal } from '@/components/events/modals/delete-event-modal';
import { CancelEventModal } from '@/components/events/modals/cancel-event-modal';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const mockEvent: EventResponse = {
  id: '1',
  name: 'Maratón de la Ciudad 2025',
  description:
    'Únete a nosotros en la edición 2025 del Maratón de la Ciudad, un evento que reúne a corredores de todo el país. Disfruta de un recorrido espectacular por los principales puntos turísticos de la ciudad, con estaciones de hidratación cada 5km, servicio médico completo y una gran fiesta de llegada. ¡No te lo pierdas!',
  eventDate: '2025-03-15T09:00:00Z',
  location: {
    place: 'Parque Central',
    city: 'Ciudad de México',
    country: 'México',
    latitude: 19.432608,
    longitude: -99.133209,
    fullAddress: 'Parque Central, Ciudad de México, México',
  },
  raceType: 'MARATHON',
  Distance: '42.2 km',
  price: 850,
  registrationPeriod: {
    start: '2025-01-01T00:00:00Z',
    end: '2025-03-10T23:59:59Z',
  },
  maxParticipants: 500,
  registeredParticipants: 350,
  registrationsAvailable: 150,
  status: EventStatus.REGISTRATION_OPEN,
  canRegister: true,
  organizer: {
    id: 'org-1',
    email: 'organizador@example.com',
  },
  createdAt: '2024-12-01T10:00:00Z',
};

const getStatusBadge = (status: EventStatus) => {
  const variants = {
    [EventStatus.DRAFT]: 'secondary' as const,
    [EventStatus.PUBLISHED]: 'default' as const,
    [EventStatus.REGISTRATION_OPEN]: 'default' as const,
    [EventStatus.REGISTRATION_CLOSED]: 'secondary' as const,
    [EventStatus.COMPLETED]: 'secondary' as const,
    [EventStatus.CANCELLED]: 'destructive' as const,
  };

  const labels = {
    [EventStatus.DRAFT]: 'Borrador',
    [EventStatus.PUBLISHED]: 'Publicado',
    [EventStatus.REGISTRATION_OPEN]: 'Inscripciones Abiertas',
    [EventStatus.REGISTRATION_CLOSED]: 'Inscripciones Cerradas',
    [EventStatus.COMPLETED]: 'Completado',
    [EventStatus.CANCELLED]: 'Cancelado',
  };

  return (
    <Badge variant={variants[status]} className="text-xs">
      {labels[status]}
    </Badge>
  );
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, "PPP 'a las' p", { locale: es });
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(price);
};

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const event = mockEvent;

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  const registrationPercentage =
    (event.registeredParticipants / event.maxParticipants) * 100;

  const handleDelete = () => {
    console.log('Deleting event:', id);
    toast.success('Evento eliminado', {
      description: 'El evento ha sido eliminado exitosamente',
    });
    router.push('/events');
  };

  const handleCancel = () => {
    console.log('Cancelling event:', id);
    toast.success('Evento cancelado', {
      description:
        'El evento ha sido cancelado y los participantes serán notificados',
    });
    setCancelModalOpen(false);
  };

  const handleDownloadReport = () => {
    toast('Descargando reporte', {
      description: 'El reporte se está generando...',
    });
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild>
        <Link href="/events">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Volver a Eventos
        </Link>
      </Button>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-balance">
              {event.name}
            </h1>
            {getStatusBadge(event.status)}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(event.eventDate)}
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {event.location.fullAddress}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/events/${id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEmailModalOpen(true)}>
                <Mail className="mr-2 h-4 w-4" />
                Enviar Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDownloadReport}>
                <Download className="mr-2 h-4 w-4" />
                Descargar Reporte
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setCancelModalOpen(true)}>
                <XCircle className="mr-2 h-4 w-4" />
                Cancelar Evento
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setDeleteModalOpen(true)}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar Evento
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Descripción del Evento</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {event.description}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detalles del Evento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Trophy className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Tipo de Carrera</p>
                    <p className="text-sm text-muted-foreground">
                      {event.raceType}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Distancia</p>
                    <p className="text-sm text-muted-foreground">
                      {event.Distance}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <DollarSign className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Precio</p>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(event.price)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Capacidad</p>
                    <p className="text-sm text-muted-foreground">
                      {event.maxParticipants} participantes
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium">Ubicación Completa</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {event.location.place}
                </p>
                <p className="text-sm text-muted-foreground">
                  {event.location.city}, {event.location.country}
                </p>
                {event.location.latitude !== 0 &&
                  event.location.longitude !== 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Coordenadas: {event.location.latitude},{' '}
                      {event.location.longitude}
                    </p>
                  )}
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium">Periodo de Inscripción</p>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>
                    {formatDate(event.registrationPeriod.start)} -{' '}
                    {formatDate(event.registrationPeriod.end)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Participantes</CardTitle>
                  <CardDescription>
                    {event.registeredParticipants} de {event.maxParticipants}{' '}
                    inscritos
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadReport}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Exportar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Progreso de inscripciones
                    </span>
                    <span className="font-medium">
                      {Math.round(registrationPercentage)}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${registrationPercentage}%` }}
                    />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  La lista completa de participantes estará disponible
                  próximamente.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Estadísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Inscritos
                  </span>
                  <span className="text-2xl font-bold">
                    {event.registeredParticipants}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Disponibles
                  </span>
                  <span className="text-2xl font-bold">
                    {event.registrationsAvailable}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="text-2xl font-bold">
                    {event.maxParticipants}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                className="w-full bg-transparent"
                variant="outline"
                onClick={() => setEmailModalOpen(true)}
              >
                <Mail className="mr-2 h-4 w-4" />
                Enviar Email a Participantes
              </Button>
              <Button
                className="w-full bg-transparent"
                variant="outline"
                onClick={handleDownloadReport}
              >
                <Download className="mr-2 h-4 w-4" />
                Descargar Reporte
              </Button>
              <Button
                className="w-full bg-transparent"
                variant="outline"
                asChild
              >
                <Link href={`/events/${id}/edit`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar Evento
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Información del Organizador</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-sm font-medium">{event.organizer.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Creado el</p>
                <p className="text-sm font-medium">
                  {formatDate(event.createdAt)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <DeleteEventModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        eventName={event.name}
        onConfirm={handleDelete}
      />
      <CancelEventModal
        open={cancelModalOpen}
        onOpenChange={setCancelModalOpen}
        eventName={event.name}
        onConfirm={handleCancel}
      />
      <SendEmailModal
        open={emailModalOpen}
        onOpenChange={setEmailModalOpen}
        eventName={event.name}
        participantCount={event.registeredParticipants}
      />
    </div>
  );
}
