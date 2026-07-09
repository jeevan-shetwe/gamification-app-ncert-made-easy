require('dotenv').config();
const { Sequelize } = require('sequelize');
require('mysql2'); // Force Vercel to include the MySQL driver
const initModels = require('../database/models/init-models');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false, // Set to console.log to see SQL queries
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const models = initModels(sequelize);

module.exports = {
  sequelize,
  models
};
