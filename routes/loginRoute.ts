import express from 'express';
const login = require('../helpers/login');
const loginRoute = express.Router();
const { createToken } = require('../helpers/createToken');
const jwt = require('jsonwebtoken');

loginRoute.post('/giris', login); //Login API

loginRoute.get('/test', (req, res) => {
   const myToken = process.env.ACCESS_TOKEN_SECRET;
   const token = jwt.sign({ id: "-1", username: "cozummakina", type: "access" }, myToken);

   res.status(200).json({ token });
});



module.exports = loginRoute;