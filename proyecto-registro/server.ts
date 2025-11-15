// @ts-nocheck
import express from "express"
import next from "next"
import session from "express-session"
import pgSession from "connect-pg-simple"
import { Pool } from "pg"
import { initDB } from "./lib/db"

const dev = process.env.NODE_ENV !== "production"
const app = next({ dev })
const handle = app.getRequestHandler()
const port = 3000

// Configuración de la conexión a PostgreSQL para las sesiones
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "aulasensorial",
  password: "FfSantdmm,44",
  port: 5432,
})

const PostgresStore = pgSession(session)
const sessionStore = new PostgresStore({
  pool,
  tableName: "session",
})

// Inicializar la aplicación
;(async () => {
  try {
    // Inicializar la base de datos
    await initDB()

    // Preparar la aplicación Next.js
    await app.prepare()

    const server = express()

    // Configurar middleware de sesión
    server.use(
      session({
        store: sessionStore,
        secret: "aula_sensorial_secret_key",
        resave: false,
        saveUninitialized: false,
        cookie: {
          maxAge: 30 * 24 * 60 * 60 * 1000, // 30 días
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
        },
      })
    )

    // Middleware para parsear JSON
    server.use(express.json())

    // Middleware para parsear formularios
    server.use(express.urlencoded({ extended: true }))

    // API Routes
    server.post("/api/login", function(req, res) {
      const { email, password } = req.body
      const { verificarCredenciales } = require("./lib/auth")
      
      verificarCredenciales(email, password)
        .then(usuario => {
          if (!usuario) {
            return res.status(401).json({ error: "Credenciales inválidas" })
          }
          req.session.usuario = usuario
          res.status(200).json({ success: true, usuario })
        })
        .catch(error => {
          console.error("Error en inicio de sesión:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para registrar usuario
    server.post("/api/registro", function(req, res) {
      const { nombre, apellido, email, password } = req.body
      const { registrarUsuario } = require("./lib/auth")
      
      registrarUsuario(nombre, apellido, email, password)
        .then(usuario => {
          res.status(201).json({ success: true, usuario })
        })
        .catch(error => {
          console.error("Error en registro:", error)
          if (error.message === "Este correo electrónico ya está registrado") {
            return res.status(400).json({ error: error.message })
          }
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para cerrar sesión
    server.post("/api/logout", function(req, res) {
      req.session.destroy(function(err) {
        if (err) {
          return res.status(500).json({ error: "Error al cerrar sesión" })
        }
        res.status(200).json({ success: true })
      })
    })

    // Ruta para obtener el usuario actual
    server.get("/api/usuario", function(req, res) {
      if (!req.session.usuario) {
        return res.status(401).json({ error: "No autenticado" })
      }
      res.status(200).json({ usuario: req.session.usuario })
    })

    // Ruta para obtener actividades
    server.get("/api/actividades", function(req, res) {
      const { obtenerActividades } = require("./lib/actividades")
      
      obtenerActividades()
        .then(actividades => {
          res.status(200).json({ actividades })
        })
        .catch(error => {
          console.error("Error al obtener actividades:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para obtener estudiantes
    server.get("/api/estudiantes", function(req, res) {
      const { obtenerEstudiantes } = require("./lib/estudiantes")
      
      obtenerEstudiantes()
        .then(estudiantes => {
          res.status(200).json({ estudiantes })
        })
        .catch(error => {
          console.error("Error al obtener estudiantes:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para crear estudiante
    server.post("/api/estudiantes", function(req, res) {
      const { nombre, apellido, cedula, edad } = req.body
      const { crearEstudiante } = require("./lib/estudiantes")
      
      crearEstudiante(nombre, apellido, cedula, edad)
        .then(estudiante => {
          res.status(201).json({ estudiante })
        })
        .catch(error => {
          console.error("Error al crear estudiante:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para eliminar estudiante
    server.delete("/api/estudiantes/:id", function(req, res) {
      const { id } = req.params
      const { eliminarEstudiante } = require("./lib/estudiantes")
      
      eliminarEstudiante(Number(id))
        .then(() => {
          res.status(200).json({ success: true })
        })
        .catch(error => {
          console.error("Error al eliminar estudiante:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para obtener registros por cédula
    server.get("/api/registros/:cedula", function(req, res) {
      const { cedula } = req.params
      const { obtenerRegistrosPorCedula } = require("./lib/estudiantes")
      
      obtenerRegistrosPorCedula(cedula)
        .then(registros => {
          res.status(200).json({ registros })
        })
        .catch(error => {
          console.error("Error al obtener registros:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para crear registro
    server.post("/api/registros", function(req, res) {
      const { crearRegistro, obtenerUltimoNumeroRegistro } = require("./lib/estudiantes")
      
      obtenerUltimoNumeroRegistro()
        .then(ultimoNumero => {
          const nuevoNumero = ultimoNumero + 1
          
          // Crear el registro con el nuevo número
          return crearRegistro({
            ...req.body,
            numero_registro: nuevoNumero,
          })
        })
        .then(registro => {
          res.status(201).json({ registro })
        })
        .catch(error => {
          console.error("Error al crear registro:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Ruta para eliminar registro
    server.delete("/api/registros/:id", function(req, res) {
      const { id } = req.params
      const { eliminarRegistro } = require("./lib/estudiantes")
      
      eliminarRegistro(Number(id))
        .then(() => {
          res.status(200).json({ success: true })
        })
        .catch(error => {
          console.error("Error al eliminar registro:", error)
          res.status(500).json({ error: "Error en el servidor" })
        })
    })

    // Manejar todas las demás rutas con Next.js
    server.all("*", (req, res) => {
      return handle(req, res)
    })

    // Iniciar el servidor
    server.listen(port, () => {
      console.log(`> Servidor listo en http://localhost:${port}`)
    })
  } catch (error) {
    console.error("Error al iniciar la aplicación:", error)
    process.exit(1)
  }
})()