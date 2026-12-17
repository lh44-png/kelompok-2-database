const express = require('express');
const router = express.Router();
const pembayaranController = require('../controller/pembayaranController');
const auth = require('../middleware/auth');

router.get('/', pembayaranController.getAll);
router.get('/:id', pembayaranController.getById);
router.post('/', pembayaranController.create);
router.put('/:id', pembayaranController.update);
router.delete('/:id', auth, pembayaranController.remove);

module.exports = router;