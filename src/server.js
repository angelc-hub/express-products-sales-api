import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { initDb } from './config/db.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await initDb();
    console.log('Tabla products verificada/creada correctamente.');

    app.listen(PORT, () => {
      console.log(`Servidor iniciado en http://localhost:${PORT}`);
      console.log(`Swagger UI disponible en http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('Error al inicializar la aplicación:', error);
    process.exit(1);
  }
};

startServer();