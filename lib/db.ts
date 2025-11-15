import { Pool } from "pg"

// Configuración de la conexión a PostgreSQL
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "aulasensorial",
  password: "FfSantdmm,44", // Contraseña actualizada
  port: 5432,
})

// Función para ejecutar consultas SQL
export async function query(text: string, params?: any[]) {
  try {
    const start = Date.now()
    const res = await pool.query(text, params)
    const duration = Date.now() - start
    console.log("Consulta ejecutada", { text, duration, rows: res.rowCount })
    return res
  } catch (error) {
    console.error("Error al ejecutar consulta:", error)
    throw error
  }
}

// Función para inicializar la base de datos
export async function initDB() {
  try {
    // Crear tabla de usuarios
    await query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        apellido VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Crear tabla de actividades
    await query(`
      CREATE TABLE IF NOT EXISTS actividades (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(100) NOT NULL,
        descripcion TEXT,
        icono VARCHAR(50),
        color VARCHAR(50),
        bg_color VARCHAR(50),
        border_color VARCHAR(50),
        imagen VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Crear tabla de estudiantes
    await query(`
      CREATE TABLE IF NOT EXISTS estudiantes (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        apellido VARCHAR(100) NOT NULL,
        cedula VARCHAR(20) UNIQUE NOT NULL,
        edad INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Crear tabla de registros
    await query(`
      CREATE TABLE IF NOT EXISTS registros (
        id SERIAL PRIMARY KEY,
        numero_registro INTEGER NOT NULL,
        cedula VARCHAR(20) NOT NULL,
        nombres VARCHAR(100) NOT NULL,
        apellidos VARCHAR(100) NOT NULL,
        hora_sesion VARCHAR(10),
        actividad_id INTEGER,
        tiempo_transcurrido VARCHAR(20),
        tiempo_inicio VARCHAR(20),
        tiempo_fin VARCHAR(20),
        fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        descripcion_actividad TEXT,
        estado_iniciado BOOLEAN DEFAULT FALSE,
        estado_valor_logros BOOLEAN DEFAULT FALSE,
        estado_terminado BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (actividad_id) REFERENCES actividades(id) ON DELETE SET NULL,
        FOREIGN KEY (cedula) REFERENCES estudiantes(cedula) ON DELETE CASCADE
      )
    `)

    // Insertar actividades predefinidas si no existen
    const actividadesExistentes = await query("SELECT COUNT(*) FROM actividades")
    if (actividadesExistentes.rows[0].count === "0") {
      await query(`
        INSERT INTO actividades (titulo, descripcion, icono, color, bg_color, border_color, imagen) VALUES
        ('Laberinto', 'Actividad de laberinto para desarrollar habilidades motoras y resolución de problemas.', 'Puzzle', 'text-purple-600', 'bg-purple-100 dark:bg-purple-900/30', 'border-purple-300 dark:border-purple-700', '/winding-path-challenge.png'),
        ('Cuerdas', 'Actividades con cuerdas para mejorar la coordinación y el equilibrio.', 'Layers', 'text-yellow-600', 'bg-yellow-100 dark:bg-yellow-900/30', 'border-yellow-300 dark:border-yellow-700', '/colorful-rope-activity.png'),
        ('Camino', 'Recorrido de caminos sensoriales para estimular los sentidos.', 'Footprints', 'text-blue-600', 'bg-blue-100 dark:bg-blue-900/30', 'border-blue-300 dark:border-blue-700', '/outdoor-sensory-garden.png'),
        ('Burbujas', 'Juegos con burbujas para estimular la vista y la coordinación.', 'Droplets', 'text-green-600', 'bg-green-100 dark:bg-green-900/30', 'border-green-300 dark:border-green-700', '/colorful-bubble-play.png'),
        ('Cubos', 'Actividades con cubos para desarrollar habilidades de construcción y coordinación.', 'Dices', 'text-cyan-600', 'bg-cyan-100 dark:bg-cyan-900/30', 'border-cyan-300 dark:border-cyan-700', '/colorful-construction.png'),
        ('Panel Sensorial', 'Panel con diferentes texturas y elementos para estimular los sentidos.', 'Shapes', 'text-orange-600', 'bg-orange-100 dark:bg-orange-900/30', 'border-orange-300 dark:border-orange-700', '/diverse-sensory-evaluation.png')
      `)
    }

    console.log("Base de datos inicializada correctamente")
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error)
    throw error
  }
}
