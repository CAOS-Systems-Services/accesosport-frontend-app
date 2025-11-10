'use client';

import { useState } from 'react';

import Link from 'next/link';
import { Plus, Calendar, MapPin, Users } from 'lucide-react';

import { EventStatus, type EventSummaryResponse } from '@/lib/types';
import {
  EVENT_STATUS_CONFIG,
  EVENT_FILTER_OPTIONS,
  EVENT_TABLE_COLUMNS,
} from '@/lib/event-config';

import { Button } from '@/components/ui/button';
import { TableCell } from '@/components/ui/table';
import { DataGrid } from '@/components/common/data-grid';
import { DataTable } from '@/components/common/data-table';
import { EventCard } from '@/components/events/event-card';
import { ViewToggle } from '@/components/common/view-toggle';
import { EmptyState } from '@/components/common/empty-state';
import { DataFilters } from '@/components/common/data-filters';
import { StatusBadge } from '@/components/common/status-badge';

// Mock data - in production this would come from API
const mockEvents: EventSummaryResponse[] = [
  {
    id: '1',
    name: 'Maratón de la Ciudad 2025',
    eventDate: '2025-03-15T09:00:00Z',
    location: 'Ciudad de México, México',
    distance: '42.2 km',
    price: 850,
    registrationsAvailable: 150,
    status: EventStatus.REGISTRATION_OPEN,
    canRegister: true,
  },
  {
    id: '2',
    name: 'Trail Running Sierra Norte',
    eventDate: '2025-04-20T08:00:00Z',
    location: 'Oaxaca, México',
    distance: '21 km',
    price: 650,
    registrationsAvailable: 45,
    status: EventStatus.REGISTRATION_OPEN,
    canRegister: true,
  },
  {
    id: '3',
    name: 'Carrera 10K Primavera',
    eventDate: '2025-05-10T07:30:00Z',
    location: 'Guadalajara, México',
    distance: '10 km',
    price: 350,
    registrationsAvailable: 200,
    status: EventStatus.PUBLISHED,
    canRegister: false,
  },
  {
    id: '4',
    name: 'Ultra Trail Montañas',
    eventDate: '2025-06-05T06:00:00Z',
    location: 'Monterrey, México',
    distance: '50 km',
    price: 1200,
    registrationsAvailable: 0,
    status: EventStatus.REGISTRATION_CLOSED,
    canRegister: false,
  },
  {
    id: '5',
    name: '5K Nocturna',
    eventDate: '2025-02-28T19:00:00Z',
    location: 'Puebla, México',
    distance: '5 km',
    price: 250,
    registrationsAvailable: 300,
    status: EventStatus.REGISTRATION_OPEN,
    canRegister: true,
  },
  {
    id: '6',
    name: 'Media Maratón Costera',
    eventDate: '2025-01-15T08:00:00Z',
    location: 'Cancún, México',
    distance: '21.1 km',
    price: 700,
    registrationsAvailable: 0,
    status: EventStatus.COMPLETED,
    canRegister: false,
  },
];

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(price);
};

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredEvents = mockEvents.filter((event) => {
    const matchesSearch =
      event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || event.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const hasFilters = searchQuery !== '' || statusFilter !== 'all';

  const renderTableRow = (event: EventSummaryResponse) => (
    <>
      <TableCell className="font-medium">{event.name}</TableCell>
      <TableCell>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {event.location}
        </div>
      </TableCell>
      <TableCell className="text-sm">{formatDate(event.eventDate)}</TableCell>
      <TableCell className="text-sm">{event.distance}</TableCell>
      <TableCell className="text-sm">{formatPrice(event.price)}</TableCell>
      <TableCell>
        <div className="flex items-center gap-1 text-sm">
          <Users className="h-3 w-3" />
          {event.registrationsAvailable}
        </div>
      </TableCell>
      <TableCell>
        <StatusBadge status={event.status} config={EVENT_STATUS_CONFIG} />
      </TableCell>
      <TableCell className="text-right">
        <Button asChild variant="ghost" size="sm">
          <Link href={`/events/${event.id}`}>Ver Detalles</Link>
        </Button>
      </TableCell>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">
            Mis Eventos
          </h1>
          <p className="text-muted-foreground">
            Gestiona todos tus eventos deportivos
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ViewToggle
            value={viewMode}
            onValueChange={(value) => setViewMode(value as 'grid' | 'table')}
          />
          <Button asChild size="lg">
            <Link href="/events/create">
              <Plus className="mr-2 h-5 w-5" />
              Crear Evento
            </Link>
          </Button>
        </div>
      </div>

      <DataFilters
        searchValue={searchQuery}
        searchPlaceholder="Buscar por nombre o ubicación..."
        selectValue={statusFilter}
        selectPlaceholder="Filtrar por estado"
        selectOptions={EVENT_FILTER_OPTIONS}
        onSearchChange={setSearchQuery}
        onSelectChange={setStatusFilter}
      />

      {/* Events Display */}
      {filteredEvents.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={hasFilters ? 'No se encontraron eventos' : 'No hay eventos'}
          description={
            hasFilters
              ? 'Intenta ajustar los filtros para encontrar lo que buscas.'
              : 'Comienza creando tu primer evento deportivo.'
          }
          action={
            !hasFilters
              ? {
                  label: 'Crear Evento',
                  onClick: () => (window.location.href = '/events/create'),
                }
              : undefined
          }
        />
      ) : viewMode === 'table' ? (
        <DataTable
          columns={EVENT_TABLE_COLUMNS}
          data={filteredEvents}
          renderRow={renderTableRow}
          keyExtractor={(event) => event.id}
        />
      ) : (
        <DataGrid
          data={filteredEvents}
          renderItem={(event) => (
            <EventCard
              event={event}
              formatDate={formatDate}
              formatPrice={formatPrice}
            />
          )}
          keyExtractor={(event) => event.id}
        />
      )}

      {/* Results count */}
      {filteredEvents.length > 0 && (
        <p className="text-center text-sm text-muted-foreground">
          Mostrando {filteredEvents.length} de {mockEvents.length} eventos
        </p>
      )}
    </div>
  );
}
