const express = require('express');
const zoneRoute = express.Router();
import { Request, Response } from 'express';
const { _createConnection } = require('../database/database');
const { checkAdminSuperadmin } = require('../helpers/checkUserRoles');

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

//Get All Users
zoneRoute.get(
  '/bolgeler',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      _createConnection().query(
        'select * from zones',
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
zoneRoute.delete(
  '/bolgeler/sil',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const zoneId = req.body.zoneId;
      _createConnection().query(
        `delete from zones where id = ${zoneId}`,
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
zoneRoute.put(
  '/bolgeler/duzenle',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { zoneId, zoneName, zoneCoords, isActive } = req.body;
      _createConnection().query(
        `update zones set zone_name = '${zoneName}', zone_coords = '${zoneCoords}', is_active = '${isActive}' where id = ${zoneId}`,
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
zoneRoute.post(
  '/bolgeler/yeni',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { zoneName, isActive, zoneCoords } = req.body;
      _createConnection().query(
        `insert into zones (zone_name,zone_coords,is_active) values ('${zoneName}','${zoneCoords}',${isActive})`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

module.exports = zoneRoute;
