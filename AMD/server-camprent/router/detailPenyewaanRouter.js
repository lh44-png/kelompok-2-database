const express = require('express');
const router = express.Router();
const detailPenyewaanController = require('../controller/detailPenyewaanController');
const auth = require('../middleware/auth');

router.get('/', detailPenyewaanController.getAll);
router.post('/', detailPenyewaanController.create);
router.put('/:id', detailPenyewaanController.update);
router.delete('/:id', auth, detailPenyewaanController.remove);

module.exports = router;