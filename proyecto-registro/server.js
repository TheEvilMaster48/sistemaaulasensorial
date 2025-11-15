const express = require("express");
const next = require("next");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const { Pool } = require("pg");

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
const port = 3000;

// Configuración de la conexión a PostgreSQL para las sesiones
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "aulasensorial",
  password: "FfSantdmm,44",
  port: 5432,
});

const sessionStore = new pgSession({
  pool,
  tableName: "session",
});

// Inicializar la aplicación
(async () => {
  try {
    // Preparar la aplicación Next.js
    await app.prepare();

    const server = express();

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
    );

    // Middleware para parsear JSON
    server.use(express.json());

    // Middleware para parsear formularios
    server.use(express.urlencoded({ extended: true }));

    // Manejar todas las rutas con Next.js
    server.all("*", (req, res) => {
      return handle(req, res);
    });

    // Iniciar el servidor
    server.listen(port, () => {
      console.log(`> Servidor listo en http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error al iniciar la aplicación:", error);
    process.exit(1);
  }
})();