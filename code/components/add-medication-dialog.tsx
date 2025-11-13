"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, X } from "lucide-react"
import { useMedicalStore } from "@/lib/store"

interface AddMedicationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddMedicationDialog({ open, onOpenChange }: AddMedicationDialogProps) {
  const { addMedication } = useMedicalStore()
  const [name, setName] = useState("")
  const [dosage, setDosage] = useState("")
  const [prescribedBy, setPrescribedBy] = useState("")
  const [schedules, setSchedules] = useState<string[]>([""])
  const [notes, setNotes] = useState("")

  const handleAddSchedule = () => {
    setSchedules([...schedules, ""])
  }

  const handleRemoveSchedule = (index: number) => {
    setSchedules(schedules.filter((_, i) => i !== index))
  }

  const handleScheduleChange = (index: number, value: string) => {
    const newSchedules = [...schedules]
    newSchedules[index] = value
    setSchedules(newSchedules)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !dosage || schedules.filter((s) => s).length === 0) {
      return
    }

    addMedication({
      id: crypto.randomUUID(),
      name,
      dosage,
      prescribedBy: prescribedBy || undefined,
      schedules: schedules
        .filter((time) => time)
        .map((time) => ({
          id: crypto.randomUUID(),
          time,
          taken: false,
        })),
      startDate: new Date().toISOString(),
      notes: notes || undefined,
    })

    // Reset form
    setName("")
    setDosage("")
    setPrescribedBy("")
    setSchedules([""])
    setNotes("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Agregar Medicamento</DialogTitle>
          <DialogDescription>Registra un nuevo medicamento y sus horarios de administración</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre del Medicamento *</Label>
            <Input
              id="name"
              placeholder="Ej: Ibuprofeno"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dosage">Dosis *</Label>
            <Input
              id="dosage"
              placeholder="Ej: 400mg"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="prescribedBy">Médico que lo recetó</Label>
            <Input
              id="prescribedBy"
              placeholder="Ej: Dr. García"
              value={prescribedBy}
              onChange={(e) => setPrescribedBy(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Horarios de Administración *</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddSchedule}
                className="gap-1 bg-transparent"
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar Horario
              </Button>
            </div>
            <div className="space-y-2">
              {schedules.map((schedule, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    type="time"
                    value={schedule}
                    onChange={(e) => handleScheduleChange(index, e.target.value)}
                    required
                  />
                  {schedules.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveSchedule(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notas (opcional)</Label>
            <Textarea
              id="notes"
              placeholder="Instrucciones especiales o notas adicionales..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Agregar Medicamento</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
