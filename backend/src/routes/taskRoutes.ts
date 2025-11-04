import { Router } from 'express';
import { authenticateToken } from '../middleware/authMiddleware';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/TaskControllers';

const taskRouter = Router();

taskRouter.use(authenticateToken);

taskRouter.get('/', getTasks);
taskRouter.post('/', createTask);
taskRouter.put('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);

export default taskRouter;
