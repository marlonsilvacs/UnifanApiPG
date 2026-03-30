class UserEntity {
  constructor({ id, name, email, situationId, createdAt, updatedAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.situationId = situationId;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = UserEntity;
