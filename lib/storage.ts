// Sistema de almacenamiento local para tablet
export interface Usuario {
  id: string
  nombre: string
  apellido: string
  email: string
  password: string
  fechaRegistro: string
}

export interface Actividad {
  id: number
  titulo: string
  descripcion: string
  icono: string
  color: string
  bgColor: string
  borderColor: string
  gradientFrom: string
  gradientTo: string
}

export interface Estudiante {
  id: string
  nombre: string
  apellido: string
  cedula: string
  edad?: number
  fechaRegistro: string
}

export interface Registro {
  id: string
  numeroRegistro: number
  cedula: string
  nombres: string
  apellidos: string
  horaSesion: string
  actividadId: number
  actividadTitulo: string
  tiempoInicio: string
  tiempoFinal: string
  horaRegistro: string
  descripcionActividad: string
  estadoIniciado: boolean
  estadoValorLogros: boolean
  estadoTerminado: boolean
  fechaRegistro: string
}

export interface ConfiguracionApp {
  modoOscuro: boolean
  idioma: "es" | "en"
  tamanoTexto: "pequeno" | "medio" | "grande"
}

// Actividades predefinidas
export const ACTIVIDADES_PREDEFINIDAS: Actividad[] = [
  {
    id: 1,
    titulo: "Laberinto",
    descripcion: "Actividad de laberinto para desarrollar habilidades motoras y resolución de problemas.",
    icono: "🧩",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    borderColor: "border-purple-300",
    gradientFrom: "from-purple-400",
    gradientTo: "to-purple-600",
  },
  {
    id: 2,
    titulo: "Cuerdas",
    descripcion: "Actividades con cuerdas para mejorar la coordinación y el equilibrio.",
    icono: "🪢",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
    borderColor: "border-yellow-300",
    gradientFrom: "from-yellow-400",
    gradientTo: "to-yellow-600",
  },
  {
    id: 3,
    titulo: "Camino",
    descripcion: "Recorrido de caminos sensoriales para estimular los sentidos.",
    icono: "👣",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    borderColor: "border-blue-300",
    gradientFrom: "from-blue-400",
    gradientTo: "to-blue-600",
  },
  {
    id: 4,
    titulo: "Burbujas",
    descripcion: "Juegos con burbujas para estimular la vista y la coordinación.",
    icono: "🫗",
    color: "text-green-600",
    bgColor: "bg-green-100",
    borderColor: "border-green-300",
    gradientFrom: "from-green-400",
    gradientTo: "to-green-600",
  },
  {
    id: 5,
    titulo: "Cubos",
    descripcion: "Actividades con cubos para desarrollar habilidades de construcción y coordinación.",
    icono: "🧱",
    color: "text-cyan-600",
    bgColor: "bg-cyan-100",
    borderColor: "border-cyan-300",
    gradientFrom: "from-cyan-400",
    gradientTo: "to-cyan-600",
  },
  {
    id: 6,
    titulo: "Panel Sensorial",
    descripcion: "Panel con diferentes texturas y elementos para estimular los sentidos.",
    icono: "🎯",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    borderColor: "border-orange-300",
    gradientFrom: "from-orange-400",
    gradientTo: "to-orange-600",
  },
]

const isClient = typeof window !== "undefined"

