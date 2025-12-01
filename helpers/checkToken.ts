import { Request, Response, NextFunction } from 'express';
const jwt = require('jsonwebtoken');

type Payload = {
    type: string;
    id: string;
    username: string;
    iat?: number;
    exp: number;
  };

function check2faToken(req : Request, res : Response, next: NextFunction) {
    const bearerToken = req.headers['authorization']; 
  
    if (!bearerToken || bearerToken == "") {
      return res.status(401).json({ status : false, message: 'Token bulunamadı' });
    }
    const tokenParts = bearerToken?.split(' ');
    const token = tokenParts[1];  
    console.log(token)
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err:any, decoded:Payload) => {
      if (err) {
        return res.status(401).json({ status : false, message: 'Token doğrulanamadı' });
      }
      const payload = decoded;
  
      if (payload.type != '2fa') {
        return res.status(403).json({ status : false,message: 'Yetkiniz yok' });
      }
      next();
    });
  }

  function checkAccessToken(req:Request, res:Response, next:NextFunction) {
    const bearerToken = req.headers['authorization']; 
    if (!bearerToken || bearerToken == "") {
      return res.status(401).json({ status : false, message: 'Token bulunamadı' });
    }
    
    const tokenParts = bearerToken?.split(' ');
    const token = tokenParts[1];
  
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err:any, decoded:Payload) => {
      if (err) {
        return res.status(401).json({ status : false, message: 'Token doğrulanamadı' });
      }
  
      const payload = decoded;
  
      if (payload.type != 'access') {
        return res.status(403).json({ status : false, message: 'Yetkiniz yok' });
      }
      next();
    });
  }

  function getUserWithTokenHelper(token:string,full:boolean = false){
    return new Promise((resolve,reject) => {
      if (!token || token == "") {
        reject(false);
      }
      const tokenParts = token?.split(' ');
      const parsedToken = tokenParts[1];  

      jwt.verify(parsedToken, process.env.ACCESS_TOKEN_SECRET, (err:any, user:any) => {
        if (err) reject(err)
        if (full) {
            const database = require('../database/database').connection;
            database('user').select('*').where({ id: user.id }).first().then((userData:any) => resolve(userData));
        }
        else resolve(user);
      })
    })
  }

  module.exports = {check2faToken, checkAccessToken, getUserWithTokenHelper};
