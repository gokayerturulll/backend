const { gql } = require('apollo-server-express');

export const naZoneSchema = gql`
  scalar JSON
  scalar Date
  type Query {
    getAllNegativeAreas: [NegativeArea!]!
    getNegativeArea (mapId: Int!): [NegativeArea]
    na_zone_map(map_id: ID!): [NegativeArea]
  }

  type NegativeArea {
    id: ID!
    map_id: Int
    na_zone_name: String!
    na_zone_coords: String!
    na_code: Int
    created_at: Date
    company_id: Int
    updated_at: Date
    na_zone_map : [Map]
  }

  type Status {
    status: Boolean!
    message : String
  }

  type Mutation {
    createNegativeArea(input: NegativeAreaInput!): Status!
    updateNegativeArea(id: ID!, input: NegativeAreaInput!): NegativeArea
    deleteNegativeArea(id: ID!): Status!
}

  input NegativeAreaInput {
    zone_name : String!
    na_code: Int!
    zone_coords: JSON!
  }
`;


