const database = require('../../database/database').connection;
const { getUserWithTokenHelper } = require('../../helpers/checkToken');

export const mapResolver = {
  Mutation: {
    createMap: async (parent: any, args: any, context: any) =>
      await createMap(parent, args, context),
    updateMap: async (parent: any, args: any, context: any) => {
      await updateMap(parent, args, context);
    },
    deleteMap: async (parent: any, args: any) => {
      const { id } = args;
      const result = await database('map').where({ id }).del();
      return result === 1;
    },
  },
  Map: {
    map_company: async (parent: any) => {
      let map_company = await database('company')
        .select('*')
        .where({ id: parent.company_id });
      return map_company;
    },
    map_na_areas: async (parent: any) => {
      let map_na_area = await database('negative_area')
        .select('*').where({ map_id: parent.id });
      return map_na_area;
    },
    map_anchor: async (parent: any) => {
      let map_anchor = await database('cameras')
        .select('*')
        .where({ cam_mapid: parent.id })
        .where({ company_id: parent.company_id });
      return map_anchor;
    },
  },
  Query: {
    getAllMaps: async (parent: any, args: any, context: any) => await getAllMaps(context),
    getMap: async (parent: any, args: any) => await getMap(args.id),
  },
};

async function getAllMaps(context: any) {
  const user = await getUserWithTokenHelper(context.req.headers.authorization, true);
  console.log(user);
  if (user && user.user_type == 0) {
    let maps = await database('map').select('*');
    return maps;
  } else {
    let maps = await database('map').select('*').where({ company_id: user.company_id });
    return maps;
  }
}

const updateMap = async (parent: any, args: any, context: any) => {
  const user = await getUserWithTokenHelper(
    context.req.headers.authorization,
    true
  ); //2. seçenek true ise veritabanından tüm user bilgilerini çekiyor false ise token'dan sadece id bilgisini çekiyor
  const { id, input } = args;
  console.log('input=>', input);
  let mapData = {
    company_id: user.company_id,
    map_name: input.map_name,
    image_boundary: input.image_boundary,
    image_size: input.image_size,
  };
  await database('map').where({ id }).update(mapData);
  const updatedMap = await database('map').select('*').where({ id });
  console.log('updateMap=>', updatedMap);

  //add rooms
  if (input.map_room !== undefined && input?.map_room?.length > 0) {
    const rooms = input.map_room;
    for (let i = 0; i < rooms.length; i++) {
      let roomData = {
        company_id: user.company_id,
        map_id: updatedMap[0].id,
        room_name: rooms[i].room_name,
        room_coords: rooms[i].room_coords,
        room_is_active: 1,
      };
      await database('room').insert(roomData);
    }
  }
  //add restricted zones
  if (
    input.map_restricted_zone !== undefined &&
    input?.map_restricted_zone?.length > 0
  ) {
    const restricted_zones = input.map_restricted_zone;
    for (let i = 0; i < restricted_zones.length; i++) {
      let restricted_zoneData = {
        company_id: user.company_id,
        map_id: updatedMap[0].id,
        restricted_zone_name: restricted_zones[i].zone_name,
        restricted_zone_coords: restricted_zones[i].zone_coords,
        restricted_zone_is_active: 1,
      };
      await database('restricted_zone').insert(restricted_zoneData);
    }
  }
  return updatedMap[0];
};

async function getMap(id: any) {
  let map = await database('map').select('*').where({ id });
  return map[0];
}

async function createMap(parent: any, args: any, context: any) {
  const user = await getUserWithTokenHelper(
    context.req.headers.authorization,
    true
  ); //2. seçenek true ise veritabanından tüm user bilgilerini çekiyor false ise token'dan sadece id bilgisini çekiyor
  const newMap = args.input;

  let mapData = {
    company_id: user.company_id,
    map_name: newMap.map_name,
    image_url: newMap.image_url,
    image_size: newMap.image_size,
  };
  const result = await database('map').insert(mapData);

  //add rooms
  if (newMap.map_room !== undefined && newMap?.map_room?.length > 0) {
    const rooms = newMap.map_room;
    for (let i = 0; i < rooms.length; i++) {
      let roomData = {
        company_id: user.company_id,
        map_id: result[0],
        room_name: rooms[i].room_name,
        room_coords: rooms[i].room_coords,
        room_is_active: 1,
      };
      await database('room').insert(roomData);
    }
  }
  //add restricted zones
  if (
    newMap.map_restricted_zone !== undefined &&
    newMap?.map_restricted_zone?.length > 0
  ) {
    const restricted_zones = newMap.map_restricted_zone;
    for (let i = 0; i < restricted_zones.length; i++) {
      let restricted_zoneData = {
        company_id: user.company_id,
        map_id: result[0],
        restricted_zone_name: restricted_zones[i].zone_name,
        restricted_zone_coords: restricted_zones[i].zone_coords,
        restricted_zone_is_active: 1,
      };
      await database('restricted_zone').insert(restricted_zoneData);
    }
  }

  return result[0];
}
