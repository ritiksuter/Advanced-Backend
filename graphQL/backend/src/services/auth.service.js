import { User } from "../models/User.model.js";
import { signToken } from "../utils/jwt.js";

export const authService = {
  async signup({ name, email, password }) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const token = signToken(user);

    return { token, user };
  },

  async login({ email, password }) {
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    const token = signToken(user);

    return { token, user };
  },
};
