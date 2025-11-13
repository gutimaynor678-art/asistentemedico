"use client"

import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, User } from "lucide-react"
import type { Appointment } from "@/lib/store"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface AppointmentCardProps {
  appointment: Appointment
}

const typeColors = {
  checkup: "bg-blue-500",
  followup: "bg-purple-500",
  specialist: "bg-orange-500",
  emergency: "bg-red-500",
  other: "bg-gray-500",
}

const typeLabels = {
  checkup: "Chequeo",
  followup: "Seguimiento",
  specialist: "Especialista",
  emergency: "Emergencia",
  other: "Otro",
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const appointmentDate = new Date(appointment.date)

  return (
    <div className="rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground">{appointment.title}</h3>
          <div className="space-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-3.5 w-3.5" />
              <span>{appointment.doctor}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              <span>{format(appointmentDate, "d 'de' MMMM, yyyy", { locale: es })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              <span>{appointment.time}</span>
            </div>
            {appointment.location && (
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                <span className="text-xs">{appointment.location}</span>
              </div>
            )}
          </div>
        </div>
        <Badge className={typeColors[appointment.type]}>{typeLabels[appointment.type]}</Badge>
      </div>
    </div>
  )
}
