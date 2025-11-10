"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface CancelEventModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  eventName: string
  onConfirm: () => void
}

export function CancelEventModal({ open, onOpenChange, eventName, onConfirm }: CancelEventModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancelar Evento</AlertDialogTitle>
          <AlertDialogDescription>
            ¿Estás seguro de que deseas cancelar el evento <span className="font-semibold">{eventName}</span>? Los
            participantes serán notificados automáticamente sobre la cancelación.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>No, mantener evento</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Sí, cancelar evento
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
