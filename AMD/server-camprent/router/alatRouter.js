const express = require('express');
const router = express.Router();
const alatController = require('../controller/alatController');
const validasiAlat = require('../middleware/validasiAlat');
const auth = require('../middleware/auth');

router.get('/', alatController.getAll);
router.get('/:id', alatController.getById);
router.post('/', validasiAlat, alatController.create);
router.put('/:id', alatController.update);
router.delete('/:id', auth, alatController.remove);

module.exports = router;