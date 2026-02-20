import { Task } from "../models/Task.model.js";
import { pubsub, EVENTS } from "../utils/pubsub.js";

export const taskService = {
  async getTasks(user) {
    if (!user) throw new Error("Unauthorized");

    return Task.find({ createdBy: user.id });
  },

  async getTaskById(user, taskId) {
    if (!user) throw new Error("Unauthorized");

    return Task.findOne({
      _id: taskId,
      createdBy: user.id,
    });
  },

  async createTask(user, { title, description }) {
    if (!user) throw new Error("Unauthorized");

    const task = await Task.create({
      title,
      description,
      createdBy: user.id,
    });

    // Publish real-time event
    pubsub.publish(EVENTS.TASK_CREATED, {
      taskCreated: task,
    });

    return task;
  },

  async updateTaskStatus(user, { id, status }) {
    if (!user) throw new Error("Unauthorized");

    return Task.findOneAndUpdate(
      { _id: id, createdBy: user.id },
      { status },
      { new: true }
    );
  },

  async deleteTask(user, taskId) {
    if (!user) throw new Error("Unauthorized");

    const result = await Task.deleteOne({
      _id: taskId,
      createdBy: user.id,
    });

    return result.deletedCount === 1;
  },
};
