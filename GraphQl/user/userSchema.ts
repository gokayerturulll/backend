const { gql } = require('apollo-server-express');

export const userSchema = gql`
scalar Date
  type Query {
    getAllUsers: [User!]!
    getUser (id: ID!): User
    getUserWithToken : TokenUser
    user_company(company_id: ID!): [Company]
  }

  type User {
    id: ID!
    user_name: String
    user_is_active: Int
    created_at: Date
    updated_at: Date
    company_id: Int
    user_password : String
    user_company : [Company]
    user_group: String
  }

  type TokenUser {
    status: Boolean
    id: ID!
    user_name: String!
    token: String!
  }

  type Mutation {
    createUser(input: UserInput!): User
    updateUser(id: ID!, input: UserInput!): User
    deleteUser(id: ID!): Boolean
}

  input UserInput {
    user_name: String
    user_is_active: Int
    company_id: Int
    user_password : String
    user_group: String
  }
`;
