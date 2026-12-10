const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAlluser);
router.get('/:id', userController.getOneuser);
router.post('/', userController.adduser);
router.put('/:id', userController.updateuser);
router.delete('/:id', userController.deleteuser);

module.exports = router;

