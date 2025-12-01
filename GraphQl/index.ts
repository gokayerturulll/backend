import { companySchema } from './company/companySchema';
import { companyResolver } from './company/companyResolver';
import { mapSchema } from './map/mapSchema';
import { mapResolver } from './map/mapResolver';
import { restrictedZoneSchema } from './restrictedZone/restrictedZoneSchema';
import { restrictedZoneResolver } from './restrictedZone/restrictedZoneResolver';
import { userSchema } from './user/userSchema';
import { userResolver } from './user/userResolver';
import { userRoleSchema } from './userRole/userRoleSchema';
import { userRoleResolver } from './userRole/userRoleResolver';
import { anchorSchema } from './anchor/anchorSchema';
import { anchorResolver } from './anchor/anchorResolver';
import { naZoneResolver } from './negativeArea/naZoneResolver';
import { naZoneSchema } from './negativeArea/naZoneSchema';

module.exports = {
  typeDefs: [
    anchorSchema,
    userSchema,
    mapSchema,
    companySchema,
    restrictedZoneSchema,
    userRoleSchema,
    naZoneSchema,
  ],
  resolvers: [
    anchorResolver,
    userResolver,
    mapResolver,
    companyResolver,
    restrictedZoneResolver,
    userRoleResolver,
    naZoneResolver,
  ],
};
