'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('users', [
      { name: 'Alice Silva', email: 'alice@email.com', situationId: 1, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Bruno Costa', email: 'bruno@email.com', situationId: 1, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Carlos Mendes', email: 'carlos@email.com', situationId: 2, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', null, {});
  },
};
