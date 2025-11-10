'use client';

import { useState } from 'react';

import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { type EventFormData, DistanceUnit } from '@/lib/types';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ReviewStep } from '@/components/events/event-form/review-step';
import { LocationStep } from '@/components/events/event-form/location-step';
import { BasicInfoStep } from '@/components/events/event-form/basic-info-step';
import { RaceDetailsStep } from '@/components/events/event-form/race-details-step';
import { RegistrationStep } from '@/components/events/event-form/registration-step';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const STEPS = [
  { id: 1, name: 'Información Básica', description: 'Nombre y descripción del evento' },
  { id: 2, name: 'Ubicación', description: 'Dónde se realizará el evento' },
  { id: 3, name: 'Detalles de Carrera', description: 'Tipo y distancia' },
  { id: 4, name: 'Inscripción', description: 'Precio y fechas' },
  { id: 5, name: 'Revisar', description: 'Confirmar información' },
];

const initialFormData: EventFormData = {
  name: '',
  description: '',
  eventDate: undefined,
  place: '',
  city: '',
  country: '',
  latitude: 0,
  longitude: 0,
  raceType: '',
  distance: 0,
  distanceUnit: DistanceUnit.KILOMETERS,
  price: 0,
  registrationStartDate: undefined,
  registrationEndDate: undefined,
  maxParticipants: 0,
};

export default function CreateEventPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<EventFormData>(initialFormData);

  const updateFormData = (data: Partial<EventFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.name && formData.description && formData.eventDate);
      case 2:
        return !!(formData.place && formData.city && formData.country);
      case 3:
        return !!(formData.raceType && formData.distance > 0);
      case 4:
        return !!(
          formData.price >= 0 &&
          formData.registrationStartDate &&
          formData.registrationEndDate &&
          formData.maxParticipants > 0
        );
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      toast.error('Campos incompletos', {
        description: 'Por favor completa todos los campos requeridos',
      });
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      toast.error('Error', {
        description: 'Por favor completa todos los campos requeridos',
      });
      return;
    }

    // In production, this would call the API
    console.log('Submitting event:', formData);

    toast.success('Evento creado', {
      description: 'Tu evento ha sido creado exitosamente',
    });

    // Redirect to events list
    router.push('/events');
  };

  const progress = (currentStep / STEPS.length) * 100;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Crear Nuevo Evento
        </h1>
        <p className="text-muted-foreground">
          Completa el formulario para crear tu evento deportivo
        </p>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                Paso {currentStep} de {STEPS.length}
              </CardTitle>
              <span className="text-sm text-muted-foreground">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          <CardDescription className="pt-2">
            {STEPS[currentStep - 1].name}: {STEPS[currentStep - 1].description}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Form Steps */}
      <Card>
        <CardContent className="pt-6">
          {currentStep === 1 && (
            <BasicInfoStep
              formData={formData}
              updateFormData={updateFormData}
            />
          )}
          {currentStep === 2 && (
            <LocationStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 3 && (
            <RaceDetailsStep
              formData={formData}
              updateFormData={updateFormData}
            />
          )}
          {currentStep === 4 && (
            <RegistrationStep
              formData={formData}
              updateFormData={updateFormData}
            />
          )}
          {currentStep === 5 && <ReviewStep formData={formData} />}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Anterior
        </Button>
        {currentStep < STEPS.length ? (
          <Button onClick={handleNext}>
            Siguiente
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit}>Crear Evento</Button>
        )}
      </div>
    </div>
  );
}
