const ProductService = require('../services/ProductService');

class ProductController {
  async index(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await ProductService.findAll(page, limit);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async show(req, res) {
    try {
      const product = await ProductService.findById(req.params.id);
      return res.status(200).json(product);
    } catch (err) {
      return res.status(404).json({ error: err.message });
    }
  }

  async store(req, res) {
    try {
      const product = await ProductService.create(req.body);
      return res.status(201).json(product);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const product = await ProductService.update(req.params.id, req.body);
      return res.status(200).json(product);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async destroy(req, res) {
    try {
      const result = await ProductService.delete(req.params.id);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new ProductController();
