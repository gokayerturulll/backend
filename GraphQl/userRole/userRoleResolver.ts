const database = require('../../database/database').connection;

export const userRoleResolver = {
  Mutation: {
    createUserRole: async (parent: any, args: any) => {
      const newUserRole = args.input;
      const result = await database('user_role').insert(newUserRole);
      const insertedUserRole = await database('user_role')
        .select('*')
        .where({ id: result[0] });
      return insertedUserRole[0];
    },
    updateUserRole: async (parent: any, args: any) => {
      const { id, input } = args;
      await database('user_role').where({ id }).update(input);
      const updatedUserRole = await database('user_role').select('*').where({ id });
      return updatedUserRole[0];
    },
    deleteUserRole: async (parent: any, args: any) => {
      const { id } = args;
      const result = await database('user_role').where({ id }).del();
      return result === 1;
    },
  },
  UserRole: {
    users: async (parent: any) => {
      let users = await database('user')
        .select('*')
        .where({ id: parent.user_id });
      return users;
    },
  },
  Query: {
    getAllUserRoles: async () => await getAllUserRoles(),
    getUserRole: async (parent: any, args: any) => await getUserRole(args.id),
  },
};

async function getAllUserRoles() {
  let userRoles = await database('user_role').select('*');
  return userRoles;
}

async function getUserRole(id: any) {
  let userRole = await database('user_role').select('*').where({ id });
  return userRole[0];
}
