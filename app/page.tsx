"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { LogOut, Settings, CheckCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavbarInferior } from "@/components/navbar-inferior"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { motion } from "framer-motion"
import { LocalStorage, ACTIVIDADES_PREDEFINIDAS } from "@/lib/storage"

export default function HomePage() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<any>(null)
  const [cargando, setCargando] = useState(true)
  const [actividadSeleccionada, setActividadSeleccionada] = useState<number | null>(null)

  // Verificar autenticación completamente offline
  useEffect(() => {
    const verificarAuth = () => {
      try {
        // Verificar si estamos en el cliente
        if (typeof window === "undefined") {
          return
        }
        
        const usuarioActual = LocalStorage.getUsuarioActual()
        const sesionActiva = localStorage.getItem("sesionActiva")

        if (!usuarioActual || sesionActiva !== "true") {
          router.push("/login")
          return
        }

        setUsuario(usuarioActual)
        setActividadSeleccionada(LocalStorage.getActividadSeleccionada())
        setCargando(false)
      } catch (error) {
        console.error("Error en verificación de autenticación:", error)
        router.push("/login")
      }
    }

    setTimeout(verificarAuth, 100)
  }, [router])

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

  // Manejar selección de actividad
  const handleSelectActivity = (id: number) => {
    if (actividadSeleccionada === id) {
      setActividadSeleccionada(null)
      LocalStorage.setActividadSeleccionada(null)
      toast({
        title: "Actividad deseleccionada",
        description: "Has deseleccionado la actividad",
      })
    } else {
      setActividadSeleccionada(id)
      LocalStorage.setActividadSeleccionada(id)

      const actividad = ACTIVIDADES_PREDEFINIDAS.find((a) => a.id === id)
      toast({
        title: "Actividad seleccionada",
        description: `Has seleccionado: ${actividad?.titulo}`,
      })
    }
  }

  // Continuar con la actividad seleccionada
  const handleContinuar = () => {
    if (!actividadSeleccionada) {
      toast({
        title: "No hay actividad seleccionada",
        description: "Por favor selecciona una actividad primero",
        variant: "destructive",
      })
      return
    }

    router.push("/registro")
  }

  // Cerrar sesión
  const handleLogout = () => {
    LocalStorage.cerrarSesion()
    router.push("/login")
  }

  if (cargando) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin mb-4 mx-auto h-12 w-12 border-4 border-white border-t-transparent rounded-full"></div>
          <p className="text-xl font-medium">Cargando actividades...</p>
          <p className="text-sm text-white/80 mt-2">Preparando el sistema...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-600 to-red-800">
      {/* Barra de estado */}
      <div className="flex justify-between items-center px-4 py-2 bg-red-700 text-white text-sm">
        <span className="font-medium">{currentTime}</span>
        <div className="flex items-center gap-2">
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      <div className="flex flex-col min-h-screen">
        {/* Encabezado */}
        <div className="p-4 bg-red-600 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Actividades Sensoriales</h1>
            <p className="text-white/80 text-sm">Selecciona otra actividad o presiona la misma para anular</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right mr-3">
              <p className="text-white font-medium text-sm">
                {usuario?.nombre} {usuario?.apellido}
              </p>
              <p className="text-white/80 text-xs">Águila Roja</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full h-8 w-8"
              onClick={() => router.push("/ajustes")}
            >
              <Settings size={18} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full h-8 w-8"
              onClick={handleLogout}
            >
              <LogOut size={18} />
            </Button>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="flex-1 overflow-auto p-4 bg-white pb-20">
          {/* Grid de actividades - 2 filas x 3 columnas */}
          <motion.div
            className="grid grid-cols-3 grid-rows-2 gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {ACTIVIDADES_PREDEFINIDAS.map((actividad) => (
              <motion.div
                key={actividad.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-full"
              >
                <Card
                  className={`rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-lg border-2 h-full flex flex-col ${
                    actividadSeleccionada === actividad.id
                      ? "ring-4 ring-red-500 border-red-500 shadow-lg"
                      : "border-gray-200 hover:border-red-300"
                  }`}
                  onClick={() => handleSelectActivity(actividad.id)}
                >
                  {/* Área del icono como fondo */}
                  <div
                    className={`relative h-24 w-full overflow-hidden bg-gradient-to-br ${actividad.gradientFrom} ${actividad.gradientTo}`}
                  >
                    {/* Icono grande como fondo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-5xl opacity-80 transform rotate-12">{actividad.icono}</span>
                    </div>

                    {/* Patrón decorativo */}
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />

                    {/* Indicador de selección */}
                    {actividadSeleccionada === actividad.id && (
                      <div className="absolute top-2 right-2 flex space-x-1">
                        <div className="bg-red-500 rounded-full p-1 shadow-lg">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    )}

                    {/* Icono flotante pequeño */}
                    <div className="absolute bottom-2 left-2">
                      <div className="bg-white/90 rounded-full p-1.5 shadow-lg backdrop-blur-sm">
                        <span className="text-base">{actividad.icono}</span>
                      </div>
                    </div>
                  </div>

                  {/* Contenido de la tarjeta */}
                  <div className="p-3 bg-white flex-1 flex flex-col">
                    <div className="flex items-center mb-2">
                      <div className={`p-1.5 rounded-lg ${actividad.bgColor} mr-2`}>
                        <span className="text-sm">{actividad.icono}</span>
                      </div>
                      <h3 className={`text-sm font-bold ${actividad.color}`}>{actividad.titulo}</h3>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed flex-1">{actividad.descripcion}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Botón continuar */}
          {actividadSeleccionada && (
            <div className="text-center space-y-2">
              <Button
                onClick={handleContinuar}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 h-12 rounded-full shadow-lg text-base font-medium"
              >
                Ir al Sistema de Registro →
              </Button>
              <div className="text-center">
                <span className="bg-gray-100 text-gray-600 px-4 py-1 rounded-full text-sm">
                  Actividad seleccionada: {ACTIVIDADES_PREDEFINIDAS.find((a) => a.id === actividadSeleccionada)?.titulo}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <NavbarInferior />
      <Toaster />
    </main>
  )
}