export const safeLocalStorage = {
  getItem: (key: string) => {
    if (!isClient) return null
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem: (key: string, value: string) => {
    if (!isClient) return
    try {
      localStorage.setItem(key, value)
    } catch {}
  },
  removeItem: (key: string) => {
    if (!isClient) return
    try {
      localStorage.removeItem(key)
    } catch {}
  },
}

export class LocalStorage {
  static getUsuarios(): Usuario[] {
    try {
      const usuarios = safeLocalStorage.getItem("usuarios")
      return usuarios ? JSON.parse(usuarios) : []
    } catch {
      return []
    }
  }

  static saveUsuario(usuario: Usuario): void {
    const usuarios = this.getUsuarios()
    usuarios.push(usuario)
    safeLocalStorage.setItem("usuarios", JSON.stringify(usuarios))
  }

  static getUsuarioActual(): Usuario | null {
    try {
      const usuario = safeLocalStorage.getItem("usuario")
      return usuario ? JSON.parse(usuario) : null
    } catch {
      return null
    }
  }

  static setUsuarioActual(usuario: Usuario): void {
    safeLocalStorage.setItem("usuario", JSON.stringify(usuario))
    safeLocalStorage.setItem("sesionActiva", "true")
  }

  static cerrarSesion(): void {
    safeLocalStorage.removeItem("usuario")
    safeLocalStorage.removeItem("sesionActiva")
    safeLocalStorage.removeItem("actividadSeleccionada")
  }

  static getEstudiantes(): Estudiante[] {
    try {
      const estudiantes = safeLocalStorage.getItem("estudiantes")
      return estudiantes ? JSON.parse(estudiantes) : []
    } catch {
      return []
    }
  }

  static saveEstudiante(estudiante: Estudiante): void {
    const estudiantes = this.getEstudiantes()
    const existe = estudiantes.find((e) => e.cedula === estudiante.cedula)
    if (!existe) {
      estudiantes.push(estudiante)
      safeLocalStorage.setItem("estudiantes", JSON.stringify(estudiantes))
    }
  }

  static getRegistros(): Registro[] {
    try {
      const registros = safeLocalStorage.getItem("registros")
      return registros ? JSON.parse(registros) : []
    } catch {
      return []
    }
  }

  static saveRegistro(registro: Registro): void {
    const registros = this.getRegistros()
    registros.unshift(registro)
    safeLocalStorage.setItem("registros", JSON.stringify(registros))

    const estudiante: Estudiante = {
      id: Date.now().toString(),
      nombre: registro.nombres,
      apellido: registro.apellidos,
      cedula: registro.cedula,
      fechaRegistro: new Date().toISOString(),
    }
    this.saveEstudiante(estudiante)
  }

  static getUltimoNumeroRegistro(): number {
    const registros = this.getRegistros()
    if (registros.length === 0) return 0
    return Math.max(...registros.map((r) => r.numeroRegistro))
  }

  static deleteRegistro(id: string): void {
    const registros = this.getRegistros()
    const filtrados = registros.filter((r) => r.id !== id)
    safeLocalStorage.setItem("registros", JSON.stringify(filtrados))
  }

  static updateRegistro(registro: Registro): void {
    const registros = this.getRegistros()
    const index = registros.findIndex((r) => r.id === registro.id)
    if (index !== -1) {
      registros[index] = registro
      safeLocalStorage.setItem("registros", JSON.stringify(registros))
    }
  }

  static getActividades(): Actividad[] {
    return ACTIVIDADES_PREDEFINIDAS
  }

  static getActividadSeleccionada(): number | null {
    try {
      const id = safeLocalStorage.getItem("actividadSeleccionada")
      return id ? Number.parseInt(id) : null
    } catch {
      return null
    }
  }

  static setActividadSeleccionada(id: number | null): void {
    if (id === null) {
      safeLocalStorage.removeItem("actividadSeleccionada")
    } else {
      safeLocalStorage.setItem("actividadSeleccionada", id.toString())
    }
  }

  static getConfiguracion(): ConfiguracionApp {
    try {
      const config = safeLocalStorage.getItem("configuracionApp")
      return config
        ? JSON.parse(config)
        : { modoOscuro: false, idioma: "es", tamanoTexto: "medio" }
    } catch {
      return { modoOscuro: false, idioma: "es", tamanoTexto: "medio" }
    }
  }

  static saveConfiguracion(config: ConfiguracionApp): void {
    safeLocalStorage.setItem("configuracionApp", JSON.stringify(config))
  }

  static deleteConfiguracion(): void {
    safeLocalStorage.removeItem("configuracionApp")
  }

  static exportarDatos(): string {
    const datos = {
      usuarios: this.getUsuarios(),
      estudiantes: this.getEstudiantes(),
      registros: this.getRegistros(),
      configuracion: this.getConfiguracion(),
      fechaExportacion: new Date().toISOString(),
    }
    return JSON.stringify(datos, null, 2)
  }

  static importarDatos(datosJson: string): boolean {
    try {
      const datos = JSON.parse(datosJson)

      if (datos.usuarios) safeLocalStorage.setItem("usuarios", JSON.stringify(datos.usuarios))
      if (datos.estudiantes) safeLocalStorage.setItem("estudiantes", JSON.stringify(datos.estudiantes))
      if (datos.registros) safeLocalStorage.setItem("registros", JSON.stringify(datos.registros))
      if (datos.configuracion) safeLocalStorage.setItem("configuracionApp", JSON.stringify(datos.configuracion))

      return true
    } catch {
      return false
    }
  }

  static limpiarTodosDatos(): void {
    safeLocalStorage.removeItem("usuarios")
    safeLocalStorage.removeItem("estudiantes")
    safeLocalStorage.removeItem("registros")
    safeLocalStorage.removeItem("configuracionApp")
    safeLocalStorage.removeItem("usuario")
    safeLocalStorage.removeItem("sesionActiva")
    safeLocalStorage.removeItem("actividadSeleccionada")
  }
}

export default LocalStorage
