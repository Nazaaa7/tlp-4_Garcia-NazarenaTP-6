import React from 'react';
import { Button } from '../common';
import type { Task } from '../../types/task.types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleStatus: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const isCompleted = task.estado === 'completada';

  return (
    <div
      className={`p-4 rounded-lg shadow-md mb-3 transition ${
        isCompleted
          ? 'bg-green-50 border-l-4 border-green-500'
          : 'bg-white border-l-4 border-indigo-500'
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3
            className={`text-lg font-semibold ${
              isCompleted ? 'line-through text-gray-500' : 'text-gray-800'
            }`}
          >
            {task.titulo}
          </h3>
          <p className="text-gray-600 mt-1">{task.descripcion}</p>
        </div>
        
        <div className="flex gap-2 ml-4">
          <Button
            onClick={() => onToggleStatus(task)}
            variant={isCompleted ? 'warning' : 'success'}
            className="!px-3 !py-1 text-sm"
            title={isCompleted ? 'Marcar como pendiente' : 'Marcar como completada'}
          >
            {isCompleted ? 'Completado' : 'Completar'}
          </Button>
          
          <Button
            onClick={() => onEdit(task)}
            variant="primary"
            className="!px-3 !py-1 text-sm !bg-blue-500 hover:!bg-blue-600"
          >
            Editar
          </Button>
          
          <Button
            onClick={() => onDelete(task.id)}
            variant="danger"
            className="!px-3 !py-1 text-sm"
          >
            Eliminar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
