const database = require('../../database/database').connection;

export const companyResolver = {
  Mutation: {
    createCompany: async (parent: any, args: any) => {
      const newCompany = args.input;
      const result = await database('company').insert(newCompany);
      const insertedCompany = await database('company')
        .select('*')
        .where({ id: result[0] });
      return insertedCompany[0];
    },
    updateCompany: async (parent: any, args: any) => {
      const { id, input } = args;
      await database('company').where({ id }).update(input);
      const updatedCompany = await database('company')
        .select('*')
        .where({ id });
      return updatedCompany[0];
    },
    deleteCompany: async (parent: any, args: any) => {
      const { id } = args;
      const result = await database('company').where({ id }).del();
      return result === 1;
    },
  },
  Company: {
    company_map: async (parent: any) => {
      let company_map = await database('map')
        .select('*')
        .where({ company_id: parent.id });
      return company_map;
    },
    company_user: async (parent: any) => {
      let company_user = await database('user')
        .select('*')
        .where({ company_id: parent.id });
      return company_user;
    },
    company_anchor: async (parent: any) => {
      let company_anchor = await database('anchor')
        .select('*')
        .where({ company_id: parent.id });
      return company_anchor;
    },
  },
  Query: {
    getAllCompanies: async () => await getAllCompanies(),
    getCompany: async (parent: any, args: any) => await getCompany(args.id),
  },
};

async function getAllCompanies() {
  let companies = await database('company').select('*');
  console.log(companies);
  return companies;
}

async function getCompany(id: any) {
  let company = await database('company').select('*').where({ id });
  return company[0];
}
