const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const ProductSituation = sequelize.define('ProductSituation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
}, {
  tableName: 'product_situations',
  timestamps: true,
});

module.exports = ProductSituation;
