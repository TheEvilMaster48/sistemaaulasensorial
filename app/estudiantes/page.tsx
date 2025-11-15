"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Battery, Wifi, Signal, ArrowLeft, User, Search } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TabletFrame } from "@/components/tablet-frame"
import { NavbarInferior } from "@/components/navbar-inferior"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function EstudiantesPage() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<any>(null)
  const [cargando, setCargando] = useState(true)
  const [estudiantes, setEstudiantes] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  // Verificar autenticación y cargar estudiantes
  useEffect(() => {
    const verificarAuth = () => {
      const usuarioGuardado = localStorage.getItem("usuario")

      if (!usuarioGuardado) {
        router.push("/login")
        return
      }

      setUsuario(JSON.parse(usuarioGuardado))

      // CORREGIDO: Cargar estudiantes desde localStorage
      cargarEstudiantesDesdeLocalStorage()
      setCargando(false)
    }

    verificarAuth()
  }, [router])

  // CORREGIDO: Cargar estudiantes desde localStorage
  const cargarEstudiantesDesdeLocalStorage = () => {
    try {
      const registrosGuardados = localStorage.getItem("registrosHistorial")
      if (registrosGuardados) {
        const registros = JSON.parse(registrosGuardados)

        // Agrupar registros por cédula para crear lista de estudiantes únicos
        const estudiantesMap = new Map()

        registros.forEach((registro: any) => {
          const cedulaKey = registro.cedula

          if (estudiantesMap.has(cedulaKey)) {
            // Estudiante ya existe, agregar registro
            const estudiante = estudiantesMap.get(cedulaKey)
            estudiante.registros.push(registro)
            estudiante.totalRegistros = estudiante.registros.length

            // Actualizar última actividad (el registro más reciente)
            if (registro.fecha_registro > estudiante.fechaUltimoRegistro) {
              estudiante.ultimaActividad = registro.actividad_id
              estudiante.fechaUltimoRegistro = registro.fecha_registro
            }
          } else {
            // Nuevo estudiante
            estudiantesMap.set(cedulaKey, {
              id: registro.cedula, // Usar cédula como ID único
              nombre: registro.nombres,
              apellido: registro.apellidos,
              cedula: registro.cedula,
              registros: [registro],
              totalRegistros: 1,
              ultimaActividad: registro.actividad_id,
              fechaUltimoRegistro: registro.fecha_registro,
            })
          }
        })

        // Convertir Map a Array y ordenar por fecha de último registro
        const estudiantesArray = Array.from(estudiantesMap.values()).sort(
          (a, b) => new Date(b.fechaUltimoRegistro).getTime() - new Date(a.fechaUltimoRegistro).getTime(),
        )

        setEstudiantes(estudiantesArray)
      } else {
        setEstudiantes([])
      }
    } catch (error) {
      console.error("Error al cargar estudiantes desde localStorage:", error)
      setEstudiantes([])
    }
  }

  // Actualizar la hora actual
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }))
    }

    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  // Filtrar estudiantes
  const estudiantesFiltrados = estudiantes.filter(
    (estudiante) =>
      estudiante.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estudiante.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      estudiante.cedula.includes(searchTerm),
  )

  // Ver detalles del estudiante
  const verDetalles = (estudiante: any) => {
    const ultimaActividad = actividades[estudiante.ultimaActividad] || "N/A"
    toast({
      title: "Detalles del estudiante",
      description: `${estudiante.nombre} ${estudiante.apellido} - ${estudiante.totalRegistros} registros - Última: ${ultimaActividad}`,
    })
  }

  // Mapeo de actividades
  const actividades: { [key: number]: string } = {
    1: "Laberinto",
    2: "Cuerdas",
    3: "Camino",
    4: "Burbujas",
    5: "Cubos",
    6: "Panel Sensorial",
  }

  if (cargando) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin mb-4 mx-auto h-12 w-12 border-4 border-white border-t-transparent rounded-full"></div>
          <p className="text-xl font-medium">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center p-4">
      <TabletFrame>
        {/* Barra de estado */}
        <div className="flex justify-between items-center px-4 py-2 bg-red-600 text-white text-sm">
          <span className="font-medium">{currentTime}</span>
          <div className="flex items-center gap-2">
            <Signal size={16} />
            <Wifi size={16} />
            <Battery size={18} />
          </div>
        </div>

        <div className="flex flex-col h-full">
          {/* Encabezado */}
          <div className="p-4 bg-red-600 flex items-center justify-between">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="mr-2 text-white hover:bg-white/20 rounded-full h-8 w-8"
                onClick={() => router.push("/")}
              >
                <ArrowLeft size={18} />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">Estudiantes</h1>
                <p className="text-white/80 text-sm">Gestión de estudiantes registrados</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-white font-medium text-sm">
                {usuario?.nombre} {usuario?.apellido}
              </p>
              <p className="text-white/80 text-xs">Águila Roja</p>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 overflow-auto p-4 bg-white pb-20">
            {/* Barra de búsqueda */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Buscar estudiantes por nombre o cédula..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-lg border-gray-200 focus:border-red-300 focus:ring-red-300"
                />
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <User className="mr-2 h-5 w-5" />
                    Lista de Estudiantes ({estudiantesFiltrados.length})
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={cargarEstudiantesDesdeLocalStorage}
                    className="text-red-600 border-red-300 hover:bg-red-50"
                  >
                    Actualizar
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {estudiantesFiltrados.length === 0 ? (
                  <div className="text-center py-8">
                    <User className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    {estudiantes.length === 0 ? (
                      <>
                        <p className="text-gray-500 mb-4">No hay estudiantes registrados aún</p>
                        <p className="text-sm text-gray-400">
                          Los estudiantes aparecerán aquí cuando completes registros en la sección "Registro"
                        </p>
                      </>
                    ) : (
                      <p className="text-gray-500">No se encontraron estudiantes con ese criterio de búsqueda</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {estudiantesFiltrados.map((estudiante) => (
                      <div
                        key={estudiante.id}
                        className="border rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg text-gray-800">
                              {estudiante.nombre} {estudiante.apellido}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2">Cédula: {estudiante.cedula}</p>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium text-gray-700">Total de registros:</span>
                                <span className="ml-1 text-red-600 font-semibold">{estudiante.totalRegistros}</span>
                              </div>
                              <div>
                                <span className="font-medium text-gray-700">Última actividad:</span>
                                <span className="ml-1 text-gray-600">
                                  {estudiante.ultimaActividad
                                    ? actividades[estudiante.ultimaActividad] || "N/A"
                                    : "N/A"}
                                </span>
                              </div>
                              {estudiante.fechaUltimoRegistro && (
                                <div className="col-span-2">
                                  <span className="font-medium text-gray-700">Último registro:</span>
                                  <span className="ml-1 text-gray-600">
                                    {new Date(estudiante.fechaUltimoRegistro).toLocaleDateString("es-ES", {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          <Button variant="outline" size="sm" onClick={() => verDetalles(estudiante)} className="ml-4">
                            Ver detalles
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <NavbarInferior />
        <Toaster />
      </TabletFrame>
    </main>
  )
}