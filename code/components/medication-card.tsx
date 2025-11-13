"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Pill } from "lucide-react"
import { useMedicalStore } from "@/lib/store"
import { cn } from "@/lib/utils"

interface MedicationCardProps {
  medication: {
    id: string
    name: string
    dosage: string
    time: string
    taken: boolean
    prescribedBy?: string
  }
  scheduleId: string
}

export function MedicationCard({ medication, scheduleId }: MedicationCardProps) {
  const { toggleMedicationTaken } = useMedicalStore()

  const isPast = () => {
    const now = new Date()
    const [hours, minutes] = medication.time.split(":")
    const scheduleTime = new Date()
    scheduleTime.setHours(Number.parseInt(hours), Number.parseInt(minutes), 0, 0)
    return now > scheduleTime
  }

  const isUpcoming = !isPast() && !medication.taken

  return (
    <div
      className={cn(
        "group flex items-center gap-4 rounded-lg border p-4 transition-all",
        medication.taken
          ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20"
          : isUpcoming
            ? "border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20"
            : "border-border bg-card",
      )}
    >
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
          medication.taken
            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
            : isUpcoming
              ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
              : "bg-muted text-muted-foreground",
        )}
      >
        <Pill className="h-6 w-6" />
      </div>

      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-foreground">{medication.name}</h3>
          {medication.taken && (
            <Badge variant="default" className="bg-emerald-500">
              Tomado
            </Badge>
          )}
          {isUpcoming && (
            <Badge variant="default" className="bg-amber-500">
              Pendiente
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{medication.dosage}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="font-medium">{medication.time}</span>
          {medication.prescribedBy && <span>Dr. {medication.prescribedBy}</span>}
        </div>
      </div>

      <Button
        onClick={() => toggleMedicationTaken(medication.id, scheduleId)}
        variant={medication.taken ? "outline" : "default"}
        size="sm"
        className="gap-2"
      >
        {medication.taken ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Marcar Pendiente
          </>
        ) : (
          <>
            <Circle className="h-4 w-4" />
            Marcar Tomado
          </>
        )}
      </Button>
    </div>
  )
}
