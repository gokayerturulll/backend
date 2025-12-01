const jwt = require('jsonwebtoken');

//Create JsonWebToken and return
const createToken = ({ id, username } : { id : number, username : string}) => {
  const myToken = process.env.ACCESS_TOKEN_SECRET;
  let token = jwt.sign({ id, username, type : "access" }, myToken, { expiresIn: '24h' });
  return token;
};

module.exports = { createToken };
