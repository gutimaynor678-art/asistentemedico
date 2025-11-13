"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Calendar, Pill, Clock, CheckCircle2, AlertCircle } from "lucide-react"
import { AddMedicationDialog } from "@/components/add-medication-dialog"
import { AddAppointmentDialog } from "@/components/add-appointment-dialog"
import { MedicationCard } from "@/components/medication-card"
import { AppointmentCard } from "@/components/appointment-card"
import { useMedicalStore } from "@/lib/store"

export default function HomePage() {
  const [showMedicationDialog, setShowMedicationDialog] = useState(false)
  const [showAppointmentDialog, setShowAppointmentDialog] = useState(false)

  const { medications, appointments } = useMedicalStore()

  // Get today's medications
  const now = new Date()
  const todayMedications = medications
    .flatMap((med) =>
      med.schedules.map((schedule) => ({
        ...med,
        time: schedule.time,
        taken: schedule.taken,
        scheduleId: schedule.id,
      })),
    )
    .sort((a, b) => a.time.localeCompare(b.time))

  // Get upcoming appointments
  const upcomingAppointments = appointments
    .filter((apt) => new Date(apt.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3)

  const pendingMedications = todayMedications.filter((m) => !m.taken).length
  const completedMedications = todayMedications.filter((m) => m.taken).length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-foreground">Asistente Médico</h1>
              <p className="mt-1 text-sm text-muted-foreground">Gestiona tus tratamientos y consultas médicas</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setShowMedicationDialog(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Agregar Medicamento</span>
              </Button>
              <Button onClick={() => setShowAppointmentDialog(true)} variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">Nueva Consulta</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Medicamentos Pendientes</CardTitle>
              <AlertCircle className="h-5 w-5 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{pendingMedications}</div>
              <p className="mt-1 text-xs text-muted-foreground">Para el día de hoy</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completados Hoy</CardTitle>
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{completedMedications}</div>
              <p className="mt-1 text-xs text-muted-foreground">Medicamentos tomados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Próximas Consultas</CardTitle>
              <Calendar className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{upcomingAppointments.length}</div>
              <p className="mt-1 text-xs text-muted-foreground">Programadas</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Today's Medications */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Pill className="h-5 w-5 text-primary" />
                      Medicamentos de Hoy
                    </CardTitle>
                    <CardDescription className="mt-1">Horarios programados para tus tratamientos</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {todayMedications.length === 0 ? (
                  <div className="py-12 text-center">
                    <Pill className="mx-auto h-12 w-12 text-muted-foreground/50" />
                    <p className="mt-4 text-sm text-muted-foreground">No tienes medicamentos programados para hoy</p>
                    <Button onClick={() => setShowMedicationDialog(true)} variant="outline" className="mt-4">
                      Agregar Medicamento
                    </Button>
                  </div>
                ) : (
                  todayMedications.map((med) => (
                    <MedicationCard key={`${med.id}-${med.scheduleId}`} medication={med} scheduleId={med.scheduleId} />
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Appointments */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Próximas Consultas
                </CardTitle>
                <CardDescription className="mt-1">Citas médicas programadas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingAppointments.length === 0 ? (
                  <div className="py-8 text-center">
                    <Calendar className="mx-auto h-10 w-10 text-muted-foreground/50" />
                    <p className="mt-3 text-sm text-muted-foreground">No tienes consultas programadas</p>
                    <Button onClick={() => setShowAppointmentDialog(true)} variant="outline" size="sm" className="mt-3">
                      Agendar Consulta
                    </Button>
                  </div>
                ) : (
                  upcomingAppointments.map((appointment) => (
                    <AppointmentCard key={appointment.id} appointment={appointment} />
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All Medications List */}
        {medications.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Todos los Medicamentos</CardTitle>
              <CardDescription>Lista completa de tus tratamientos activos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {medications.map((med) => (
                  <div key={med.id} className="rounded-lg border border-border bg-card p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{med.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{med.dosage}</p>
                        {med.prescribedBy && (
                          <p className="mt-1 text-xs text-muted-foreground">Recetado por: {med.prescribedBy}</p>
                        )}
                      </div>
                      <Badge variant="secondary">{med.schedules.length} horarios</Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {med.schedules.map((schedule) => (
                        <Badge key={schedule.id} variant="outline" className="gap-1">
                          <Clock className="h-3 w-3" />
                          {schedule.time}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Dialogs */}
      <AddMedicationDialog open={showMedicationDialog} onOpenChange={setShowMedicationDialog} />
      <AddAppointmentDialog open={showAppointmentDialog} onOpenChange={setShowAppointmentDialog} />
    </div>
  )
}
