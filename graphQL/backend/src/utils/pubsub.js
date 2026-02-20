import { PubSub } from "graphql-subscriptions";

export const pubsub = new PubSub();


// EVENT CONSTANTS
export const EVENTS = {
    TASK_CREATED: "TASK_CREATED",
};