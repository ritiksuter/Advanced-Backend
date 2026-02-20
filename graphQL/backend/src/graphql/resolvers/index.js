import { authResolver } from "./auth.resolver.js";
import { userResolver } from "./user.resolver.js";
import { taskResolver } from "./task.resolver.js";


export const resolvers = {
  Query: {
    ...userResolver.Query,
    ...taskResolver.Query,
  },

  Mutation: {
    ...authResolver.Mutation,
    ...taskResolver.Mutation,
  },

  Subscription: {
    ...taskResolver.Subscription,
  },

  User: {
    ...userResolver.User,
  },

  Task: {
    ...taskResolver.Task,
  },
};