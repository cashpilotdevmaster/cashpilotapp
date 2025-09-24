const db = require('../models');
const Conta = db.Conta;

// Criar uma nova conta
exports.create = async (req, res) => {
  try {
    const conta = await Conta.create(req.body);
    return res.status(201).json(conta);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Buscar todas as contas
exports.findAll = async (req, res) => {
  try {
    const contas = await Conta.findAll();
    return res.status(200).json(contas);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Buscar uma conta pelo ID
exports.findOne = async (req, res) => {
  try {
    const conta = await Conta.findByPk(req.params.id);
    if (!conta) {
      return res.status(404).json({ message: 'Conta não encontrada' });
    }
    return res.status(200).json(conta);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Atualizar uma conta
exports.update = async (req, res) => {
  try {
    const conta = await Conta.findByPk(req.params.id);
    if (!conta) {
      return res.status(404).json({ message: 'Conta não encontrada' });
    }
    await conta.update(req.body);
    return res.status(200).json(conta);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Deletar uma conta
exports.delete = async (req, res) => {
  try {
    const conta = await Conta.findByPk(req.params.id);
    if (!conta) {
      return res.status(404).json({ message: 'Conta não encontrada' });
    }
    await conta.destroy();
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};