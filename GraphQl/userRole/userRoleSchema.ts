const { gql } = require('apollo-server-express');

export const userRoleSchema = gql`
  scalar JSON
  scalar Date

  type Query {
    getAllUserRoles: [UserRole!]!
    getUserRole(id: ID!): UserRole
  }

  type UserRole {
    id: ID!
    user_id: Int
    user_role: JSON!
    created_at: Date
    updated_at: Date
    company_id: Int
    users: [User]
  }

  type Mutation {
    createUserRole(input: UserRoleInput!): UserRole
    updateUserRole(id: ID!, input: UserRoleInput!): UserRole
    deleteUserRole(id: ID!): Boolean
  }

  input UserRoleInput {
    company_id: Int
    user_id: Int
    user_role: JSON!
  }
`;
