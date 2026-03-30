const { Router } = require('express');
const ProductCategoryController = require('../controllers/ProductCategoryController');

const router = Router();

router.get('/', ProductCategoryController.index.bind(ProductCategoryController));
router.get('/:id', ProductCategoryController.show.bind(ProductCategoryController));
router.post('/', ProductCategoryController.store.bind(ProductCategoryController));
router.put('/:id', ProductCategoryController.update.bind(ProductCategoryController));
router.delete('/:id', ProductCategoryController.destroy.bind(ProductCategoryController));

module.exports = router;
