import { ROLES } from "../constants/roles.js";

export const requireAuth = (user) => {
  if (!user) {
    throw new Error("Authentication required");
  }
};


export const requireRole = (user, allowedRoles = []) => {
  if (!user) {
    throw new Error("Authentication required");
  }

  if (!allowedRoles.includes(user.role)) {
    throw new Error("Access denied");
  }
};


export const requireOwnership = (user, resourceUserId) => {
  if (!user) {
    throw new Error("Authentication required");
  }

  if (user.id !== resourceUserId.toString()) {
    throw new Error("Not authorized to access this resource");
  }
};