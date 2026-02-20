import { requireAuth } from "../../middlewares/auth.middleware.js";
import { Task } from "../../models/Task.model.js";
import { pubsub, EVENTS } from "../../utils/pubsub.js";

export const taskResolver = {
    Query: {
        tasks: async (_, _, { user }) => {
            requireAuth(user);
            return Task.find({ createdBy: user.id });
        },

        task: async (_, { id }, { user }) => {
            requireAuth(user);
            return Task.findOne({ _id: id, createdBy: user.id });
        }
    },

    Mutation: {
        createTask: async (_, {title, description}, {user}) => {
            requireAuth(user);

            const task = await task.create({
                title,
                description,
                createdBy: user.id,
            });

            pubsub.publish(EVENTS.TASK_CREATED, {taskCreated: task});

            return task;
        },

        updateTaskStatus: async (_, {id, status}, {user}) => {
            requireAuth(user);

            return Task.findOneAndUpdate(
                {_id: id, createdBy: user.id},
                {status},
                {new: true},
            );
        },

        deleteTask: async (_, {id}, {user}) => {
            requireAuth(user);

            const result = await Task.deleteOne({
                _id: id,
                createdBy: user.id,
            });

            return result.deletedCount === 1;
        },
    },

    Subscription: {
        taskCreated: {
            subscribe: () => pubsub.asyncIterator([EVENTS.TASK_CREATED]),
        },
    },

    Task: {
        createdBy: async (parent, _, {loaders}) => {
            return parent.populate("createdBy");
        },
    },
};