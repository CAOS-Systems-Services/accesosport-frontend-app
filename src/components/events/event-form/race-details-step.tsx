'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RaceType, DistanceUnit, type EventFormData } from '@/lib/types';

interface RaceDetailsStepProps {
  formData: EventFormData;
  updateFormData: (data: Partial<EventFormData>) => void;
}

const raceTypeLabels = {
  [RaceType.ROAD_RACE]: 'Carrera de Ruta',
  [RaceType.TRAIL_RUNNING]: 'Trail Running',
  [RaceType.MARATHON]: 'Maratón',
  [RaceType.HALF_MARATHON]: 'Medio Maratón',
  [RaceType.ULTRAMARATHON]: 'Ultramaratón',
  [RaceType.FIVE_K]: '5K',
  [RaceType.TEN_K]: '10K',
};

export function RaceDetailsStep({
  formData,
  updateFormData,
}: RaceDetailsStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="raceType">
          Tipo de Carrera <span className="text-destructive">*</span>
        </Label>
        <Select
          value={formData.raceType}
          onValueChange={(value) =>
            updateFormData({ raceType: value as RaceType })
          }
        >
          <SelectTrigger id="raceType">
            <SelectValue placeholder="Selecciona el tipo de carrera" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(raceTypeLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="distance">
            Distancia <span className="text-destructive">*</span>
          </Label>
          <Input
            id="distance"
            type="number"
            step="0.1"
            min="0"
            placeholder="42.2"
            value={formData.distance || ''}
            onChange={(e) =>
              updateFormData({
                distance: Number.parseFloat(e.target.value) || 0,
              })
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="distanceUnit">
            Unidad <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.distanceUnit}
            onValueChange={(value) =>
              updateFormData({ distanceUnit: value as DistanceUnit })
            }
          >
            <SelectTrigger id="distanceUnit">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={DistanceUnit.KILOMETERS}>
                Kilómetros
              </SelectItem>
              <SelectItem value={DistanceUnit.MILES}>Millas</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
