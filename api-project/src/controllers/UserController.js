const UserService = require('../services/UserService');

class UserController {
  async index(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await UserService.findAll(page, limit);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async show(req, res) {
    try {
      const user = await UserService.findById(req.params.id);
      return res.status(200).json(user);
    } catch (err) {
      return res.status(404).json({ error: err.message });
    }
  }

  async store(req, res) {
    try {
      const user = await UserService.create(req.body);
      return res.status(201).json(user);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const user = await UserService.update(req.params.id, req.body);
      return res.status(200).json(user);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async destroy(req, res) {
    try {
      const result = await UserService.delete(req.params.id);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new UserController();
