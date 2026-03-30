class ProductEntity {
  constructor({ id, name, productSituationId, productCategoryId, createdAt, updatedAt }) {
    this.id = id;
    this.name = name;
    this.productSituationId = productSituationId;
    this.productCategoryId = productCategoryId;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = ProductEntity;
