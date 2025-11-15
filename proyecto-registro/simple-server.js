const express = require('express');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const port = 3001; // Cambiado a 3001 para evitar conflictos

app.prepare().then(() => {
  const server = express();

  // Manejar todas las rutas con Next.js
  server.all('*', (req, res) => {
    return handle(req, res);
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Servidor listo en http://localhost:${port}`);
  });
}).catch(err => {
  console.error('Error al iniciar la aplicación:', err);
  process.exit(1);
});