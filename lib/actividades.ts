import { query } from "./db"

// Interfaz para la actividad
export interface Actividad {
  id: number
  titulo: string
  descripcion: string
  icono: string
  color: string
  bg_color: string
  border_color: string
  imagen: string
  created_at: Date
}

// Función para obtener todas las actividades
export async function obtenerActividades() {
  try {
    const result = await query("SELECT * FROM actividades ORDER BY id ASC")
    return result.rows
  } catch (error) {
    console.error("Error al obtener actividades:", error)
    throw error
  }
}

// Función para obtener una actividad por ID
export async function obtenerActividadPorId(id: number) {
  try {
    const result = await query("SELECT * FROM actividades WHERE id = $1", [id])
    return result.rows[0] || null
  } catch (error) {
    console.error("Error al obtener actividad por ID:", error)
    throw error
  }
}
