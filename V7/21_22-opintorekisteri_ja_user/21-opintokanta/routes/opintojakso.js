const express = require('express');
const router = express.Router();
const opintojaksoController = require('../controllers/opintojaksoController');

router.get('/', opintojaksoController.getAllOpintojakso);
router.get('/:id', opintojaksoController.getOneOpintojakso);
router.post('/', opintojaksoController.addOpintojakso);
router.put('/:id', opintojaksoController.updateOpintojakso);
router.delete('/:id', opintojaksoController.deleteOpintojakso);

module.exports = router;
