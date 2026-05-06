const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = require('./config/database');

app.get('/', (req, res) => {
  res.send('API EduGuard rodando ');
});

app.get('/teste-db', async (req, res) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = app;

const authController = require('./controllers/authController');

app.post('/login', authController.login);

const funcionarioController = require('./controllers/funcionarioController');

app.post('/funcionarios', funcionarioController.criar);