const authService = require('../services/authService');

async function login(req, res) {
  try {
    const { login, senha } = req.body;

    const result = await authService.login(login, senha);

    res.json(result);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
}

module.exports = {
  login
};