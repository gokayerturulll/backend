import { Request, Response, NextFunction } from 'express';

const jwt = require('jsonwebtoken');
const { _createConnection } = require('../database/database');

let token: string;

type UserTypes = {
  userName: string;
  user_role: string;
  password: string;
  user_company: string;
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

const checkAdminSuperadmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (
      !req.headers.authorization ||
      (req.headers.authorization &&
        req.headers.authorization.split(' ')[1] === 'null')
    ) {
      return res.status(401).send({ message: 'Unauthorized' });
    }
    token = req.headers.authorization.split(' ')[1];
    jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET,
      async (err: Error, user: UserTypes) => {
        if (err) {
          return res.status(401).send({ message: 'Unauthorized' });
        } else {
          let signedUser: UserTypes[];

          _createConnection().query(
            `select * from users where user_name='${user.userName}'`,
            async (err: Error, response: Response) => {
              if (!err) {
                const userPromise = new Promise((resolve, reject) => {
                  resolve(response);
                });
                userPromise.then(async (value) => {
                  signedUser = value as UserTypes[];
                  if (signedUser.length < 1) {
                    return res.status(401).send({ message: 'Unauthorized' });
                  }
                  const userRole = signedUser[0].user_role;
                  if (userRole !== 'superadmin' && userRole !== 'admin') {
                    return res.status(401).send({ message: 'Unauthorized' });
                  }
                });
              }
            }
          );
          next();
        }
      }
    );
  } catch (err) {
    return res.status(400).send({ err: getErrorMessage(err) });
  }
};

// const checkSuperadmin = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     if (
//       !req.headers.authorization ||
//       (req.headers.authorization &&
//         req.headers.authorization.split(' ')[1] === 'null')
//     )
//       return res.status(401).send({ message: 'Unauthorized' });
//     token = req.headers.authorization.split(' ')[1];
//     jwt.verify(
//       token,
//       process.env.ACCESS_TOKEN_SECRET,
//       async (err: Error, user: UserTypes) => {
//         if (err) {
//           console.log(err);
//         } else {
//           const signedUser = await User.findOne({ userEmail: user.userEmail });
//           const userRole = signedUser.userRole;
//           if (userRole !== 'superadmin')
//             return res.status(401).send({ message: 'Unauthorized' });
//         }
//       }
//     );
//     next();
//   } catch (err: unknown) {
//     console.log(err);
//     res.status(400).send({ err: getErrorMessage(err) });
//   }
// };

// const checkUserToBeUpdated = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const id = req.body.userId;
//     const userToBeUpdated = await User.findOne({ _id: id });
//     if (userToBeUpdated.userRole == 'superadmin') {
//       jwt.verify(
//         token,
//         process.env.ACCESS_TOKEN_SECRET,
//         async (err: Error, user: UserTypes) => {
//           if (err) {
//             console.log(err);
//           } else {
//             const signedUser = await User.findOne({
//               userEmail: user.userEmail,
//             });
//             const userRole = signedUser.userRole;
//             if (userRole !== 'superadmin')
//               return res.status(401).send({ message: 'Unauthorized' });
//           }
//         }
//       );
//     }
//     next();
//   } catch (err) {
//     console.log(err);
//     res.status(400).send({ err: getErrorMessage(err) });
//   }
// };

module.exports = {
  checkAdminSuperadmin,
  // checkUserToBeUpdated,
  // checkSuperadmin,
};
