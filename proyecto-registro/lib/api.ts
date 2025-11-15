// Cliente API para el frontend
import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
})

// Funciones de autenticación
export async function login(email: string, password: string) {
  try {
    const response = await api.post("/login", { email, password })
    return response.data
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function registro(nombre: string, apellido: string, email: string, password: string) {
  try {
    const response = await api.post("/registro", { nombre, apellido, email, password })
    return response.data
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function logout() {
  try {
    const response = await api.post("/logout")
    return response.data
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function getUsuarioActual() {
  try {
    const response = await api.get("/usuario")
    return response.data.usuario
  } catch (error) {
    return null
  }
}

// Funciones para actividades
export async function getActividades() {
  try {
    const response = await api.get("/actividades")
    return response.data.actividades
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

// Funciones para estudiantes
export async function getEstudiantes() {
  try {
    const response = await api.get("/estudiantes")
    return response.data.estudiantes
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function crearEstudiante(nombre: string, apellido: string, cedula: string, edad?: number) {
  try {
    const response = await api.post("/estudiantes", { nombre, apellido, cedula, edad })
    return response.data.estudiante
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function eliminarEstudiante(id: number) {
  try {
    const response = await api.delete(`/estudiantes/${id}`)
    return response.data
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

// Funciones para registros
export async function getRegistrosPorCedula(cedula: string) {
  try {
    const response = await api.get(`/registros/${cedula}`)
    return response.data.registros
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function crearRegistro(registro: any) {
  try {
    const response = await api.post("/registros", registro)
    return response.data.registro
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}

export async function eliminarRegistro(id: number) {
  try {
    const response = await api.delete(`/registros/${id}`)
    return response.data
  } catch (error) {
    throw error.response?.data || { error: "Error de conexión" }
  }
}