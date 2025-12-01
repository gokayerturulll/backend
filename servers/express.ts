import { AedesPublishPacket } from "aedes";

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const userRoute = require('../routes/userRoute');
const loginRoute = require('../routes/loginRoute');
const deviceRoute = require('../routes/deviceRoute');
const zoneRoute = require('../routes/zoneRoute');
const companyRoute = require('../routes/companyRoute');
const mapRoute = require('../routes/mapRoute');
const camRoute = require('../routes/camRoute');
const PORT = process.env.PORT || 3000;
const path = require('path');
const { ApolloServer } = require('apollo-server-express');
const { checkAccessToken } = require('../helpers/checkToken');
const { aedes } = require('./mqttserver');

const { typeDefs, resolvers } = require('../GraphQl');


async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    csrfPrevention: true,
    cache: 'bounded',
    context: ({ req, res }: any) => ({ req, res }),
  });
  await server.start();

  const app = express();
  app.use(cors());
  app.use(
    express.urlencoded({
      extended: true,
    })
  );
  app.use(cookieParser());
  app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

  app.use(loginRoute);
  app.use(
    // checkAccessToken,
    userRoute,
    deviceRoute,
    zoneRoute,
    companyRoute,
    mapRoute,
    camRoute
  );

  server.applyMiddleware({ app });

  await new Promise<void>((r) => app.listen({ port: PORT }, r));

  console.log(`🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`);
}

startServer();
