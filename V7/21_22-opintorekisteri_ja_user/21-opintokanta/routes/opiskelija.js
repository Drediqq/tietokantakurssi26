const express = require('express');
const router = express.Router();
const opiskelijaController = require('../controllers/opiskelijaController');

router.get('/', opiskelijaController.getAllOpiskelija);
router.get('/:id', opiskelijaController.getOneOpiskelija);
router.post('/', opiskelijaController.addOpiskelija);
router.put('/:id', opiskelijaController.updateOpiskelija);
router.delete('/:id', opiskelijaController.deleteOpiskelija);

module.exports = router;
