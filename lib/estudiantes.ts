import { query } from "./db"

// Interfaz para el estudiante
export interface Estudiante {
  id: number
  nombre: string
  apellido: string
  cedula: string
  edad?: number
  created_at: Date
}

// Interfaz para el registro
export interface Registro {
  id: number
  numero_registro: number
  cedula: string
  nombres: string
  apellidos: string
  hora_sesion: string
  actividad_id: number | null
  tiempo_transcurrido: string
  tiempo_inicio: string
  tiempo_fin: string
  fecha_registro: Date
  descripcion_actividad: string
  estado_iniciado: boolean
  estado_valor_logros: boolean
  estado_terminado: boolean
}

// Función para obtener todos los estudiantes
export async function obtenerEstudiantes() {
  try {
    const result = await query("SELECT * FROM estudiantes ORDER BY created_at DESC")
    return result.rows
  } catch (error) {
    console.error("Error al obtener estudiantes:", error)
    throw error
  }
}

// Función para obtener un estudiante por ID
export async function obtenerEstudiantePorId(id: number) {
  try {
    const result = await query("SELECT * FROM estudiantes WHERE id = $1", [id])
    return result.rows[0] || null
  } catch (error) {
    console.error("Error al obtener estudiante por ID:", error)
    throw error
  }
}

// Función para obtener un estudiante por cédula
export async function obtenerEstudiantePorCedula(cedula: string) {
  try {
    const result = await query("SELECT * FROM estudiantes WHERE cedula = $1", [cedula])
    return result.rows[0] || null
  } catch (error) {
    console.error("Error al obtener estudiante por cédula:", error)
    throw error
  }
}

// Función para crear un nuevo estudiante
export async function crearEstudiante(nombre: string, apellido: string, cedula: string, edad?: number) {
  try {
    // Verificar si ya existe un estudiante con esa cédula
    const estudianteExistente = await obtenerEstudiantePorCedula(cedula)
    if (estudianteExistente) {
      return estudianteExistente
    }

    // Crear nuevo estudiante
    const result = await query(
      "INSERT INTO estudiantes (nombre, apellido, cedula, edad) VALUES ($1, $2, $3, $4) RETURNING *",
      [nombre, apellido, cedula, edad || null],
    )

    return result.rows[0]
  } catch (error) {
    console.error("Error al crear estudiante:", error)
    throw error
  }
}

// Función para eliminar un estudiante
export async function eliminarEstudiante(id: number) {
  try {
    await query("DELETE FROM estudiantes WHERE id = $1", [id])
    return true
  } catch (error) {
    console.error("Error al eliminar estudiante:", error)
    throw error
  }
}

// Función para obtener el último número de registro
export async function obtenerUltimoNumeroRegistro() {
  try {
    const result = await query("SELECT MAX(numero_registro) as ultimo FROM registros")
    return result.rows[0].ultimo || 0
  } catch (error) {
    console.error("Error al obtener último número de registro:", error)
    throw error
  }
}

// Función para crear un nuevo registro
export async function crearRegistro(registro: Omit<Registro, "id" | "fecha_registro">) {
  try {
    // Verificar si existe el estudiante, si no, crearlo
    await crearEstudiante(registro.nombres, registro.apellidos, registro.cedula)

    // Crear el registro
    const result = await query(
      `INSERT INTO registros (
        numero_registro, cedula, nombres, apellidos, hora_sesion, 
        actividad_id, tiempo_transcurrido, tiempo_inicio, tiempo_fin, 
        descripcion_actividad, estado_iniciado, estado_valor_logros, estado_terminado
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
      [
        registro.numero_registro,
        registro.cedula,
        registro.nombres,
        registro.apellidos,
        registro.hora_sesion,
        registro.actividad_id,
        registro.tiempo_transcurrido,
        registro.tiempo_inicio,
        registro.tiempo_fin,
        registro.descripcion_actividad,
        registro.estado_iniciado,
        registro.estado_valor_logros,
        registro.estado_terminado,
      ],
    )

    return result.rows[0]
  } catch (error) {
    console.error("Error al crear registro:", error)
    throw error
  }
}

// Función para obtener registros por cédula de estudiante
export async function obtenerRegistrosPorCedula(cedula: string) {
  try {
    const result = await query("SELECT * FROM registros WHERE cedula = $1 ORDER BY fecha_registro DESC", [cedula])
    return result.rows
  } catch (error) {
    console.error("Error al obtener registros por cédula:", error)
    throw error
  }
}

// Función para eliminar un registro
export async function eliminarRegistro(id: number) {
  try {
    await query("DELETE FROM registros WHERE id = $1", [id])
    return true
  } catch (error) {
    console.error("Error al eliminar registro:", error)
    throw error
  }
}
