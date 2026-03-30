const Product = require('../models/Product');
const ProductCategory = require('../models/ProductCategory');
const ProductSituation = require('../models/ProductSituation');
const PaginationService = require('./PaginationService');

class ProductService {
  async findAll(page, limit) {
    return PaginationService.paginate(
      Product,
      {
        include: [
          { model: ProductCategory, as: 'category' },
          { model: ProductSituation, as: 'situation' },
        ],
        order: [['id', 'ASC']],
      },
      page,
      limit
    );
  }

  async findById(id) {
    const product = await Product.findByPk(id, {
      include: [
        { model: ProductCategory, as: 'category' },
        { model: ProductSituation, as: 'situation' },
      ],
    });
    if (!product) throw new Error('Produto não encontrado');
    return product;
  }

  async create(data) {
    return Product.create(data);
  }

  async update(id, data) {
    const product = await this.findById(id);
    return product.update(data);
  }

  async delete(id) {
    const product = await this.findById(id);
    await product.destroy();
    return { message: 'Produto removido com sucesso' };
  }
}

module.exports = new ProductService();
