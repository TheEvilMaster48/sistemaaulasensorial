"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { useActividadStore, useEstudiantesStore } from "@/lib/store"
import { actividades } from "@/components/actividades"

// Esquema de validación para el formulario
const registroSchema = z.object({
  cedula: z.string().min(1, "La cédula es requerida"),
  nombres: z.string().min(1, "El nombre es requerido"),
  apellidos: z.string().min(1, "El apellido es requerido"),
  descripcion_actividad: z.string().optional(),
})

export type RegistroNino = {
  id: string
  cedula: string
  nombres: string
  apellidos: string
  hora_sesion: string
  actividad_id: number
  tiempo_transcurrido: string
  tiempo_inicio: string
  tiempo_fin: string
  fecha_registro: Date
  descripcion_actividad?: string
  estado_iniciado: boolean
  estado_valor_logros: boolean
  estado_terminado: boolean
}

export function RegistroForm() {
  const router = useRouter()
  const { toast } = useToast()
  const { actividadSeleccionadaId } = useActividadStore()
  const { agregarRegistroAEstudiante } = useEstudiantesStore()
  const [tiempoInicio, setTiempoInicio] = useState<string | null>(null)
  const [tiempoFin, setTiempoFin] = useState<string | null>(null)
  const [tiempoTranscurrido, setTiempoTranscurrido] = useState<string>("00:00:00")
  const [cronometroActivo, setCronometroActivo] = useState(false)
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null)
  const [registroCompletado, setRegistroCompletado] = useState(false)

  // Obtener la actividad seleccionada
  const actividadSeleccionada = actividades.find((a) => a.id === actividadSeleccionadaId)

  // Configurar el formulario con React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<z.infer<typeof registroSchema>>({
    resolver: zodResolver(registroSchema),
    defaultValues: {
      cedula: "",
      nombres: "",
      apellidos: "",
      descripcion_actividad: "",
    },
  })

  // Función para iniciar el cronómetro
  const iniciarCronometro = () => {
    if (cronometroActivo) return

    const ahora = new Date()
    const horaInicio = ahora.toLocaleTimeString("es-ES")
    setTiempoInicio(horaInicio)

    let segundos = 0
    const interval = setInterval(() => {
      segundos++
      const horas = Math.floor(segundos / 3600)
        .toString()
        .padStart(2, "0")
      const minutos = Math.floor((segundos % 3600) / 60)
        .toString()
        .padStart(2, "0")
      const segs = (segundos % 60).toString().padStart(2, "0")
      setTiempoTranscurrido(`${horas}:${minutos}:${segs}`)
    }, 1000)

    setIntervalId(interval)
    setCronometroActivo(true)
  }

  // Función para detener el cronómetro
  const detenerCronometro = () => {
    if (!cronometroActivo || !intervalId) return

    clearInterval(intervalId)
    const ahora = new Date()
    const horaFin = ahora.toLocaleTimeString("es-ES")
    setTiempoFin(horaFin)
    setCronometroActivo(false)
  }

  // Función para manejar el envío del formulario
  const onSubmit = async (data: z.infer<typeof registroSchema>) => {
    if (!actividadSeleccionadaId) {
      toast({
        title: "Error",
        description: "Debes seleccionar una actividad primero",
        variant: "destructive",
      })
      return
    }

    if (!tiempoInicio || !tiempoFin) {
      toast({
        title: "Error",
        description: "Debes iniciar y detener el cronómetro para registrar la actividad",
        variant: "destructive",
      })
      return
    }

    try {
      // Crear un nuevo registro
      const nuevoRegistro: RegistroNino = {
        id: Date.now().toString(),
        cedula: data.cedula,
        nombres: data.nombres,
        apellidos: data.apellidos,
        hora_sesion: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        actividad_id: actividadSeleccionadaId,
        tiempo_transcurrido: tiempoTranscurrido,
        tiempo_inicio: tiempoInicio,
        tiempo_fin: tiempoFin,
        fecha_registro: new Date(),
        descripcion_actividad: data.descripcion_actividad,
        estado_iniciado: true,
        estado_valor_logros: true,
        estado_terminado: true,
      }

      // Agregar el registro al store
      agregarRegistroAEstudiante(nuevoRegistro)

      // Mostrar mensaje de éxito
      toast({
        title: "Registro completado",
        description: "La actividad ha sido registrada correctamente",
      })

      // Marcar como completado
      setRegistroCompletado(true)

      // Reiniciar el formulario después de 2 segundos
      setTimeout(() => {
        reset()
        setTiempoInicio(null)
        setTiempoFin(null)
        setTiempoTranscurrido("00:00:00")
        setRegistroCompletado(false)
      }, 2000)
    } catch (error) {
      console.error("Error al registrar actividad:", error)
      toast({
        title: "Error",
        description: "Ocurrió un error al registrar la actividad",
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="glass-card shadow-xl">
      <CardHeader className="card-header-gradient">
        <CardTitle className="text-center">Registrar Actividad</CardTitle>
        <CardDescription className="text-center text-white/90">
          {actividadSeleccionada ? actividadSeleccionada.titulo : "Selecciona una actividad primero"}
        </CardDescription>
      </CardHeader>
      <CardContent className="card-content">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cedula">Cédula</Label>
            <Input
              id="cedula"
              className="input-modern"
              placeholder="Ingrese la cédula del estudiante"
              {...register("cedula")}
            />
            {errors.cedula && <p className="text-red-500 text-xs">{errors.cedula.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="nombres">Nombres</Label>
            <Input
              id="nombres"
              className="input-modern"
              placeholder="Ingrese los nombres del estudiante"
              {...register("nombres")}
            />
            {errors.nombres && <p className="text-red-500 text-xs">{errors.nombres.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="apellidos">Apellidos</Label>
            <Input
              id="apellidos"
              className="input-modern"
              placeholder="Ingrese los apellidos del estudiante"
              {...register("apellidos")}
            />
            {errors.apellidos && <p className="text-red-500 text-xs">{errors.apellidos.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion_actividad">Descripción de la actividad</Label>
            <Textarea
              id="descripcion_actividad"
              className="input-modern min-h-[80px]"
              placeholder="Describa la actividad realizada (opcional)"
              {...register("descripcion_actividad")}
            />
          </div>

          <div className="bg-white/50 dark:bg-black/20 p-3 rounded-xl">
            <div className="text-center mb-2">
              <span className="text-2xl font-mono font-bold">{tiempoTranscurrido}</span>
            </div>
            <div className="flex justify-center space-x-2">
              <Button
                type="button"
                variant="outline"
                className={`${
                  cronometroActivo ? "bg-red-100 text-red-700 border-red-300" : "btn-outline-modern"
                }`}
                onClick={cronometroActivo ? detenerCronometro : iniciarCronometro}
                disabled={registroCompletado}
              >
                {cronometroActivo ? "Detener" : "Iniciar"}
              </Button>
            </div>
            {tiempoInicio && (
              <div className="mt-2 text-xs text-center">
                <p>Hora inicio: {tiempoInicio}</p>
                {tiempoFin && <p>Hora fin: {tiempoFin}</p>}
              </div>
            )}
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between bg-white/50 dark:bg-black/20 rounded-b-xl">
        <Button
          type="button"
          variant="outline"
          className="btn-outline-modern"
          onClick={() => router.push("/")}
          disabled={isSubmitting || registroCompletado}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          className="btn-primary-gradient"
          disabled={!tiempoInicio || !tiempoFin || isSubmitting || registroCompletado}
          onClick={handleSubmit(onSubmit)}
        >
          {isSubmitting ? "Guardando..." : registroCompletado ? "¡Completado!" : "Guardar Registro"}
        </Button>
      </CardFooter>
    </Card>
  )
}