const { gql } = require('apollo-server-express');

export const mapSchema = gql`
  scalar JSON
  scalar File
  scalar Date

  type Query {
    getAllMaps: [Map!]!
    getMap(id: String!): Map
    map_na_areas(map_id: ID!): [NegativeArea]
    map_anchor(company_id: ID!): [Anchor]
    map_company(company_id: ID!): [Company]
  }

  type Map {
    id: ID!
    company_id: Int
    map_name: String!
    image_url: String!
    image_size: JSON!
    created_at: Date
    updated_at: Date
    map_anchor: [Anchor]
    map_na_areas: [NegativeArea]
    map_company: [Company]
  }

  type Mutation {
    createMap(input: MapInput!): ID!
    updateMap(id: ID!, input: MapInput!): Map
    deleteMap(id: ID!): Boolean
  }

  input MapInput {
    map_name: String!
    image_url: String
    image_size: JSON!
  }
`;
