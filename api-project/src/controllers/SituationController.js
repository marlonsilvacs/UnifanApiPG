const SituationService = require('../services/SituationService');

class SituationController {
  async index(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await SituationService.findAll(page, limit);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async show(req, res) {
    try {
      const situation = await SituationService.findById(req.params.id);
      return res.status(200).json(situation);
    } catch (err) {
      return res.status(404).json({ error: err.message });
    }
  }

  async store(req, res) {
    try {
      const situation = await SituationService.create(req.body);
      return res.status(201).json(situation);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const situation = await SituationService.update(req.params.id, req.body);
      return res.status(200).json(situation);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async destroy(req, res) {
    try {
      const result = await SituationService.delete(req.params.id);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new SituationController();
