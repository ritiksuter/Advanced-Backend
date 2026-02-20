import { gql } from "graphql-tag";

export const userTypeDefs = gql`
    type User {
        id: ID!
        name: String!
        email: String!
        role: Role!
        tasks: [Task!]
        createdAt: String!
        updatedAt: String!
    }

    extend type Query {
        me: User
        users: [User!]!
    }
`;