const express = require('express');
const router = express.Router();
const penyewaanController = require('../controller/penyewaanController');
const auth = require('../middleware/auth');

router.get('/', penyewaanController.getAll);
router.get('/:id', penyewaanController.getById);
router.get('/:id/detail', penyewaanController.getDetailBySewa);
router.get('/:id/pembayaran', penyewaanController.getPembayaranBySewa);
router.post('/', penyewaanController.create);
router.put('/:id', penyewaanController.update);
router.delete('/:id', auth, penyewaanController.remove);

module.exports = router;