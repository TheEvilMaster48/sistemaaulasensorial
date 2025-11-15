"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Battery, Wifi, Signal, ArrowLeft } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { TabletFrame } from "@/components/tablet-frame"
import { NavbarInferior } from "@/components/navbar-inferior"
import { RegistroForm } from "@/components/registro-form"
import { useActividadStore } from "@/lib/store"
import { actividades } from "@/components/actividades"
import { Toaster } from "@/components/ui/toaster"
import { cookieService } from "@/lib/cookies"

export default function RegistroPage() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState("")
  const [usuario, setUsuario] = useState<string | null>(null)
  const [cargando, setCargando] = useState(true)
  const { actividadSeleccionadaId } = useActividadStore()
  const actividadSeleccionada = actividades.find((a) => a.id === actividadSeleccionadaId)

  // Verificar si el usuario ha iniciado sesión y si hay una actividad seleccionada
  useEffect(() => {
    const usuarioGuardado = cookieService.get("usuarioActual")

    // Simular carga
    setTimeout(() => {
      if (!usuarioGuardado) {
        router.push("/login")
        return
      }

      if (!actividadSeleccionadaId) {
        router.push("/")
        return
      }

      setUsuario(usuarioGuardado)
      setCargando(false)
    }, 1000)
  }, [router, actividadSeleccionadaId])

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
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="mr-2 text-white hover:bg-white/20 rounded-full"
                onClick={() => router.push("/")}
              >
                <ArrowLeft size={18} />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white drop-shadow-md">Registro de Actividad</h1>
                <p className="text-white/90 text-sm">
                  {actividadSeleccionada ? `Actividad: ${actividadSeleccionada.titulo}` : "Selecciona una actividad primero"}
                </p>
              </div>
            </div>

            {/* Información de usuario */}
            <div className="text-right">
              <p className="text-white font-medium">{usuario}</p>
              <p className="text-white/80 text-xs">Águila Roja</p>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 overflow-auto p-4 glass-effect">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-md mx-auto"
            >
              <RegistroForm />
            </motion.div>
          </div>
        </div>

        <NavbarInferior />
        <Toaster />
      </TabletFrame>
    </main>
  )
}