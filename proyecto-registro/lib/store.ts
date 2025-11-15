// Archivo para almacenar estados globales
import { create } from "zustand"
import { cookieService } from "@/lib/cookies"
import type { RegistroNino } from "@/components/registro-form"

// Función personalizada para persistir con cookies
const createCookieStorage = (name: string) => ({
  getItem: () => {
    const value = cookieService.get(name)
    return value ? JSON.stringify(value) : null
  },
  setItem: (_: string, value: string) => {
    cookieService.set(name, JSON.parse(value))
  },
  removeItem: () => {
    cookieService.remove(name)
  },
})

interface ActividadStore {
  actividadSeleccionadaId: number | null
  setActividadSeleccionada: (id: number | null) => void
}

// Crear store con persistencia para mantener la actividad seleccionada
export const useActividadStore = create<ActividadStore>()((set) => ({
  actividadSeleccionadaId: cookieService.get("actividad-storage") || null,
  setActividadSeleccionada: (id) => {
    set({ actividadSeleccionadaId: id })
    if (id === null) {
      cookieService.remove("actividad-storage")
    } else {
      cookieService.set("actividad-storage", id)
    }
  },
}))

// Interfaz para estudiantes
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

// Store para estudiantes y sus registros
export const useEstudiantesStore = create<EstudiantesStore>()((set) => {
  // Cargar estudiantes iniciales desde cookies
  const estudiantesIniciales = cookieService.get("estudiantes-storage") || []

  return {
    estudiantes: estudiantesIniciales,

    agregarEstudiante: (estudiante) =>
      set((state) => {
        const nuevosEstudiantes = [...state.estudiantes, { ...estudiante, registros: [] }]
        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),

    eliminarEstudiante: (id) =>
      set((state) => {
        const nuevosEstudiantes = state.estudiantes.filter((est) => est.id !== id)
        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),

    agregarRegistroAEstudiante: (registro) =>
      set((state) => {
        // Buscar si ya existe un estudiante con esa cédula
        const estudianteExistente = state.estudiantes.find((est) => est.cedula === registro.cedula)

        let nuevosEstudiantes: Estudiante[]

        if (estudianteExistente) {
          // Actualizar el estudiante existente con el nuevo registro
          nuevosEstudiantes = state.estudiantes.map((est) =>
            est.id === estudianteExistente.id ? { ...est, registros: [registro, ...est.registros] } : est,
          )
        } else {
          // Crear un nuevo estudiante con este registro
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

    eliminarRegistro: (estudianteId, registroId) =>
      set((state) => {
        const nuevosEstudiantes = state.estudiantes.map((est) =>
          est.id === estudianteId
            ? {
                ...est,
                registros: est.registros.filter((reg) => reg.id !== registroId),
              }
            : est,
        )
        cookieService.set("estudiantes-storage", nuevosEstudiantes)
        return { estudiantes: nuevosEstudiantes }
      }),
  }
})