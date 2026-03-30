const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');
const Situation = require('./Situation');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
  situationId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'situations', key: 'id' } },
}, {
  tableName: 'users',
  timestamps: true,
});

User.belongsTo(Situation, { foreignKey: 'situationId', as: 'situation' });

module.exports = User;
