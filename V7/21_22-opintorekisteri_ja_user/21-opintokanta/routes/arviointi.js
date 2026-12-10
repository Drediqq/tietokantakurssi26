const express = require('express');
const router = express.Router();
const arviointiController = require('../controllers/arviointiController');

router.get('/', arviointiController.getAllArviointi);
router.get('/:id', arviointiController.getOneArviointi);
router.post('/', arviointiController.addArviointi);
router.put('/:id', arviointiController.updateArviointi);
router.delete('/:id', arviointiController.deleteArviointi);

module.exports = router;
