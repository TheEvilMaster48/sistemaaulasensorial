"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export interface RegistroNino {
  id: string
  numeroRegistro: string
  cedula: string
  nombres: string
  apellidos: string
  horaSesion: string
  actividad: string
  tiempo: string
  descripcion: string
  estado: string
  fechaRegistro: string
  actividadId: number
  registrosTiempo?: string[]
}

interface RegistroFormProps {
  onSubmit: (registro: RegistroNino) => void
  actividadSeleccionada: any
  numeroRegistro: string
}

export function RegistroForm({ onSubmit, actividadSeleccionada, numeroRegistro }: RegistroFormProps) {
  const [formData, setFormData] = useState({
    cedula: "",
    nombres: "",
    apellidos: "",
    horaSesion: "",
    descripcion: "",
    estado: "iniciado",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const registro: RegistroNino = {
      id: Date.now().toString(),
      numeroRegistro,
      cedula: formData.cedula,
      nombres: formData.nombres,
      apellidos: formData.apellidos,
      horaSesion: formData.horaSesion,
      actividad: actividadSeleccionada?.titulo || "",
      tiempo: "00:00.00",
      descripcion: formData.descripcion,
      estado: formData.estado,
      fechaRegistro: new Date().toISOString(),
      actividadId: actividadSeleccionada?.id || 0,
    }

    onSubmit(registro)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="cedula">Cédula</Label>
          <Input
            id="cedula"
            value={formData.cedula}
            onChange={(e) => handleInputChange("cedula", e.target.value)}
            placeholder="Número de cédula"
            required
          />
        </div>
        <div>
          <Label htmlFor="horaSesion">Hora Sesión</Label>
          <Select value={formData.horaSesion} onValueChange={(value) => handleInputChange("horaSesion", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="08:00">08:00</SelectItem>
              <SelectItem value="09:00">09:00</SelectItem>
              <SelectItem value="10:00">10:00</SelectItem>
              <SelectItem value="11:00">11:00</SelectItem>
              <SelectItem value="14:00">14:00</SelectItem>
              <SelectItem value="15:00">15:00</SelectItem>
              <SelectItem value="16:00">16:00</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="nombres">Nombres</Label>
          <Input
            id="nombres"
            value={formData.nombres}
            onChange={(e) => handleInputChange("nombres", e.target.value)}
            placeholder="Nombres del niño"
            required
          />
        </div>
        <div>
          <Label htmlFor="apellidos">Apellidos</Label>
          <Input
            id="apellidos"
            value={formData.apellidos}
            onChange={(e) => handleInputChange("apellidos", e.target.value)}
            placeholder="Apellidos del niño"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="descripcion">Descripción de la actividad</Label>
        <Textarea
          id="descripcion"
          value={formData.descripcion}
          onChange={(e) => handleInputChange("descripcion", e.target.value)}
          placeholder="Escribir texto..."
        />
      </div>

      <div>
        <Label>Estado de la actividad</Label>
        <RadioGroup value={formData.estado} onValueChange={(value) => handleInputChange("estado", value)}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="iniciado" id="iniciado" />
            <Label htmlFor="iniciado">Iniciado</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="valor-logros" id="valor-logros" />
            <Label htmlFor="valor-logros">Valor de logros</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="terminado" id="terminado" />
            <Label htmlFor="terminado">Terminado</Label>
          </div>
        </RadioGroup>
      </div>

      <Button type="submit" className="w-full">
        Registrar
      </Button>
    </form>
  )
}