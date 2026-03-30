const ProductCategoryService = require('../services/ProductCategoryService');

class ProductCategoryController {
  async index(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await ProductCategoryService.findAll(page, limit);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async show(req, res) {
    try {
      const category = await ProductCategoryService.findById(req.params.id);
      return res.status(200).json(category);
    } catch (err) {
      return res.status(404).json({ error: err.message });
    }
  }

  async store(req, res) {
    try {
      const category = await ProductCategoryService.create(req.body);
      return res.status(201).json(category);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const category = await ProductCategoryService.update(req.params.id, req.body);
      return res.status(200).json(category);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async destroy(req, res) {
    try {
      const result = await ProductCategoryService.delete(req.params.id);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new ProductCategoryController();
