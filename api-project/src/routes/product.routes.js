const { Router } = require('express');
const ProductController = require('../controllers/ProductController');

const router = Router();

router.get('/', ProductController.index.bind(ProductController));
router.get('/:id', ProductController.show.bind(ProductController));
router.post('/', ProductController.store.bind(ProductController));
router.put('/:id', ProductController.update.bind(ProductController));
router.delete('/:id', ProductController.destroy.bind(ProductController));

module.exports = router;
