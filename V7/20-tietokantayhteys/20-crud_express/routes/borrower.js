const express = require('express');
const router = express.Router();
const borrowerController = require('../controllers/borrowerController');

// GET all borrowers
router.get('/', borrowerController.getAllBorrowers);

// GET one borrower by id
router.get('/:id', borrowerController.getOneBorrower);

// POST new borrower
router.post('/', borrowerController.addBorrower);

// DELETE borrower by id
router.delete('/:id', borrowerController.deleteBorrower);

// PUT (update) borrower by id
router.put('/:id', borrowerController.updateBorrower);

module.exports = router;
