const mysql = require('mysql2');
require('dotenv').config();

const knex = require('knex');
const dotenv = require('dotenv');

dotenv.config();

class Database {
  private _connection: any;
  static connection: any;
  constructor() {
    this._connection = this._connect();
  }

  _connect() {
    const connection = knex({
      client: 'mysql2',
    //   connection: {
    //     host: 'localhost',
    //     user: 'root',
    //     database: 'rtls',
    //     password: '123456_abCD',
    //   },
      connection: {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
      },
    });

    connection.raw('SELECT 1')
      .then(() => {
        console.log('Veritabanı bağlantısı başarılı');
      })
      .catch((err:Error) => {
        console.error('Veritabanı bağlantısı başarısız:', err);
      });

    return connection;
  }

  get connection() {
    return this._connection;
  }
}

module.exports = new Database();