const { Router } = require('express');

const situationRoutes = require('./situation.routes');
const userRoutes = require('./user.routes');
const productCategoryRoutes = require('./productCategory.routes');
const productSituationRoutes = require('./productSituation.routes');
const productRoutes = require('./product.routes');

const router = Router();

router.use('/situations', situationRoutes);
router.use('/users', userRoutes);
router.use('/product-categories', productCategoryRoutes);
router.use('/product-situations', productSituationRoutes);
router.use('/products', productRoutes);

module.exports = router;
