const Situation = require('../models/Situation');
const PaginationService = require('./PaginationService');

class SituationService {
  async findAll(page, limit) {
    return PaginationService.paginate(Situation, { order: [['id', 'ASC']] }, page, limit);
  }

  async findById(id) {
    const situation = await Situation.findByPk(id);
    if (!situation) throw new Error('Situação não encontrada');
    return situation;
  }

  async create(data) {
    return Situation.create(data);
  }

  async update(id, data) {
    const situation = await this.findById(id);
    return situation.update(data);
  }

  async delete(id) {
    const situation = await this.findById(id);
    await situation.destroy();
    return { message: 'Situação removida com sucesso' };
  }
}

module.exports = new SituationService();
