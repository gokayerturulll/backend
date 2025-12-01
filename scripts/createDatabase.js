const mysql = require('mysql2');

// COZUM db
const connection = mysql.createConnection({
  host: '213.238.190.87',
  user: 'cozumsoftware',
  password: 'P2m{69xv<@bHT$',
  database: 'rtls',
});

// //Local db
// const connection = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: '123456_abCD',
//   database: 'rtls',
// });

connection.connect((err) => {
  if (!err) console.log('Connected to database');
});

//Get linked company_maps
connection.query(
  "select c.*, m.* from companies c inner join company_maps cm on cm.company_id = c.id inner join maps m on m.id = cm.map_id",
  (err, res) => {
    if (err) console.log(err)
    else console.log(res);
  }
);


// //Get linked company_devices
// connection.query(
//   "select c.*, d.* from companies c inner join company_devices cd on cd.company_id = c.id inner join devices d on d.id = cd.device_id",
//   (err, res) => {
//     if (err) console.log(err)
//     else console.log(res);
//   }
// );

// //Get linked company_zones
// connection.query(
//   "select c.*, z.* from companies c inner join company_zones cz on cz.company_id = c.id inner join zones z on z.id = cz.zone_id",
//   (err, res) => {
//     if (!err) console.log(res);
//   }
// );

// //Drop existing table
// connection.query('drop table device_data');

// //Create device_data table
// connection.query(
//   'create table device_data (id INT NOT NULL AUTO_INCREMENT primary key, device_name varchar(255), firmware_version varchar(255), hardware_version varchar(255), type varchar(255), ip_address varchar(255), x_value varchar(255) not null, y_value varchar(255) not null, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)',
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to device_data table
// connection.query(
//   "insert into device_data (device_name,firmware_version,hardware_version,type,ip_address,x_value,y_value) values ('test','1','1','1','1','1','1')",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// connection.query('drop table users');

// //Create users table
// connection.query(
//   'create table users (id INT NOT NULL AUTO_INCREMENT primary key, user_name varchar(255), password varchar(255), user_company varchar(255), user_role varchar(255), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)',
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to users table
// connection.query(
//   "insert into users (user_name,password,user_company,user_role) values ('cc','123','COZUM','superadmin')",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// //Create companies table
// connection.query(
//   'create table companies (id INT NOT NULL AUTO_INCREMENT primary key, company_name varchar(255), is_active tinyint(1) default 1, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)',
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to companies table
// connection.query(
//   "insert into companies (company_name,is_active) values ('COZUM',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// connection.query('drop table devices');

// //Create devices table
// connection.query(
//   'create table devices (id int not null primary key auto_increment, device_imei varchar(255) not null, device_name varchar(255) NOT NULL, device_user varchar(255) not null, is_active tinyint(1) default 1, firmware_version varchar(255), hardware_version varchar(255), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)',
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to devices table
// connection.query(
//   "insert into devices (device_name,is_active) values ('TestRTLS',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// //Create company_devices table
// connection.query(
//   "create table company_devices (company_id INT NOT NULL, device_name varchar(255) not null, device_id int not null, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, primary key(company_id, device_id))",
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to company_devices table
// connection.query(
//   "insert into company_devices (company_id,device_name,device_id) values (1,'TestRTLS',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// //Create zones table
// connection.query(
//   "create table zones (id int not null primary key auto_increment, zone_name varchar(255) NOT NULL, zone_coords varchar(255) not null, is_active tinyint(1) default 1, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)",
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to zones table
// connection.query(
//   "insert into zones (zone_name,zone_coords,is_active) values ('TestZone','1,2,3,4',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// //Create company_zones table
// connection.query(
//   "create table company_zones (company_id int NOT NULL, zone_name varchar(255) not null, zone_id int not null, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, primary key(company_id,zone_id))",
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to company_zones table
// connection.query(
//   "insert into company_zones (company_id,zone_name,zone_id) values (1,'TestZone',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// connection.query('drop table maps')

// //Create maps table
// connection.query(
//   "create table maps (id int not null primary key auto_increment, map_name varchar(255) NOT NULL, map_link varchar(255) not null, is_active tinyint(1) default 1, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)",
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to maps table
// connection.query(
//   "insert into maps (map_name,map_link,is_active) values ('TestMap','http://localhost:3000',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

// connection.query('drop table company_maps')


// //Create company_maps table
// connection.query(
//   "create table company_maps (company_id int NOT NULL, map_name varchar(255) not null,map_id int not null, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, primary key(company_id,map_id))",
//   function (err) {
//     if (err) console.log(err);
//   }
// );

// //Insert values to company_maps table
// connection.query(
//   "insert into company_maps (company_id,map_name,map_id) values (1,'TestMap',1)",
//   (err) => {
//     if (err) console.log(err);
//   }
// );

connection.end();
