import React from 'react';
import TaskCard from './TaskCard';
import type { Task } from '../../types/task.types';

interface TaskSectionProps {
  title: string;
  tasks: Task[];
  emptyMessage: string;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleStatus: (task: Task) => void;
  colorClass: string;
}

const TaskSection: React.FC<TaskSectionProps> = ({
  title,
  tasks,
  emptyMessage,
  onEdit,
  onDelete,
  onToggleStatus,
  colorClass,
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        {title}{' '}
        <span className={`text-sm px-3 py-1 rounded-full ${colorClass}`}>
          {tasks.length}
        </span>
      </h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-center py-8">{emptyMessage}</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        ))
      )}
    </div>
  );
};

export default TaskSection;
