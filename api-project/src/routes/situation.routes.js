const { Router } = require('express');
const SituationController = require('../controllers/SituationController');

const router = Router();

router.get('/', SituationController.index.bind(SituationController));
router.get('/:id', SituationController.show.bind(SituationController));
router.post('/', SituationController.store.bind(SituationController));
router.put('/:id', SituationController.update.bind(SituationController));
router.delete('/:id', SituationController.destroy.bind(SituationController));

module.exports = router;
