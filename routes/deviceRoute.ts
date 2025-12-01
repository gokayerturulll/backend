const express = require('express');
const deviceRoute = express.Router();
import { Request, Response } from 'express';
const { _createConnection } = require('../database/database');
const { checkAdminSuperadmin } = require('../helpers/checkUserRoles');

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

//Get All Devices
deviceRoute.get(
  '/cihazlar',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      _createConnection().query(
        'select * from devices',
        async (err: Error, response: Response) => {
          if (!err) {
            return res.status(200).json(response);
          }
        }
      );
    } catch (error) {
      return res.status(400).send({ error: getErrorMessage(error) });
    }
  }
);

//Delete A Device
deviceRoute.delete(
  '/cihazlar/sil',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const deviceId = req.body.deviceId;
      _createConnection().query(
        `delete from devices where id = '${deviceId}'`,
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
deviceRoute.put(
  '/cihazlar/update-status',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const {id, isActive} : { id : string; isActive : number} = req.body;
      _createConnection().query(
        `update devices set is_active=${isActive} where id = '${id}'`,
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
deviceRoute.put(
  '/cihazlar/duzenle',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { deviceId, deviceName, deviceImei, deviceUser, isActive } =
        req.body;
      _createConnection().query(
        `update devices set device_name = '${deviceName}', is_active = ${isActive}, device_imei = '${deviceImei}', device_user = '${deviceUser}' where id = ${deviceId}`,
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
deviceRoute.put(
  '/cihazlar/duzenle/kullanici',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { deviceId, deviceUser } = req.body;
      _createConnection().query(
        `update devices set device_user = '${deviceUser}' where id = ${deviceId}`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Create A Device
deviceRoute.post(
  '/cihazlar/yeni',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { deviceName, isActive } = req.body;
      _createConnection().query(
        `insert into devices (device_name,is_active) values ('${deviceName}',${isActive})`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

module.exports = deviceRoute;
