const express = require('express');
const mapRoute = express.Router();
import { Request, Response } from 'express';
const { _createConnection } = require('../database/database');
const { checkAdminSuperadmin } = require('../helpers/checkUserRoles');
function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

//Get All Devices
mapRoute.get(
  '/haritalar',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      _createConnection().query(
        'select * from maps',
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
mapRoute.put(
  '/haritalar/duzenle',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const { mapId, mapName, mapLink, isActive } =
        req.body;
      _createConnection().query(
        `update maps set map_name = '${mapName}', is_active = ${isActive}, map_link = '${mapLink}' where id = ${mapId}`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Delete A Map
mapRoute.delete(
  '/haritalar/sil',
  checkAdminSuperadmin,
  async (req: Request, res: Response) => {
    try {
      const mapId = req.body.mapId
      _createConnection().query(
        `delete from maps where id = '${mapId}'`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);

//Create A Map
mapRoute.post(
  '/haritalar/yeni',
  async (req: Request, res: Response) => {
    try {
      const { mapName, isActive, mapLink } = req.body
      _createConnection().query(
        `insert into maps (map_name,is_active,map_link) values ('${mapName}',${isActive},'${mapLink}')`,
        async (err: Error, response: Response) => {
          if (!err) return res.status(200).json(response);
        }
      );
    } catch (err) {
      return res.status(400).send({ err: getErrorMessage(err) });
    }
  }
);


const upload = require('../helpers/fileUpload');
mapRoute.post('/haritalar/yukle', upload.single('file'), (req: Request | any , res: Response) => {
  try {
    const file = req.file;
    
    if (!file) {
      const error = new Error('Please upload a file');
      return res.status(400).send({ err: getErrorMessage(error) });
    }
    res.send({fileName : file.filename});
  } catch (err) {
    return res.status(400).send({ err: getErrorMessage(err) });
  }
}
);

module.exports = mapRoute;