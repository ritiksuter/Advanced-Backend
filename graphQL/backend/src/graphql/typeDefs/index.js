import { gql } from "graphql-tag";

import { commonTypeDefs } from "./common.type.js";
import { authTypeDefs } from "./auth.type.js";
import { userTypeDefs } from "./user.type.js";
import { taskTypeDefs } from "./task.type.js";

export const typeDefs = gql`
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }

  type Subscription {
    _empty: String
  }

  ${commonTypeDefs}
  ${authTypeDefs}
  ${userTypeDefs}
  ${taskTypeDefs}
`;
