export type TaskStatusType = 'pendiente' | 'completada';

export interface Task {
  id: number;
  titulo: string;
  descripcion: string;
  estado: TaskStatusType;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateTaskDTO {
  titulo: string;
  descripcion: string;
}

export interface UpdateTaskDTO {
  titulo?: string;
  descripcion?: string;
  estado?: TaskStatusType;
}
