import { create } from "zustand"
import { cookieService } from "@/lib/cookies"

export interface RegistroNino {
  id: string
  numeroRegistro: string
  cedula: string
  nombres: string
  apellidos: string
  horaSesion: string
  actividad: string
  tiempo: string
  descripcion: string
  estado: string
  fechaRegistro: string
  actividadId: number
}

interface ActividadStore {
  actividadSeleccionadaId: number | null
  setActividadSeleccionada: (id: number | null) => void
}

export const useActividadStore = create<ActividadStore>()((set) => ({
  actividadSeleccionadaId: cookieService.get("actividad-storage") || null,
  setActividadSeleccionada: (id: number | null) => {
    set({ actividadSeleccionadaId: id })
    if (id === null) {
      cookieService.remove("actividad-storage")
    } else {
      cookieService.set("actividad-storage", id)
    }
  },
}))

export interface Estudiante {
  id: string
  nombre: string
  apellido: string
  cedula: string
  edad?: number
  registros: RegistroNino[]
}

interface EstudiantesStore {
  estudiantes: Estudiante[]
  agregarEstudiante: (estudiante: Omit<Estudiante, "registros">) => void
  eliminarEstudiante: (id: string) => void
  agregarRegistroAEstudiante: (registro: RegistroNino) => void
  eliminarRegistro: (estudianteId: string, registroId: string) => void
}

export const useEstudiantesStore = create<EstudiantesStore>()((set) => {
  const estudiantesIniciales = cookieService.get("estudiantes-storage") || []

  return {
    estudiantes: estudiantesIniciales,

    agregarEstudiante: (estudiante: Omit<Estudiante, "registros">) =>
      set((state: EstudiantesStore) => {
        const nuevosEstudiantes = [...state.estudiantes, { ...estudiante, registros: [] }]
        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),

    eliminarEstudiante: (id: string) =>
      set((state: EstudiantesStore) => {
        const nuevosEstudiantes = state.estudiantes.filter((est: Estudiante) => est.id !== id)
        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),

    agregarRegistroAEstudiante: (registro: RegistroNino) =>
      set((state: EstudiantesStore) => {
        const estudianteExistente = state.estudiantes.find((est: Estudiante) => est.cedula === registro.cedula)

        let nuevosEstudiantes: Estudiante[]

        if (estudianteExistente) {
          nuevosEstudiantes = state.estudiantes.map((est: Estudiante) =>
            est.id === estudianteExistente.id ? { ...est, registros: [registro, ...est.registros] } : est,
          )
        } else {
          const nuevoEstudiante: Estudiante = {
            id: Date.now().toString(),
            nombre: registro.nombres,
            apellido: registro.apellidos,
            cedula: registro.cedula,
            registros: [registro],
          }

          nuevosEstudiantes = [...state.estudiantes, nuevoEstudiante]
        }

        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),

    eliminarRegistro: (estudianteId: string, registroId: string) =>
      set((state: EstudiantesStore) => {
        const nuevosEstudiantes = state.estudiantes.map((est: Estudiante) =>
          est.id === estudianteId
            ? {
                ...est,
                registros: est.registros.filter((reg: RegistroNino) => reg.id !== registroId),
              }
            : est,
        )
        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),
  }
})