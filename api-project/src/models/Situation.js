const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Situation = sequelize.define('Situation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nameSituation: { type: DataTypes.STRING(255), allowNull: false },
}, {
  tableName: 'situations',
  timestamps: true,
});

module.exports = Situation;
