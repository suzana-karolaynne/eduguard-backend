const funcionarioService = require('../services/funcionarioService');

async function criar(req, res) {
  try {
    const resultado = await funcionarioService.criarFuncionario(req.body);
    res.json(resultado);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
}

module.exports = {
  criar
};