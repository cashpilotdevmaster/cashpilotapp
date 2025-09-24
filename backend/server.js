require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Sequelize } = require('sequelize');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configuração do banco de dados
const sequelize = new Sequelize({
  dialect: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'cashpilot',
  logging: false
});

// Teste de conexão com o banco de dados
sequelize.authenticate()
  .then(() => console.log('Conexão com o banco de dados estabelecida com sucesso.'))
  .catch(err => console.error('Não foi possível conectar ao banco de dados:', err));

// Rotas
app.get('/', (req, res) => {
  res.json({ message: 'Bem-vindo à API do CashPilot!' });
});

// Importar rotas
const contaRoutes = require('./routes/contaRoutes');
// const entradaRoutes = require('./routes/entradaRoutes');
// const saidaRoutes = require('./routes/saidaRoutes');
// const reservaRoutes = require('./routes/reservaRoutes');

// Usar rotas
app.use('/api/contas', contaRoutes);
// app.use('/api/entradas', entradaRoutes);
// app.use('/api/saidas', saidaRoutes);
// app.use('/api/reservas', reservaRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;