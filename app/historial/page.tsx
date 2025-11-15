"use client"

import { useState, useEffect } from "react"
import LocalStorage from "@/lib/storage"
import { Estudiante, Registro } from "@/lib/storage"
import { useRouter } from "next/navigation"
import NavbarInferior from "@/components/NavbarInferior"

export default function HistorialEstudiantePage() {
  const [cedula, setCedula] = useState("")
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([])
  const [registros, setRegistros] = useState<Registro[]>([])
  const [modoOscuro, setModoOscuro] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Detecta si el usuario prefiere modo oscuro desde el sistema
    const darkModeMediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    setModoOscuro(darkModeMediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setModoOscuro(e.matches)
    }

    darkModeMediaQuery.addEventListener("change", handleChange)
    return () => darkModeMediaQuery.removeEventListener("change", handleChange)
  }, [])

  const cargarEstudiantes = () => {
    const allEstudiantes = LocalStorage.getEstudiantes()
    const allRegistros = LocalStorage.getRegistros()

    let filtrados = allEstudiantes
    if (cedula.trim() !== "") {
      filtrados = allEstudiantes.filter((e) => e.cedula.includes(cedula.trim()))
    }

    setEstudiantes(filtrados)
    setRegistros(allRegistros)
  }

  const obtenerActividades = (cedula: string) => {
    return registros
      .filter((r) => r.cedula === cedula)
      .map((r) => ({
        titulo: r.actividadTitulo,
        descripcion: r.descripcionActividad,
        fecha: r.fechaRegistro,
      }))
  }

  return (
    <main className={`min-h-screen p-4 pb-24 ${modoOscuro ? "bg-black text-white" : "bg-gradient-to-b from-red-600 to-red-800 text-white"}`}>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-center">Historial por Estudiante</h1>

        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Ingrese número de cédula"
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 w-full text-black"
          />
          <button
            onClick={cargarEstudiantes}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Mostrar Resultados
          </button>
        </div>

        <button
          onClick={() => router.back()}
          className="bg-white text-red-700 border border-red-600 hover:bg-red-100 px-4 py-2 rounded"
        >
          ← Regresar
        </button>

        {estudiantes.length > 0 ? (
          <div className="space-y-8">
            {estudiantes.map((estudiante, idx) => {
              const actividades = obtenerActividades(estudiante.cedula)
              return (
                <div
                  key={idx}
                  className="border border-gray-200 p-4 rounded shadow bg-white text-black space-y-4"
                >
                  <h2 className="text-lg font-semibold text-red-700">{estudiante.nombre} {estudiante.apellido}</h2>
                  <p><strong>Cédula:</strong> {estudiante.cedula}</p>
                  <p><strong>Registrado el:</strong> {new Date(estudiante.fechaRegistro).toLocaleString()}</p>

                  <h3 className="text-md font-bold mt-4">Actividades Realizadas</h3>
                  {actividades.length > 0 ? (
                    <ul className="list-disc list-inside space-y-2">
                      {actividades.map((act, index) => (
                        <li key={index}>
                          <strong>{act.titulo}</strong> - {act.descripcion}<br />
                          <span className="text-sm text-gray-600">
                            Fecha: {new Date(act.fecha).toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No se han registrado actividades aún.</p>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <p className="text-center">Presiona el botón para mostrar resultados o verifica la cédula ingresada.</p>
        )}
      </div>

      <NavbarInferior />
    </main>
  )
}
