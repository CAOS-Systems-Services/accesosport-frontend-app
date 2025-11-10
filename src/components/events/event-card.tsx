import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MapPin, Users } from 'lucide-react';
import { EVENT_STATUS_CONFIG } from '@/lib/event-config';
import type { EventSummaryResponse } from '@/lib/types';
import { StatusBadge } from '../common/status-badge';

interface EventCardProps {
  event: EventSummaryResponse;
  formatDate: (date: string) => string;
  formatPrice: (price: number) => string;
}

export function EventCard({ event, formatDate, formatPrice }: EventCardProps) {
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-2 text-balance">
            {event.name}
          </CardTitle>
          <StatusBadge status={event.status} config={EVENT_STATUS_CONFIG} />
        </div>
        <CardDescription className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {event.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Fecha:</span>
            <span className="font-medium">{formatDate(event.eventDate)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Distancia:</span>
            <span className="font-medium">{event.distance}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Precio:</span>
            <span className="font-medium">{formatPrice(event.price)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Lugares:</span>
            <span className="flex items-center gap-1 font-medium">
              <Users className="h-3 w-3" />
              {event.registrationsAvailable}
            </span>
          </div>
        </div>
        <Button asChild className="w-full bg-transparent" variant="outline">
          <Link href={`/events/${event.id}`}>Ver Detalles</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
