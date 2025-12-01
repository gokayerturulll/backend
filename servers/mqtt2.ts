const {
  LCERROR,
  LCWARN,
  LCINFO,
  LCSUCCESS,
} = require('../helpers/consoleStyles');
const { aedes } = require('./mqttserver');
const mqtt = require('mqtt');
const classifyPoint = require('robust-point-in-polygon');

const database = require('../database/database').connection;
const connectUrl = `mqtt://192.168.2.116:1883`;
const clientId = `mqtt_${Math.random().toString(16).slice(3)}`;
const client = mqtt.connect(connectUrl, {
  clientId,
  clean: true,
  connectTimeout: 4000,
  reconnectPeriod: 1000,
});

let restrictedZonesList: any = [];
let anchorList: any = [];
client.on('connect', async () => {
  restrictedZonesList = await database('restricted_zone').select(
    'restricted_zone_coords',
    'map_id'
  );
  anchorList = await database('anchor').select(
    'anchor_coords',
    'anchor_imei',
    'anchor_mapid',
    'anchor_calibrate_config'
  );
  anchorList.length > 0 &&
    anchorList.map((item: any) => {
      const topic = `silabs/aoa/position/${item.anchor_imei}/#`;
      console.log('Subscribe ', topic);
      client.subscribe([topic], () => {
        console.log(LCSUCCESS, `Listener Connected :  '${topic}'`);
      });
    });
});

let dataList: any = {};
let testList: any = {};
let previousData = {} as any;
client.on('message', async (topic: string, message: string) => {
  const gateway = topic.split('/')[3];
  const deviceName = topic.split('/')[4];
  const payload = JSON.parse(message.toString());
  let anchorCoords = anchorList.filter(
    (item: any) => item.anchor_imei == gateway
  );
  const anchorX = JSON.parse(anchorCoords[0]['anchor_coords'])[0];
  const anchorY = JSON.parse(anchorCoords[0]['anchor_coords'])[1];
  const anchorCalibrateX = JSON.parse(
    anchorCoords[0]['anchor_calibrate_config']
  ).x;
  const anchorCalibrateY = JSON.parse(
    anchorCoords[0]['anchor_calibrate_config']
  ).y;

  if (!previousData.hasOwnProperty(`${gateway}/${deviceName}`)) {
    previousData[`${gateway}/${deviceName}`] = payload;
  }
  // Write DeviceData to DB
  if (
    parseFloat(previousData[`${gateway}/${deviceName}`].x) >= payload.x + 5 ||
    parseFloat(previousData[`${gateway}/${deviceName}`].x) <= payload.x - 5 ||
    parseFloat(previousData[`${gateway}/${deviceName}`].y) >= payload.y + 5 ||
    parseFloat(previousData[`${gateway}/${deviceName}`].y) <= payload.y - 5
  ) {
    await database('device_data').insert(
      {
        device_name: deviceName,
        x_value: payload.x * anchorCalibrateX + parseFloat(anchorX),
        y_value: payload.y * anchorCalibrateY + parseFloat(anchorY),
      },
      async (err: Error, response: Response) => {
        if (!err) console.log('DB WRITE RES=>', response);
      }
    );
    previousData[`${gateway}/${deviceName}`] = payload;
  }

  dataList = {
    ...dataList,
    [deviceName]: {
      ...dataList[deviceName],
      [gateway]: {
        range: Math.sqrt(Math.abs(payload.x) ** 2 + Math.abs(payload.y) ** 2),
        payload: payload,
      },
    },
  };

  testList = {
    ...testList,
    [gateway]: {
      ...testList[gateway],
      [deviceName]: {
        range: Math.sqrt(Math.abs(payload.x) ** 2 + Math.abs(payload.y) ** 2),
        device_id: deviceName,
        payload: payload,
      },
    },
  };
});

