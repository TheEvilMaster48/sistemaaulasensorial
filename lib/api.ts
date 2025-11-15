import axios, { AxiosError } from "axios"

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
})

interface ApiError {
  error: string
}

export async function login(email: string, password: string) {
  try {
    const response = await api.post("/login", { email, password })
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function registro(nombre: string, apellido: string, email: string, password: string) {
  try {
    const response = await api.post("/registro", { nombre, apellido, email, password })
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function logout() {
  try {
    const response = await api.post("/logout")
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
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

export async function getActividades() {
  try {
    const response = await api.get("/actividades")
    return response.data.actividades
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function getEstudiantes() {
  try {
    const response = await api.get("/estudiantes")
    return response.data.estudiantes
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function crearEstudiante(nombre: string, apellido: string, cedula: string, edad?: number) {
  try {
    const response = await api.post("/estudiantes", { nombre, apellido, cedula, edad })
    return response.data.estudiante
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function eliminarEstudiante(id: number) {
  try {
    const response = await api.delete(`/estudiantes/${id}`)
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function getRegistrosPorCedula(cedula: string) {
  try {
    const response = await api.get(`/registros/${cedula}`)
    return response.data.registros
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function crearRegistro(registro: any) {
  try {
    const response = await api.post("/registros", registro)
    return response.data.registro
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}

export async function eliminarRegistro(id: number) {
  try {
    const response = await api.delete(`/registros/${id}`)
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>
    throw axiosError.response?.data || { error: "Error de conexión" }
  }
}