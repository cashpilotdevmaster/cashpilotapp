const express = require('express');
const router = express.Router();
const contaController = require('../controllers/contaController');

// Rotas para contas
router.post('/', contaController.create);
router.get('/', contaController.findAll);
router.get('/:id', contaController.findOne);
router.put('/:id', contaController.update);
router.delete('/:id', contaController.delete);

module.exports = router;