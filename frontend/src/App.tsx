import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useTasks } from './hooks/useTasks';
import Layout from './components/layout/Layout';
import Loader from './components/layout/Loader';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import TaskForm from './components/tasks/TaskForm';
import TaskList from './components/tasks/TaskList';
import type { Task, CreateTaskDTO } from './types/task.types';

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { tasks, loading, createTask, updateTask, deleteTask } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showRegister, setShowRegister] = useState(false);

  const handleCreateTask = async (data: CreateTaskDTO) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
      setEditingTask(null);
    } else {
      await createTask(data);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar esta tarea?')) return;
    await deleteTask(id);
  };

  const handleToggleStatus = async (task: Task) => {
    await updateTask(task.id, {
      estado: task.estado === 'pendiente' ? 'completada' : 'pendiente', 
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-gray-100 to-white-500">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
          {showRegister ? (
            <Register onSwitchToLogin={() => setShowRegister(false)} />
          ) : (
            <Login onSwitchToRegister={() => setShowRegister(true)} />
          )}
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <TaskForm
            onSubmit={handleCreateTask}
            editingTask={editingTask}
            onCancelEdit={() => setEditingTask(null)}
          />
        </div>

        <div className="lg:col-span-2">
          {loading ? (
            <Loader />
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
              onToggleStatus={handleToggleStatus}
            />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;