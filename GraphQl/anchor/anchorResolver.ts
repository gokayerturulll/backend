const database = require('../../database/database').connection;
const { getUserWithTokenHelper } = require('../../helpers/checkToken');

export const anchorResolver = {
  Mutation: {
    createAnchor: async (parent: any, args: any, context:any) => {
      const newAnchor = args.input;
      const user = await getUserWithTokenHelper(
        context.req.headers.authorization,
        true
      );
      const newAnchorWithCompanyId = { ...newAnchor, company_id: user.company_id };
      const result = await database('cameras').insert(newAnchorWithCompanyId);
      const insertedAnchor = await database('cameras')
        .select('*')
        .where({ id: result[0] });
      return insertedAnchor[0];
    },
    updateAnchor: async (parent: any, args: any) => {
      const { id, input } = args;
      await database('cameras').where({ id }).update(input);
      const updatedAnchor = await database('cameras').select('*').where({ id });
      return updatedAnchor[0];
    },
    deleteAnchor: async (parent: any, args: any) => {
      const { id } = args;
      const result = await database('cameras').where({ id }).del();
      return result === 1;
    },
    transferConfig: async (parent: any, args: any) => {
      const { where, to } = args.data;
      console.log(where,to)
      if (to.length == 0) return "to array is empty"
      /* let toIds = to.map((item: any) => item.value); */
      let getConfig = await database('cameras').select('anchor_calibrate_config').where({ id: where });
      //set new config
      const result = await database('cameras')
        .whereIn('id', to)
        .update({ anchor_calibrate_config: getConfig[0].anchor_calibrate_config });

      return result
    }
  },
  Anchor: {
    anchor_company: async (parent: any) => {
      let anchor_company = await database('company')
        .select('*')
        .where({ id: parent.company_id });
      return anchor_company;
    },
  },
  Query: {
    getAllAnchors: async (parent: any, args: any, context: any) =>
      await getAllAnchors(context),
    getAnchor: async (parent: any, args: any) =>
      await getAnchor(args.id, args.companyId),
  },
};

async function getAllAnchors(context: any) {
  const user = await getUserWithTokenHelper(
    context.req.headers.authorization,
    true
  ); //2. seçenek true ise veritabanından tüm user bilgilerini çekiyor false ise token'dan sadece id bilgisini çekiyor
  if (user && user.user_type == 0) {
    let anchors = await database('cameras').select('*');
    return anchors;
  } else {
    let anchors = await database('cameras')
      .select('*')
      .where({ company_id: user.company_id });
    return anchors;
  }
}

async function getAnchor(id: any, companyId: any) {
  let anchor = await database('cameras')
    .select('*')
    .where({ id: parseInt(id) })
    .where({ company_id: parseInt(companyId) });
  return anchor;
}
