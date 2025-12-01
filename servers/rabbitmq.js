const amqp = require('amqplib');

let connection;
let channel;

async function connect_rabbitmq(queueName, message, isPublisher, isBuffer = false, callback = null) {
    if (!connection) {
      connection = await amqp.connect('amqp://localhost:5672');
    }
    if (!channel) {
      channel = await connection.createChannel();
      await channel.assertQueue(queueName);
    }

    if (isPublisher) {
      if (isBuffer) {
        channel.sendToQueue(queueName, message);
      } else {
        channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)));
      }
    } else {
      channel.consume(queueName, async (message) => {
        callback(channel, message);
      });
    }
}

module.exports = connect_rabbitmq;