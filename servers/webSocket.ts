import Aedes from 'aedes';
import { createServer } from 'net';
const aedes = new Aedes();
const server = createServer(aedes.handle);

const aedesPort: string = process.env.AEDES_PORT || '1883';
const wsPort: string = process.env.WS_PORT || '8084';


//WEB SOCKET
const httpServer = require('http').createServer();
const ws = require('websocket-stream');
ws.createServer({ server: httpServer }, aedes.handle);

server.listen(aedesPort, function () {
  console.log('Aedes server started and listening on port', aedesPort);
});

//WS SERVER
httpServer.listen(wsPort, function () {
  console.log('WebSocket server listening on port', wsPort);
});