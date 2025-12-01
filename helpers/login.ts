const { createToken } = require('./createToken');
import { Request, Response } from 'express';
const database = require("../database/database");

type UserTypes = {
  id : number
  user_name: string;
  user_role: string;
  password: string;
  user_company: string;
};

module.exports = async (req: Request, res: Response) => {

  const { userName, userPassword } = req.body; //User credentials

  if (userName == undefined || userPassword == undefined) {
      return res.status(400).json({ message: "Geçersiz kimlik bilgileri", status: false });
  }

  const connection = database.connection;
  connection.select("*").from("user").where("user_name", userName).limit(1).then(async (data:any) => {
          if (data.length == 0) {
              return res.status(403).json({ message: "Geçersiz kimlik bilgileri", status: false });
          } else {
              if (userPassword !== data[0].user_password) {
                  return res.status(403).json({ message: "Şifre hatalı girildi..", status: false });
              } else {
                  const token = createToken({ id: data[0].id, username: data[0].user_name });
                  let LoginData = {
                    status : true,
                    id : data[0].id,
                    username : data[0].user_name,
                    token
                  }
                  return res.status(200).json(LoginData);
              }
          }
      })
      .catch((err:any) => {
          console.log(err);
          return res
              .status(500)
              .json({ message: "Internal Server Error", status: false });
      });

};
