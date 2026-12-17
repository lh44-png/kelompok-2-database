const express = require('express');
const router = express.Router();
const pelangganController = require('../controller/pelangganController');
const auth = require('../middleware/auth');

router.get('/', pelangganController.getAll);
router.get('/:id', pelangganController.getById);
router.post('/', pelangganController.create);
router.put('/:id', pelangganController.update);
router.delete('/:id', auth, pelangganController.remove);

module.exports = router;