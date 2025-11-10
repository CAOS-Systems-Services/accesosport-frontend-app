'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { EventFormData } from '@/lib/types';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface RegistrationStepProps {
  formData: EventFormData;
  updateFormData: (data: Partial<EventFormData>) => void;
}

export function RegistrationStep({
  formData,
  updateFormData,
}: RegistrationStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="price">
          Precio de Inscripción (MXN){' '}
          <span className="text-destructive">*</span>
        </Label>
        <Input
          id="price"
          type="number"
          step="0.01"
          min="0"
          placeholder="500.00"
          value={formData.price || ''}
          onChange={(e) =>
            updateFormData({ price: Number.parseFloat(e.target.value) || 0 })
          }
        />
        <p className="text-xs text-muted-foreground">
          Ingresa 0 si el evento es gratuito
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>
            Inicio de Inscripciones <span className="text-destructive">*</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !formData.registrationStartDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.registrationStartDate ? (
                  format(formData.registrationStartDate, 'PPP', { locale: es })
                ) : (
                  <span>Selecciona fecha</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.registrationStartDate}
                onSelect={(date) =>
                  updateFormData({ registrationStartDate: date })
                }
                disabled={(date) => date < new Date()}
                autoFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>
            Fin de Inscripciones <span className="text-destructive">*</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !formData.registrationEndDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.registrationEndDate ? (
                  format(formData.registrationEndDate, 'PPP', { locale: es })
                ) : (
                  <span>Selecciona fecha</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.registrationEndDate}
                onSelect={(date) =>
                  updateFormData({ registrationEndDate: date })
                }
                disabled={(date) => {
                  const start = formData.registrationStartDate;
                  return date < new Date() || (start ? date < start : false);
                }}
                autoFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="maxParticipants">
          Máximo de Participantes <span className="text-destructive">*</span>
        </Label>
        <Input
          id="maxParticipants"
          type="number"
          min="1"
          placeholder="500"
          value={formData.maxParticipants || ''}
          onChange={(e) =>
            updateFormData({
              maxParticipants: Number.parseInt(e.target.value) || 0,
            })
          }
        />
      </div>
    </div>
  );
}
