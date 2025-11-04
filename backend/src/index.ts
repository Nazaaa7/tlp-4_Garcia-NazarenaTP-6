import dotenv from 'dotenv';
dotenv.config();

import express, { Application } from 'express';
import cors from 'cors';
import { AppDataSource } from './config/database';
import authRoutes from './routes/authRoutes';
import taskRoutes from './routes/taskRoutes';

const app: Application = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Backend funcionando correctamente' });
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log(' Base de datos conectada exitosamente');
    app.listen(PORT, () => {
      console.log(` Servidor corriendo en puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(' Error al conectar con la base de datos:', error);
    process.exit(1);
  });
