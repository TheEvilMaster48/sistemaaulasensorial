"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"
import { Eye, EyeOff, Mail, Lock, LogIn, Key } from "lucide-react"
import LocalStorage from "@/lib/storage"

export default function LoginPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    nombre: "",
    apellido: "",
  })
  const [loading, setLoading] = useState(false)
  const inactivityTimeout = useRef<NodeJS.Timeout | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const resetInactivityTimer = () => {
    if (inactivityTimeout.current) clearTimeout(inactivityTimeout.current)
    inactivityTimeout.current = setTimeout(() => {
      LocalStorage.cerrarSesion()
      router.push("/login")
    }, 2 * 60 * 1000) // 2 minutos
  }

  useEffect(() => {
    const usuario = LocalStorage.getUsuarioActual()
    if (usuario) {
      resetInactivityTimer()
      window.addEventListener("mousemove", resetInactivityTimer)
      window.addEventListener("keydown", resetInactivityTimer)

      return () => {
        window.removeEventListener("mousemove", resetInactivityTimer)
        window.removeEventListener("keydown", resetInactivityTimer)
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (isLogin) {
      const usuarios = LocalStorage.getUsuarios() || []
      const usuario = usuarios.find(
        (u: any) => u.email === formData.email && u.password === formData.password
      )
      if (usuario) {
        LocalStorage.setUsuarioActual(usuario)
        toast.success("Inicio de sesión exitoso")
        router.push("/")
      } else {
        toast.error("Credenciales incorrectas")
      }
    } else {
      const usuarios = LocalStorage.getUsuarios() || []
      const yaExiste = usuarios.some((u: any) => u.email === formData.email)
      if (yaExiste) {
        toast.error("El usuario ya existe")
      } else {
        const nuevoUsuario = {
          id: Date.now().toString(),
          email: formData.email,
          password: formData.password,
          nombre: formData.nombre,
          apellido: formData.apellido,
          fechaRegistro: new Date().toISOString(),
        }
        LocalStorage.saveUsuario(nuevoUsuario)
        LocalStorage.setUsuarioActual(nuevoUsuario)
        toast.success("Usuario registrado con éxito")
        router.push("/")
      }
    }

    setLoading(false)
  }

  return (
    <motion.div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h2 className="text-2xl font-bold text-center">
          {isLogin ? "Iniciar Sesión" : "Registro de Usuario"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <Label>Nombre</Label>
                <Input
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label>Apellido</Label>
                <Input
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          )}

          <div>
            <Label>Correo</Label>
            <div className="relative">
              <Mail className="absolute w-4 h-4 text-gray-500 left-3 top-3" />
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="pl-9"
              />
            </div>
          </div>

          <div>
            <Label>Contraseña</Label>
            <div className="relative">
              <Lock className="absolute w-4 h-4 text-gray-500 left-3 top-3" />
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                required
                className="pl-9"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {isLogin ? <LogIn className="w-4 h-4 mr-2" /> : <Key className="w-4 h-4 mr-2" />}
            {isLogin ? "Entrar" : "Registrarse"}
          </Button>
        </form>

        <Button
          variant="link"
          onClick={() => setIsLogin(!isLogin)}
          className="w-full"
        >
          {isLogin
            ? "¿No tienes cuenta? Regístrate"
            : "¿Ya tienes cuenta? Inicia sesión"}
        </Button>
      </Card>
    </motion.div>
  )
}
