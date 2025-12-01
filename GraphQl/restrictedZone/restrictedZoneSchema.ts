const { gql } = require('apollo-server-express');

export const restrictedZoneSchema = gql`
  scalar JSON
  scalar Date
  type Query {
    getAllRestrictedZones: [RestrictedZone!]!
    getRestrictedZone (mapId: Int!): [RestrictedZone]
    restricted_zone_map(map_id: ID!): [RestrictedZone]
  }

  type RestrictedZone {
    id: ID!
    map_id: Int
    restricted_zone_name: String!
    restricted_zone_coords: String!
    restricted_zone_is_active: String!
    created_at: Date
    company_id: Int
    updated_at: Date
    restricted_zone_map : [Map]
  }

  type Mutation {
    createRestrictedZone(input: RestrictedZoneInput!): RestrictedZone
    updateRestrictedZone(id: ID!, input: RestrictedZoneInput!): RestrictedZone
    deleteRestrictedZone(id: ID!): Boolean
}

  input RestrictedZoneInput {
    zone_name : String!
    company_id: Int
    zone_coords: JSON!
    zone_is_active: Int!
  }
`;
