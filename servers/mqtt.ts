import { aedesServer } from './mqttserver';
// const connect_rabbitmq = require('./rabbitmq');
const mqtt = require('mqtt');
const database = require('../database/database').connection;
const { LCSUCCESS, LCERROR, LCWARN, LCINFO } = require('../helpers/consoleStyles');
const { aedes } = require('./mqttserver');

const connectUrl = `mqtt://213.238.190.87:1883`;
const client = mqtt.connect(connectUrl, {
  clean: true,
  connectTimeout: 4000,
  reconnectPeriod: 1000,
});

client.on('connect', async () => {
  await client.subscribe("camtrack");
});

const convertEpochDate = async (epoch: EpochTimeStamp) => {
  const epochDate = new Date(0);
  return new Date(epochDate.setUTCSeconds(epoch));
};


client.on('message', async (topic: string, message: string) => {
  const data = JSON.parse(message.toString());
  const car = await database('cars').select('car_plate').where({ car_plate: String(data.plate) });
  if (car.length < 1) {
    await database('cars').insert({
      car_plate: String(data.plate),
      last_state: String(data.cam_id)
    });
  } else {
    await database('cars').update({ last_state: String(data.cam_id) }).where({ car_plate: String(data.plate) });
  }


  // const differenceInSeconds = Math.abs(data.last_seen - data.enter_time);
  // const days = Math.floor(differenceInSeconds / (24 * 60 * 60));
  // const hours = Math.floor((differenceInSeconds % (24 * 60 * 60)) / (60 * 60));
  // const minutes = Math.floor((differenceInSeconds % (60 * 60)) / 60);
  // const seconds = differenceInSeconds % 60;
  // const result = `${days.toFixed(2)} days, ${hours.toFixed(2)} hours, ${minutes.toFixed(2)} minutes, ${seconds.toFixed(2)} seconds`;



  await database('cam_logs').insert(
    {
      cam_id: data.cam_id,
      plate: data.plate,
      area_name: data.area_name,
      violation: data.violation,
      last_seen: (await convertEpochDate(data.last_seen)),
      enter_time: (await convertEpochDate(data.enter_time))
    },
    async (err: Error, response: Response) => {
      if (!err) console.log('DB WRITE RES=>', response);
    }
  );
  if (data.violation) {
    await database('cam_alarms').insert(
      {
        cam_id: data.cam_id,
        plate: data.plate,
        area_name: data.area_name
      },
      async (err: Error, response: Response) => {
        if (!err) console.log('DB WRITE RES=>', response);
      }
    );
    sendSocket(topic, message);
  }
});

function sendSocket(topic: string, payload: string) {
  aedes.publish(
    {
      topic: topic,
      payload: payload,
    },
    (err: any) => {
      if (err) console.log(LCERROR, err);
      // else console.log('yok gibi')
    }
  );
}
