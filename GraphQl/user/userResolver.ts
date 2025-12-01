const database = require('../../database/database').connection;
const { getUserWithTokenHelper } = require('../../helpers/checkToken');

export const userResolver = {
  Mutation: {
    createUser: async (parent: any, args: any) => {
      const newUser = args.input;
      const result = await database('user').insert(newUser);
      const insertedUser = await database('user')
        .select('*')
        .where({ id: result[0] });
      return insertedUser[0];
    },
    updateUser: async (parent: any, args: any) => {
      console.log('Burası çalıştı');
      const { id, input } = args;
      await database('user').where({ id }).update(input);
      const updatedUser = await database('user').select('*').where({ id });
      return updatedUser[0];
    },
    deleteUser: async (parent: any, args: any) => {
      const { id } = args;
      const result = await database('user').where({ id }).del();
      return result === 1;
    },
  },
  User: {
    user_company: async (parent: any) => {
      let user_company = await database('company')
        .select('*')
        .where({ id: parent.company_id });
      return user_company;
    },
  },
  Query: {
    getAllUsers: async (parent: any, args: any, context: any) =>
      await getAllUsers(context),
    getUser: async (parent: any, args: any) => await getUser(args.id),
    getUserWithToken: async (parent: any, args: any, context: any) =>
      await getUserWithToken(context.req.headers.authorization),
  },
};

async function getAllUsers(context: any) {
  const user = await getUserWithTokenHelper(
    context.req.headers.authorization,
    true
  );
  if (user && user.user_group == 'admin') {
    let users = await database('user').select('*');
    return users;
  } else {
    let users = await database('user')
      .select('*')
      .where({ company_id: user.company_id });

    return users;
  }
}

async function getUser(id: any) {
  let user = await database('user').select('*').where({ id });
  return user[0];
}

async function getUserWithToken(token: any) {
  const tokenPayload = await getUserWithTokenHelper(token);
  const user = await database('user')
    .select('*')
    .where({ id: tokenPayload.id });
  const userData = {
    status: true,
    id: user[0].id,
    user_name: user[0].user_name,
    token: token,
  };
  return userData;
}
