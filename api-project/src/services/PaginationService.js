class PaginationService {
  /**
   * Paginate a Sequelize model query
   * @param {Object} model - Sequelize Model
   * @param {Object} options - Sequelize findAndCountAll options (where, include, order, etc.)
   * @param {number} page - Current page (default: 1)
   * @param {number} limit - Items per page (default: 10)
   * @returns {Object} Paginated result
   */
  static async paginate(model, options = {}, page = 1, limit = 10) {
    const parsedPage = Math.max(1, parseInt(page, 10) || 1);
    const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const offset = (parsedPage - 1) * parsedLimit;

    const { count, rows } = await model.findAndCountAll({
      ...options,
      limit: parsedLimit,
      offset,
    });

    const totalPages = Math.ceil(count / parsedLimit);

    return {
      data: rows,
      meta: {
        total: count,
        page: parsedPage,
        limit: parsedLimit,
        totalPages,
        hasNextPage: parsedPage < totalPages,
        hasPrevPage: parsedPage > 1,
      },
    };
  }
}

module.exports = PaginationService;
