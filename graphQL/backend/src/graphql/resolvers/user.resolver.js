import { User } from "../../models/User.model.js";
import { Task } from "../../models/Task.model.js";
import { ROLES } from "../../constants/roles.js";

export const userResolver = {
    Query: {
        me: async (_, _, { user }) => {
            if(!user) return null;
            return User.findById(user.id);
        },

        users: async (_, _, { user }) => {
            requireRole(user, [ROLES.ADMIN]);
            return User.find();
        },
    },

    User: {
        tasks: async (parent) => {
            return Task.find({ createdBy: parent.id });
        },
    },
};