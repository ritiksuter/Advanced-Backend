import { User } from "../../models/User.model.js";
import { signToken } from "../../utils/jwt.js";


export const authResolver = {
    Mutation: {
        signup: async (_, { name, email, password }) => {
            const existingUser = await User.findOne({ email });
            if(existingUser) throw new Error("User already exists");

            const user = await User.create({ name, email, password });
            const token = signToken(user);

            return { token, user };
        },

        login: async (_, { email, password }) => {
            const user = await User.findOne({ email }).select("+password");
            if(!user) throw new Error("Invalid Credentials");

            const isMatch = await user.comparePassword(password);
            if(!isMatch) throw new Error("Invalid Credentials");

            const token = signToken(user);
            return { token, user };
        },
    },
};