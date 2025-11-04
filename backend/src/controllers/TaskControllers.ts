import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Task } from '../models/Task.model';

const taskRepository = AppDataSource.getRepository(Task);

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = Number(req.user!.id); // ✅ Convertir a número
    const tasks = await taskRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error al obtener tareas:', error);
    res.status(500).json({ message: 'Error al obtener tareas' });
  }
};

export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { titulo, descripcion } = req.body;
    const userId = Number(req.user!.id); // ✅ Convertir a número

    if (!titulo || !descripcion) {
      res.status(400).json({ message: 'Título y descripción son requeridos' });
      return;
    }

    const task = taskRepository.create({
      titulo,
      descripcion,
      userId, // ✅ Ahora es number
      estado: 'pendiente',
    });

    await taskRepository.save(task);
    res.status(201).json(task);
  } catch (error) {
    console.error('Error al crear tarea:', error);
    res.status(500).json({ message: 'Error al crear tarea' });
  }
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id); // ✅ Convertir a número
    const { titulo, descripcion, estado } = req.body;
    const userId = Number(req.user!.id); // ✅ Convertir a número

    const task = await taskRepository.findOne({ where: { id, userId } });
    if (!task) {
      res.status(404).json({ message: 'Tarea no encontrada' });
      return;
    }

    if (titulo) task.titulo = titulo;
    if (descripcion) task.descripcion = descripcion;
    if (estado) task.estado = estado;

    await taskRepository.save(task);
    res.status(200).json(task);
  } catch (error) {
    console.error('Error al actualizar tarea:', error);
    res.status(500).json({ message: 'Error al actualizar tarea' });
  }
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id); // ✅ Convertir a número
    const userId = Number(req.user!.id); // ✅ Convertir a número

    const task = await taskRepository.findOne({ where: { id, userId } });
    if (!task) {
      res.status(404).json({ message: 'Tarea no encontrada' });
      return;
    }

    await taskRepository.remove(task);
    res.status(200).json({ message: 'Tarea eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar tarea:', error);
    res.status(500).json({ message: 'Error al eliminar tarea' });
  }
};
