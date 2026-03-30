const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');
const ProductCategory = require('./ProductCategory');
const ProductSituation = require('./ProductSituation');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  productSituationId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'product_situations', key: 'id' } },
  productCategoryId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'product_categories', key: 'id' } },
}, {
  tableName: 'products',
  timestamps: true,
});

Product.belongsTo(ProductCategory, { foreignKey: 'productCategoryId', as: 'category' });
Product.belongsTo(ProductSituation, { foreignKey: 'productSituationId', as: 'situation' });

module.exports = Product;
