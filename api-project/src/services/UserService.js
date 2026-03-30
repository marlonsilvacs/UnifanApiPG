const User = require('../models/User');
const Situation = require('../models/Situation');
const PaginationService = require('./PaginationService');

class UserService {
  async findAll(page, limit) {
    return PaginationService.paginate(
      User,
      { include: [{ model: Situation, as: 'situation' }], order: [['id', 'ASC']] },
      page,
      limit
    );
  }

  async findById(id) {
    const user = await User.findByPk(id, {
      include: [{ model: Situation, as: 'situation' }],
    });
    if (!user) throw new Error('Usuário não encontrado');
    return user;
  }

  async create(data) {
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing) throw new Error('E-mail já cadastrado');
    return User.create(data);
  }

  async update(id, data) {
    const user = await this.findById(id);
    if (data.email && data.email !== user.email) {
      const existing = await User.findOne({ where: { email: data.email } });
      if (existing) throw new Error('E-mail já cadastrado');
    }
    return user.update(data);
  }

  async delete(id) {
    const user = await this.findById(id);
    await user.destroy();
    return { message: 'Usuário removido com sucesso' };
  }
}

module.exports = new UserService();
