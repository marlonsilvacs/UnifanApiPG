const ProductCategory = require('../models/ProductCategory');
const PaginationService = require('./PaginationService');

class ProductCategoryService {
  async findAll(page, limit) {
    return PaginationService.paginate(ProductCategory, { order: [['id', 'ASC']] }, page, limit);
  }

  async findById(id) {
    const category = await ProductCategory.findByPk(id);
    if (!category) throw new Error('Categoria não encontrada');
    return category;
  }

  async create(data) {
    return ProductCategory.create(data);
  }

  async update(id, data) {
    const category = await this.findById(id);
    return category.update(data);
  }

  async delete(id) {
    const category = await this.findById(id);
    await category.destroy();
    return { message: 'Categoria removida com sucesso' };
  }
}

module.exports = new ProductCategoryService();
