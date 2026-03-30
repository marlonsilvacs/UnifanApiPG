'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('product_situations', [
      { name: 'Disponível', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Esgotado', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Descontinuado', createdAt: new Date(), updatedAt: new Date() },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('product_situations', null, {});
  },
};
