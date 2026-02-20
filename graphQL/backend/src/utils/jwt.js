import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};


export const getUserFromToken = (authHeader) => {
    try {
        if(!authHeader) return null;
        const token = authHeader.replace("Bearer", "");

        return jwt.verify(token, env.JWT_SECRET);
    }
    catch (error) {
        return null;
    }
}