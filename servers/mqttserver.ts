const dotenv = require('dotenv');
dotenv.config();
const WS_PORT = process.env.WSPORT || 8090;
const MQTT_PORT = process.env.MQTTPORT || 1880;
export const aedesServer = require('aedes')();
const server = require('net').createServer(aedesServer.handle);
const { LCSUCCESS, LCERROR, LCWARN, LCINFO } = require('../helpers/consoleStyles');
//WEB SOCKET
const httpServer = require('http').createServer();
const ws = require('websocket-stream');
ws.createServer({ server: httpServer }, aedesServer.handle);


/* aedes.authenticate = function (client, username, password, callback) {
    const auth =
        username === 'test2' && password.toString('ascii') === '1234' ? true : false;
    callback(null, auth);
}; */

aedesServer.on('client', function (client: any) { console.log(LCSUCCESS, `CLIENT_CONNECTED : MQTT Client ${client ? client.id : client} connected to aedes broker ${aedesServer.id}`); });
aedesServer.on('clientDisconnect', function (client: any) { console.log(LCERROR, `CLIENT_DISCONNECTED : MQTT Client ${client ? client.id : client} disconnected from the aedes broker ${aedesServer.id}`); });

aedesServer.on('publish', (packet:any, client:any) => console.log(packet.payload.toString()));

server.listen(MQTT_PORT, function () {
    console.log(LCSUCCESS, 'MQTT listening on port:', MQTT_PORT);
});

//WS SERVER
httpServer.listen(WS_PORT, function () {
    console.log(LCSUCCESS, 'WebSocket server listening on port:', WS_PORT);
});

module.exports = {
    aedes: aedesServer
};