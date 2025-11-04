import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar tareas');
    } finally {
      setLoading(false);
    }
  }, []); 

  const createTask = async (data: CreateTaskDTO) => {
    try {
      await taskService.createTask(data);
      await fetchTasks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear tarea');
      throw err;
    }
  };

  const updateTask = async (id: number, data: UpdateTaskDTO) => {
    try {
      await taskService.updateTask(id, data);
      await fetchTasks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al actualizar tarea');
      throw err;
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await taskService.deleteTask(id);
      await fetchTasks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al eliminar tarea');
      throw err;
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]); 

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
};
