import { query } from "./db"
import { compare, hash } from "bcrypt"

// Interfaz para el usuario
export interface Usuario {
  id: number
  nombre: string
  apellido: string
  email: string
  password: string
  created_at: Date
}

// Función para registrar un nuevo usuario
export async function registrarUsuario(nombre: string, apellido: string, email: string, password: string) {
  try {
    // Verificar si el email ya está registrado
    const usuarioExistente = await query("SELECT * FROM usuarios WHERE email = $1", [email])
    if (usuarioExistente.rows.length > 0) {
      throw new Error("Este correo electrónico ya está registrado")
    }

    // Encriptar la contraseña
    const hashedPassword = await hash(password, 10)

    // Insertar el nuevo usuario
    const result = await query(
      "INSERT INTO usuarios (nombre, apellido, email, password) VALUES ($1, $2, $3, $4) RETURNING *",
      [nombre, apellido, email, hashedPassword],
    )

    return result.rows[0]
  } catch (error) {
    console.error("Error al registrar usuario:", error)
    throw error
  }
}

// Función para verificar credenciales de inicio de sesión
export async function verificarCredenciales(email: string, password: string) {
  try {
    // Buscar el usuario por email
    const result = await query("SELECT * FROM usuarios WHERE email = $1", [email])

    if (result.rows.length === 0) {
      return null
    }

    const usuario = result.rows[0]

    // Verificar la contraseña
    const passwordValida = await compare(password, usuario.password)

    if (!passwordValida) {
      return null
    }

    // Devolver el usuario sin la contraseña
    const { password: _, ...usuarioSinPassword } = usuario
    return usuarioSinPassword
  } catch (error) {
    console.error("Error al verificar credenciales:", error)
    throw error
  }
}

// Función para cambiar la contraseña
export async function cambiarPassword(email: string, nuevaPassword: string) {
  try {
    // Encriptar la nueva contraseña
    const hashedPassword = await hash(nuevaPassword, 10)

    // Actualizar la contraseña
    const result = await query("UPDATE usuarios SET password = $1 WHERE email = $2 RETURNING *", [
      hashedPassword,
      email,
    ])

    if (result.rows.length === 0) {
      throw new Error("Usuario no encontrado")
    }

    return true
  } catch (error) {
    console.error("Error al cambiar contraseña:", error)
    throw error
  }
}
