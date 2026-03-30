const ProductSituationService = require('../services/ProductSituationService');

class ProductSituationController {
  async index(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await ProductSituationService.findAll(page, limit);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async show(req, res) {
    try {
      const situation = await ProductSituationService.findById(req.params.id);
      return res.status(200).json(situation);
    } catch (err) {
      return res.status(404).json({ error: err.message });
    }
  }

  async store(req, res) {
    try {
      const situation = await ProductSituationService.create(req.body);
      return res.status(201).json(situation);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const situation = await ProductSituationService.update(req.params.id, req.body);
      return res.status(200).json(situation);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async destroy(req, res) {
    try {
      const result = await ProductSituationService.delete(req.params.id);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new ProductSituationController();