function findMaxRangePayload(obj: any) {
  let maxRange = Infinity; // Başlangıçta en büyük olası değer
  let maxPayload = null;
  let deviceName = null;
  for (const key in obj) {
    if (obj[key].range < maxRange) {
      maxRange = obj[key].range;
      maxPayload = obj[key].payload;
      deviceName = key;
    }
  }

  if (deviceName != null) return { maxRange, maxPayload, deviceName };
  else return;
}
let previousAlarm = {} as any;
setInterval(() => {
  if (Object.keys(dataList).length === 0) return;
  Object.entries(dataList).map(async ([key, value]: any) => {
    let data = findMaxRangePayload(value);
    if (data) {
      // Anchor coordinates list
      const anchorCoords = anchorList.filter(
        (item: any) => item.anchor_imei == data?.deviceName
      );
      // console.log(anchorCoords)
      // console.log("anchorCoords=>",anchorCoords)
      //Restricted zone list
      const restrictedZones = restrictedZonesList.filter(
        (item: any) => item.map_id == anchorCoords[0].anchor_mapid
      );
      // console.log("restrictedZones=>",restrictedZones)
      //Anchor coordinates
      const anchorX = JSON.parse(anchorCoords[0]['anchor_coords'])[0];
      const anchorY = JSON.parse(anchorCoords[0]['anchor_coords'])[1];
      const anchorCalibrateX = JSON.parse(
        anchorCoords[0]['anchor_calibrate_config']
      ).x;
      const anchorCalibrateY = JSON.parse(
        anchorCoords[0]['anchor_calibrate_config']
      ).y;
      // console.log("anchorCalibrateY=>",JSON.parse(anchorCoords[0]['anchor_calibrate_config']).x)

      const isPointInsidePolygon = (
        point: [number, number],
        polygonCoordinates: any
      ) => {
        const x = point[0];
        const y = point[1];

        let isInside = false;
        for (
          let i = 0, j = polygonCoordinates.length - 1;
          i < polygonCoordinates.length;
          j = i++
        ) {
          const xi = polygonCoordinates[i][0];
          const yi = polygonCoordinates[i][1];
          const xj = polygonCoordinates[j][0];
          const yj = polygonCoordinates[j][1];

          const intersect =
            yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
          if (intersect) {
            isInside = !isInside;
          }
        }

        return isInside;
      };
      // console.log("data=>",anchorX, anchorY)

      //Check if device is inside given polygon
      if (restrictedZones.length != 0) {
        let isInside = 1;
        restrictedZones.map((item: any, index: number) => {
          if (
            classifyPoint(
              JSON.parse(restrictedZones[index]?.restricted_zone_coords),
              [
                data?.maxPayload.x * anchorCalibrateX + anchorX,
                data?.maxPayload.y * anchorCalibrateY + anchorY,
              ]
            ) == -1
          ) {
            isInside = -1;
          }
        });

        //Check if alarm is sent before
        if (!previousAlarm.hasOwnProperty(`${key}`)) {
          previousAlarm[key] = 1;
        }

        if (isInside == -1 && previousAlarm[key] !== -1) {
          //Write alarm to database
          await database('device_alarm_data').insert({
            anchor_imei: data.deviceName,
            x_value: data.maxPayload.x + anchorX,
            y_value: data.maxPayload.y + anchorY,
            device_id: key,
          });

          previousAlarm[key] = isInside; //Set isAlarmSentBefore

          //Send alarm to mqtt
          aedes.publish({
            topic: `output/${key}/alarm`,
            payload: JSON.stringify({
              anchor_imei: data.deviceName,
              x_value: data.maxPayload.x + anchorX,
              y_value: data.maxPayload.y + anchorY,
              device_id: key,
              alarm_type: 0,
              explanation: 'Yasaklı bölge.',
            }),
          });
          console.log('alarm oluştu');
        }

        //Fix alarm isSentBefore status
        if (isInside !== -1 && previousAlarm[key] == -1) {
          previousAlarm[key] = isInside;
        }
      }

      aedes.publish({
        topic: `output/${key}`,
        payload: JSON.stringify({
          deviceName: key,
          gateway: data.deviceName,
          payload: data.maxPayload,
        }),
      });
      delete dataList[key];
    }
  });

  Object.entries(testList).map(([key, value]: any) => {
    aedes.publish({
      topic: `test/${key}/${Object.keys(value)}`,
      payload: JSON.stringify(Object.values(value)[0]),
    });

    delete testList[key];
  });
}, 500);