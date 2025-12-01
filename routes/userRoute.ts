const express = require('express');
const userRoute = express.Router();
import { Request, Response } from 'express';
const { _createConnection } = require('../database/database');
const { checkAdminSuperadmin } = require('../helpers/checkUserRoles');

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

//Get All Users
userRoute.get(
  '/kullanicilar',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      _createConnection().query(
        'select * from users',
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Delete A User
userRoute.delete(
  '/kullanicilar/sil',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const userId = req.body.userId;
      _createConnection().query(
        `delete from users where id = ${userId}`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Delete A User
userRoute.put(
  '/kullanicilar/duzenle',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { userId, userName, userPassword, userCompany, userRole } =
        req.body;
      _createConnection().query(
        `update users set user_name = '${userName}', user_password = ${userPassword}, user_company = '${userCompany}', user_role = '${userRole}' where id = ${userId}`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Create A User
userRoute.post(
  '/kullanicilar/yeni',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { userName, userPassword, userCompany } = req.body;
      const userRole = req.body.userCompany === 'COZUM' ? 'admin' : 'basic';
      _createConnection().query(
        `insert into users (user_name,password,user_company,user_role) values ('${userName}','${userPassword}','${userCompany}','${userRole}')`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

module.exports = userRoute;
