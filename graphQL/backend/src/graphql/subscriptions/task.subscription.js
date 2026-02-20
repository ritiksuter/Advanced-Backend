import { pubsub, EVENTS } from "../../utils/pubsub.js";

export const taskSubscription = {
  Subscription: {
    taskCreated: {
      subscribe: () => pubsub.asyncIterator([EVENTS.TASK_CREATED]),
    },
  },
};