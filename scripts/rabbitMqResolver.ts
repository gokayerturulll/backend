const database = require('../database/database').connection;
const connect_rabbitmq = require('../servers/rabbitmq')

  const anchorNames = database('anchor').select('anchor_imei').then((anchor:any) => {
    anchor.length > 0 && anchor.map((item: any) => {
            connect_rabbitmq(item.anchor_imei.trim(),null,false,false,async (channel:any, message:any) => {
              const data = message.content.toString();
              console.log('geliyor=>', message.content.toString());
              channel.ack(message)
            }
          );
        });
  })


