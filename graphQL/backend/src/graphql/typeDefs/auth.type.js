import { gql } from "graphql-tag";

export const authTypeDefs = gql`
  type AutoPayload {
    token: String!
    user: USER!
  }
`;
