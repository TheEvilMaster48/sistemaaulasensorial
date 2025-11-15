"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Battery, Wifi, Signal, Search, UserPlus, Trash2 } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TabletFrame } from "@/components/tablet-frame"
import { NavbarInferior } from "@/components/navbar-inferior"
import { useEstudiantesStore } from "@/lib/store"
import { Toaster } from "@/components/ui/toaster"
import { toast } from "@/components/ui/use-toast"
import { cookieService } from "@/lib/cookies"

export default function EstudiantesPage() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<string | null>(null)
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState("")
  const { estudiantes, eliminarEstudiante } = useEstudiantesStore()

  // Verificar si el usuario ha iniciado sesión
  useEffect(() => {
    const usuarioGuardado = cookieService.get("usuarioActual")

    // Simular carga
    setTimeout(() => {
      if (!usuarioGuardado) {
        router.push("/login")
        return
      }

      setUsuario(usuarioGuardado)
      setCargando(false)
    }, 1000)
  }, [router])

  // Actualizar la hora actual cada minuto
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }))
    }

    updateTime()
    const interval = setInterval(updateTime, 60000)

    return () => clearInterval(interval)
  }, [])

  // Filtrar estudiantes según la búsqueda
  const estudiantesFiltrados = estudiantes.filter(
    (est) =>
      est.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      est.apellido.toLowerCase().includes(busqueda.toLowerCase()) ||
      est.cedula.includes(busqueda)
  )

  // Función para eliminar un estudiante
  const handleEliminarEstudiante = (id: string) => {
    eliminarEstudiante(id)
    toast({
      title: "Estudiante eliminado",
      description: "El estudiante ha sido eliminado correctamente",
    })
  }

  // Si está cargando, mostrar pantalla de carga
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
        {/* Barra de estado de tablet */}
        <div className="flex justify-between items-center px-4 py-1 bg-gradient-to-r from-primary/90 to-accent/90 text-white text-xs">
          <span>{currentTime}</span>
          <div className="flex items-center gap-2">
            <Signal size={12} />
            <Wifi size={12} />
            <Battery size={14} />
          </div>
        </div>

        <div className="flex flex-col h-full">
          {/* Encabezado */}
          <div className="p-3 bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-md">Estudiantes</h1>
              <p className="text-white/90 text-sm">Gestión de estudiantes registrados</p>
            </div>

            {/* Información de usuario */}
            <div className="text-right">
              <p className="text-white font-medium">{usuario}</p>
              <p className="text-white/80 text-xs">Águila Roja</p>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 overflow-auto p-4 glass-effect">
            {/* Barra de búsqueda y botón de agregar */}
            <div className="flex gap-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  placeholder="Buscar por nombre o cédula..."
                  className="pl-9 input-modern"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>
              <Button className="btn-primary-gradient">
                <UserPlus size={16} className="mr-1" />
                Nuevo
              </Button>
            </div>

            {/* Lista de estudiantes */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.05 }}
            >
              {estudiantesFiltrados.length > 0 ? (
                estudiantesFiltrados.map((estudiante) => (
                  <motion.div
                    key={estudiante.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 100 }}
                  >
                    <Card className="glass-card overflow-hidden">
                      <CardHeader className="p-3 bg-gradient-to-r from-primary/90 to-red-700/90 text-white">
                        <CardTitle className="text-base flex justify-between items-center">
                          <span>
                            {estudiante.nombre} {estudiante.apellido}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-white hover:bg-white/20 rounded-full"
                            onClick={() => handleEliminarEstudiante(estudiante.id)}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-3">
                        <div className="text-sm">
                          <p>
                            <span className="font-medium">Cédula:</span> {estudiante.cedula}
                          </p>
                          {estudiante.edad && (
                            <p>
                              <span className="font-medium">Edad:</span> {estudiante.edad} años
                            </p>
                          )}
                          <p>
                            <span className="font-medium">Registros:</span> {estudiante.registros.length}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center p-8 bg-white/50 dark:bg-black/20 rounded-xl">
                  <p className="text-gray-500 dark:text-gray-400">No se encontraron estudiantes</p>
                  {busqueda && (
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                      Intenta con otra búsqueda o agrega un nuevo estudiante
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>

        <NavbarInferior />
        <Toaster />
      </TabletFrame>
    </main>
  )
}