const { gql } = require('apollo-server-express');

export const companySchema = gql`
scalar Date
  type Query {
    getAllCompanies: [Company!]!
    getCompany (id: ID!): Company
    company_map (company_id: ID!): [Map]
    company_user (user_id: ID!): [User]
    company_anchor (anchor_id: ID!): [Anchor]
  }

  type Company {
    id: ID!
    company_name: String!
    company_is_active: Int!
    created_at: Date
    updated_at: Date
    company_logo: String
    company_contact : String
    company_official : String
    company_details : String
    company_map : [Map]
    company_user: [User]
    company_anchor : [Anchor]
  }

  type Mutation {
    createCompany(input: CompanyInput!): Company
    updateCompany(id: ID!, input: CompanyInput!): Company
    deleteCompany(id: ID!): Boolean
  }

  input CompanyInput {
    company_name: String
    company_is_active: Int
    company_logo: String
    company_contact : String
    company_official : String
    company_details : String
  }
`;
