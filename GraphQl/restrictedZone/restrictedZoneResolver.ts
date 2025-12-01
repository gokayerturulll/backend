const database = require('../../database/database').connection;
const { getUserWithTokenHelper } = require('../../helpers/checkToken');

export const restrictedZoneResolver = {
  Mutation: {
    createRestrictedZone: async (parent: any, args: any) => {
      const newRestrictedZone = args.input;
      const result = await database('restricted_zone').insert(
        newRestrictedZone
      );
      const insertedRestrictedZone = await database('restricted_zone')
        .select('*')
        .where({ id: result[0] });
      return insertedRestrictedZone[0];
    },
    updateRestrictedZone: async (parent: any, args: any) => {
      const { id, input } = args;
      await database('restricted_zone').where({ id }).update(input);
      const updatedRestrictedZone = await database('restricted_zone')
        .select('*')
        .where({ id });
      return updatedRestrictedZone[0];
    },
    deleteRestrictedZone: async (parent: any, args: any) => {
      const { id } = args;
      const result = await database('restricted_zone').where({ id }).del();
      return result === 1;
    },
  },
  RestrictedZone: {
    restricted_zone_map: async (parent: any) => {
      let restricted_zone_map = await database('map')
        .select('*')
        .where({ id: parent.map_id });
      return restricted_zone_map;
    },
  },
  Query: {
    getAllRestrictedZones: async (parent: any, args: any, context: any) =>
      await getAllRestrictedZones(context),
    getRestrictedZone: async (parent: any, args: any) =>
      await getRestrictedZone(args.mapId),
  },
};

async function getAllRestrictedZones(context: any) {
  const user = await getUserWithTokenHelper(
    context.req.headers.authorization,
    true
  );
  if (user && user.user_group == 'admin') {
    let restrictedZones = await database('restricted_zone').select('*');
    return restrictedZones;
  } else {
    let restrictedZones = await database('restricted_zone')
      .select('*')
      .where({ company_id: user.company_id });

    return restrictedZones;
  }
}

async function getRestrictedZone(mapId: any) {
  let restrictedZone = await database('restricted_zone')
    .select('*')
    .where({ map_id: mapId });
  return restrictedZone;
}
