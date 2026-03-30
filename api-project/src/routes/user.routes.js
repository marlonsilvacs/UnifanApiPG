const { Router } = require('express');
const UserController = require('../controllers/UserController');

const router = Router();

router.get('/', UserController.index.bind(UserController));
router.get('/:id', UserController.show.bind(UserController));
router.post('/', UserController.store.bind(UserController));
router.put('/:id', UserController.update.bind(UserController));
router.delete('/:id', UserController.destroy.bind(UserController));

module.exports = router;
