'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('products', [
      { name: 'Notebook Pro', productSituationId: 1, productCategoryId: 1, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Smartphone X', productSituationId: 1, productCategoryId: 1, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Arroz Integral 1kg', productSituationId: 2, productCategoryId: 2, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Camiseta Básica', productSituationId: 1, productCategoryId: 3, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Fone Bluetooth', productSituationId: 3, productCategoryId: 1, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('products', null, {});
  },
};
