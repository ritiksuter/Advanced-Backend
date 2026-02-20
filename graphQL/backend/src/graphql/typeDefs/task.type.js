import { gql } from "graphql-tag";

export const taskTypeDefs = gql`
  type Task {
    id: ID!
    title: String!
    description: String
    status: TaskStatus!
    createdBy: User!
    createdAt: String!
    updatedAt: String!
  }

  extend type Query {
    tasks: [Task!]!
    task(id: ID!): Task
  }

  extend type Mutation {
    createTask(title: String!, description: String): Task!
    updateTaskStatus(id: ID!, status: TaskStatus!): Task!
    deleteTask(id: ID!): Boolean!
  }

  extend type Subscription {
    taskCreated: Task!
  }
`;
