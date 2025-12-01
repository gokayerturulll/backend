const { gql } = require('apollo-server-express');

export const anchorSchema = gql`
  scalar Date
  type Query {
    getAllAnchors: [Anchor!]!
    getAnchor(id: ID!, companyId: ID!): [Anchor]
    anchor_device(device_id: ID!): [Anchor]
    anchor_company(company_id: ID!): [Company]
  }

  type Anchor {
    id: ID!
    cam_id: String
    cam_name: String
    cam_coords: String
    cam_mapid: Int
    cam_degree: String
    company_id: Int
    cam_is_active: Int
    created_at: Date
    updated_at: Date
    anchor_company: [Company]
  }


  type Mutation {
    createAnchor(input: AnchorInput!): Anchor
    updateAnchor(id: ID!, input: AnchorInput!): Anchor
    deleteAnchor(id: ID!): Boolean
    transferConfig(data: TransferConfigInput!): Boolean
  }

  input TransferConfigInput {
    where: ID!
    to: [ID!]!
  }

  input AnchorInput {
    cam_name: String
    cam_is_active: Int
    cam_id: String
    company_id: Int
    cam_mapid: ID
    cam_coords: String
    cam_degree: Int
  }
`;
