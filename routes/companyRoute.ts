const express = require('express');
const companyRoute = express.Router();
import { Request, Response } from 'express';
const { _createConnection } = require('../database/database');
const { checkAdminSuperadmin } = require('../helpers/checkUserRoles');

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

//Get All Users
companyRoute.get(
  '/firmalar',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      _createConnection().query(
        'select * from companies',
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Update Status
companyRoute.put(
  '/firmalar/update-status',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const {id, isActive} : { id : string; isActive : number} = req.body;
      _createConnection().query(
        `update companies set is_active=${isActive} where id = '${id}'`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(true);
          else return res.status(200).json(false)
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Delete A User
companyRoute.delete(
  '/firmalar/sil',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const companyId = req.body.companyId;
      _createConnection().query(
        `delete from companies where id = ${companyId}`,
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
companyRoute.put(
  '/firmalar/duzenle',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const {companyId, companyName, isActive} = req.body;
      _createConnection().query(
        `update companies set company_name = '${companyName}', is_active = ${isActive} where id = ${companyId}`,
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
companyRoute.post(
  '/firmalar/yeni',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { companyName, isActive } = req.body;
      _createConnection().query(
        `insert into companies (company_name,is_active) values ('${companyName}',${isActive})`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

module.exports = companyRoute;
