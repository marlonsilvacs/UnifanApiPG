const { Router } = require('express');
const ProductSituationController = require('../controllers/ProductSituationController');

const router = Router();

router.get('/', ProductSituationController.index.bind(ProductSituationController));
router.get('/:id', ProductSituationController.show.bind(ProductSituationController));
router.post('/', ProductSituationController.store.bind(ProductSituationController));
router.put('/:id', ProductSituationController.update.bind(ProductSituationController));
router.delete('/:id', ProductSituationController.destroy.bind(ProductSituationController));

module.exports = router;
