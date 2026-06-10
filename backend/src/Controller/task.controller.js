import mongoose from "mongoose";
import taskModel from "../Models/task.model.js";

const allowedStatusTransitions = {
      Pending: ["Active"],
      Active: ["Completed"],
      Completed: [],
};

function validateStatusTransition(currentStatus, nextStatus) {
      if (!nextStatus || nextStatus === currentStatus) {
            return null;
      }

      const allowedNextStatuses = allowedStatusTransitions[currentStatus] || [];

      if (!allowedNextStatuses.includes(nextStatus)) {
            return `Status can only move from ${currentStatus} to ${allowedNextStatuses.join(", ") || "no further state"}`;
      }

      return null;
}

export async function createTask(req, res, next) {
      try {
            const { title, description } = req.body;

            if (!title || typeof title !== "string" || !title.trim()) {
                  return res.status(400).json({
                        message: "Title is required",
                  });
            }

            const task = await taskModel.create({
                  title: title.trim(),
                  description,
                  userId: req.user._id,
            });

            return res.status(201).json({
                  message: "Task created successfully",
                  task,
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}

export async function getMyTasks(req, res, next) {
      try {
            const tasks = await taskModel
                  .find({ userId: req.user._id })
                  .sort({ createdAt: -1 });

            return res.status(200).json({
                  message: "Tasks fetched successfully",
                  count: tasks.length,
                  tasks,
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}

export async function updateTask(req, res, next) {
      try {
            const { taskId } = req.params;
            const { title, description, status } = req.body;

            if (!mongoose.Types.ObjectId.isValid(taskId)) {
                  return res.status(400).json({
                        message: "Invalid task id",
                  });
            }

            const task = await taskModel.findOne({
                  _id: taskId,
                  userId: req.user._id,
            });

            if (!task) {
                  return res.status(404).json({
                        message: "Task not found",
                  });
            }

            if (title !== undefined) {
                  if (typeof title !== "string" || !title.trim()) {
                        return res.status(400).json({
                              message: "Title cannot be empty",
                        });
                  }

                  task.title = title.trim();
            }

            if (description !== undefined) {
                  task.description = description;
            }

            if (status !== undefined) {
                  const statusError = validateStatusTransition(task.status, status);

                  if (statusError) {
                        return res.status(400).json({
                              message: statusError,
                        });
                  }

                  task.status = status;
            }

            await task.save();

            return res.status(200).json({
                  message: "Task updated successfully",
                  task,
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}

export async function updateTaskStatus(req, res, next) {
      try {
            const { taskId } = req.params;
            const { status } = req.body;

            if (!mongoose.Types.ObjectId.isValid(taskId)) {
                  return res.status(400).json({
                        message: "Invalid task id",
                  });
            }

            if (!status) {
                  return res.status(400).json({
                        message: "Status is required",
                  });
            }

            const task = await taskModel.findOne({
                  _id: taskId,
                  userId: req.user._id,
            });

            if (!task) {
                  return res.status(404).json({
                        message: "Task not found",
                  });
            }

            const statusError = validateStatusTransition(task.status, status);

            if (statusError) {
                  return res.status(400).json({
                        message: statusError,
                  });
            }

            task.status = status;
            await task.save();

            return res.status(200).json({
                  message: "Task status updated successfully",
                  task,
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}

export async function deleteTask(req, res, next) {
      try {
            const { taskId } = req.params;

            if (!mongoose.Types.ObjectId.isValid(taskId)) {
                  return res.status(400).json({
                        message: "Invalid task id",
                  });
            }

            const deletedTask = await taskModel.findOneAndDelete({
                  _id: taskId,
                  userId: req.user._id,
            });

            if (!deletedTask) {
                  return res.status(404).json({
                        message: "Task not found",
                  });
            }

            return res.status(200).json({
                  message: "Task deleted successfully",
                  task: deletedTask,
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}
