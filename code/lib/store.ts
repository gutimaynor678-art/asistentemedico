import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface MedicationSchedule {
  id: string
  time: string
  taken: boolean
}

export interface Medication {
  id: string
  name: string
  dosage: string
  prescribedBy?: string
  schedules: MedicationSchedule[]
  startDate: string
  endDate?: string
  notes?: string
}

export interface Appointment {
  id: string
  title: string
  doctor: string
  date: string
  time: string
  location?: string
  notes?: string
  type: "checkup" | "followup" | "specialist" | "emergency" | "other"
}

interface MedicalStore {
  medications: Medication[]
  appointments: Appointment[]
  addMedication: (medication: Medication) => void
  removeMedication: (id: string) => void
  toggleMedicationTaken: (medicationId: string, scheduleId: string) => void
  addAppointment: (appointment: Appointment) => void
  removeAppointment: (id: string) => void
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void
}

export const useMedicalStore = create<MedicalStore>()(
  persist(
    (set) => ({
      medications: [],
      appointments: [],

      addMedication: (medication) =>
        set((state) => ({
          medications: [...state.medications, medication],
        })),

      removeMedication: (id) =>
        set((state) => ({
          medications: state.medications.filter((m) => m.id !== id),
        })),

      toggleMedicationTaken: (medicationId, scheduleId) =>
        set((state) => ({
          medications: state.medications.map((med) =>
            med.id === medicationId
              ? {
                  ...med,
                  schedules: med.schedules.map((schedule) =>
                    schedule.id === scheduleId ? { ...schedule, taken: !schedule.taken } : schedule,
                  ),
                }
              : med,
          ),
        })),

      addAppointment: (appointment) =>
        set((state) => ({
          appointments: [...state.appointments, appointment],
        })),

      removeAppointment: (id) =>
        set((state) => ({
          appointments: state.appointments.filter((a) => a.id !== id),
        })),

      updateAppointment: (id, updatedAppointment) =>
        set((state) => ({
          appointments: state.appointments.map((a) => (a.id === id ? { ...a, ...updatedAppointment } : a)),
        })),
    }),
    {
      name: "medical-assistant-storage",
    },
  ),
)
