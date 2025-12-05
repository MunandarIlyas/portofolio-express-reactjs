const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Kontak = sequelize.define('Kontak', {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  pesan: DataTypes.TEXT
});

module.exports = Kontak;
