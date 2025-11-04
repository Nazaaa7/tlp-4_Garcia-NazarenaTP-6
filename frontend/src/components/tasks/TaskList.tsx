import React from 'react';
import TaskSection from './TaskSection';
import type { Task } from '../../types/task.types';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleStatus: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete, onToggleStatus }) => {
  const pendientes = tasks.filter((t) => t.estado === 'pendiente'); 
  const completadas = tasks.filter((t) => t.estado === 'completada'); 

  return (
    <div className="space-y-6">
      <TaskSection
        title="Pendientes"
        tasks={pendientes}
        emptyMessage="No hay tareas pendientes "
        onEdit={onEdit}
        onDelete={onDelete}
        onToggleStatus={onToggleStatus}
        colorClass="bg-indigo-100 text-indigo-800"
      />

      <TaskSection
        title="Completadas"
        tasks={completadas}
        emptyMessage="Aún no hay tareas completadas"
        onEdit={onEdit}
        onDelete={onDelete}
        onToggleStatus={onToggleStatus}
        colorClass="bg-green-100 text-green-800"
      />
    </div>
  );
};

export default TaskList;
