const database = require('../../database/database').connection;
const { getUserWithTokenHelper } = require('../../helpers/checkToken');

export const naZoneResolver = {
  Mutation: {
    createNegativeArea: async (parent: any, args: any) => {
      const newNaArea = args.input;
      const getMap = await database('map').select('*').first();
      try {
        const insertData = {
          na_zone_name: newNaArea.zone_name,
          map_id: getMap.id,
          na_zone_is_active: 1,
          na_zone_coords: newNaArea.zone_coords,
          company_id: 1,
          na_code: newNaArea.na_code
        }
        const result = await database('negative_area').insert(insertData).returning('id');
        const newNaAreaId = result[0];
        const naArea = await database('negative_area')
          .select('*')
          .where({ id: newNaAreaId });
        return { status: true, data: naArea[0] };
      } catch (error) {
        return { status: false, message: error };
      }

    },
    updateNegativeArea: async (parent: any, args: any) => {
      const { id, input } = args;
      await database('negative_area').where({ id }).update(input);
      const updatedNaZone = await database('negative_area')
        .select('*')
        .where({ id });
      return updatedNaZone[0];
    },
    deleteNegativeArea: async (parent: any, args: any) => {
      const { id } = args;
      try {
        await database('negative_area').where({ id }).del();
        return { status: true, message: 'Deleted' };
      } catch (error) {
        return { status: false, message: error };
      }
    },
  },
  NegativeArea: {
    na_zone_map: async (parent: any) => {
      let na_zone_map = await database('map')
        .select('*')
        .where({ id: parent.map_id });
      return na_zone_map;
    },
  },
  Query: {
    getAllNegativeAreas: async (parent: any, args: any, context: any) =>
      await getAllNegativeAreas(context),
    getRestrictedZone: async (parent: any, args: any) =>
      await getNegativeArea(args.mapId),
  },
};

async function getAllNegativeAreas(context: any) {
  const negativeAreas = await database('negative_area').select('*');
  return negativeAreas;
}

async function getNegativeArea(mapId: any) {
  let restrictedZone = await database('negative_area')
    .select('*')
    .where({ map_id: mapId });
  return restrictedZone;
}
