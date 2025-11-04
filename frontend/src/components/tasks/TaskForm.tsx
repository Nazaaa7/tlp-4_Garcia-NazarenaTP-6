import React, { useState, useEffect } from 'react';
import { Button, Input, TextArea } from '../common';
import type { Task, CreateTaskDTO } from '../../types/task.types';

interface TaskFormProps {
  onSubmit: (data: CreateTaskDTO) => Promise<void>;
  editingTask: Task | null;
  onCancelEdit: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, editingTask, onCancelEdit }) => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setTitulo(editingTask.titulo);
      setDescripcion(editingTask.descripcion);
    }
  }, [editingTask]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !descripcion.trim()) return;

    setLoading(true);
    try {
      await onSubmit({ titulo, descripcion });
      setTitulo('');
      setDescripcion('');
    } catch (error) {
      console.error('Error al guardar tarea:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setTitulo('');
    setDescripcion('');
    onCancelEdit();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {editingTask ? ' Editar Tarea' : ' Nueva Tarea'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          placeholder="Título de la tarea"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        
        <TextArea
          placeholder="Descripción detallada"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          rows={5}
          required
        />
        
        <div className="flex gap-2">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={loading}
          >
            {editingTask ? 'Actualizar' : 'Crear Tarea'}
          </Button>
          
          {editingTask && (
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
            >
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
