import { Router } from "express";
import * as taskController from "../Controller/task.controller.js";
import authMiddleware from "../Middleware/auth.middleware.js";

const taskRouter = Router();

taskRouter.use(authMiddleware);
taskRouter.post("/", taskController.createTask);
taskRouter.get("/my-tasks", taskController.getMyTasks);
taskRouter.patch("/:taskId", taskController.updateTask);
taskRouter.patch("/:taskId/status", taskController.updateTaskStatus);
taskRouter.delete("/:taskId", taskController.deleteTask);

export default taskRouter;
