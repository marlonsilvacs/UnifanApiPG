const ProductSituation = require('../models/ProductSituation');
const PaginationService = require('./PaginationService');

class ProductSituationService {
  async findAll(page, limit) {
    return PaginationService.paginate(ProductSituation, { order: [['id', 'ASC']] }, page, limit);
  }

  async findById(id) {
    const situation = await ProductSituation.findByPk(id);
    if (!situation) throw new Error('Situação de produto não encontrada');
    return situation;
  }

  async create(data) {
    return ProductSituation.create(data);
  }

  async update(id, data) {
    const situation = await this.findById(id);
    return situation.update(data);
  }

  async delete(id) {
    const situation = await this.findById(id);
    await situation.destroy();
    return { message: 'Situação de produto removida com sucesso' };
  }
}

module.exports = new ProductSituationService();
