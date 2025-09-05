import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask
} from '../controllers/taskController.js';

const router = Router();

router.route('/')
  .get(asyncHandler(getTasks))
  .post(asyncHandler(createTask));

router.route('/:id')
  .get(asyncHandler(getTask))
  .patch(asyncHandler(updateTask))
  .delete(asyncHandler(deleteTask));

export default router;