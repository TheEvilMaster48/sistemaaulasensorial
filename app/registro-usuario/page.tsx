"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { TabletFrame } from "@/components/tablet-frame"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { cookieService } from "@/lib/cookies"

export default function RegistroUsuarioPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Las contraseñas no coinciden",
        variant: "destructive",
      })
      return
    }
    
    setLoading(true)

    // Simulación de registro
    setTimeout(() => {
      // En un entorno real, aquí se haría la llamada a la API
      
      // Guardar usuario en localStorage para simular una base de datos
      const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]")
      
      // Verificar si el email ya está registrado
      if (usuarios.some((u: any) => u.email === formData.email)) {
        toast({
          title: "Error",
          description: "Este correo electrónico ya está registrado",
          variant: "destructive",
        })
        setLoading(false)
        return
      }
      
      // Agregar el nuevo usuario
      usuarios.push({
        id: Date.now().toString(),
        nombre: formData.nombre,
        apellido: formData.apellido,
        email: formData.email,
        password: formData.password, // En un entorno real, esto debería estar encriptado
      })
      
      localStorage.setItem("usuarios", JSON.stringify(usuarios))
      
      toast({
        title: "Registro exitoso",
        description: "Tu cuenta ha sido creada correctamente",
      })
      
      // Redirigir al login
      setTimeout(() => {
        router.push("/login")
      }, 1500)
      
      setLoading(false)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center p-4">
      <TabletFrame>
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-auto p-4 glass-effect flex items-center justify-center">
            <Card className="glass-card w-full max-w-md mx-auto">
              <CardHeader className="card-header-gradient text-center">
                <div className="mx-auto mb-2 bg-white rounded-full p-2 w-20 h-20 flex items-center justify-center">
                  <div className="relative w-16 h-16">
                    <Image
                      src="/placeholder.svg?height=100&width=100&query=red eagle logo"
                      alt="Logo Águila Roja"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <CardTitle className="text-xl">Águila Roja</CardTitle>
                <CardDescription className="text-white/90">
                  Registro de Usuario
                </CardDescription>
              </CardHeader>
              <CardContent className="card-content">
                <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre</Label>
                    <Input
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="input-modern"
                      placeholder="Ingrese su nombre"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apellido">Apellido</Label>
                    <Input
                      id="apellido"
                      name="apellido"
                      value={formData.apellido}
                      onChange={handleChange}
                      className="input-modern"
                      placeholder="Ingrese su apellido"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-modern"
                      placeholder="Ingrese su correo electrónico"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Contraseña</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="input-modern"
                      placeholder="Ingrese su contraseña"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="input-modern"
                      placeholder="Confirme su contraseña"
                      required
                    />
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex justify-between bg-white/50 dark:bg-black/30">
                <Button 
                  variant="outline" 
                  onClick={() => router.push("/login")} 
                  className="btn-outline-modern"
                >
                  Ya tengo cuenta
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  className="btn-primary-gradient"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <span className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                      Registrando...
                    </span>
                  ) : (
                    "Registrarse"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
        <Toaster />
      </TabletFrame>
    </main>
  )
}