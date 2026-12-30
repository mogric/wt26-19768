const Sequelize = require('sequelize');
const sequelize = require('./db');

const Artikal = sequelize.define('artikal', {
  naziv: { type: Sequelize.STRING, allowNull: false },
  kolicina: { type: Sequelize.INTEGER, allowNull: false, validate: { min: 0 } }
}, { tableName: 'artikli', timestamps: false });

const Prijava = sequelize.define('prijava', {
  naziv: { type: Sequelize.STRING, allowNull: false },
  kontakt: { type: Sequelize.STRING, allowNull: false },
  internaNapomena: { type: Sequelize.TEXT }
}, { tableName: 'prijave', timestamps: false });

module.exports = { sequelize, Artikal, Prijava };
