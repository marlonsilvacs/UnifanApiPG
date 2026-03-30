// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Erro interno do servidor',
  });
};

module.exports = errorHandler;
