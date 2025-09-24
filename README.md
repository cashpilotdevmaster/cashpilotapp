# CashPilot - Sistema de Gestão Financeira Pessoal

CashPilot é uma aplicação web para gestão financeira pessoal que permite controlar contas, entradas, saídas e reservas financeiras, além de oferecer visualizações gráficas para melhor compreensão da situação financeira.

## Funcionalidades

- Gestão de contas bancárias
- Controle de entradas (receitas)
- Controle de saídas (despesas)
- Gestão de reservas financeiras
- Dashboard com visualizações gráficas
- Interface responsiva

## Tecnologias Utilizadas

### Backend
- Node.js
- Express
- Sequelize (ORM)
- PostgreSQL

### Frontend
- React
- Chart.js
- React Router
- Axios

## Instalação e Execução

### Pré-requisitos
- Node.js (v14+)
- PostgreSQL

### Configuração do Backend

1. Navegue até a pasta do backend:
```
cd backend
```

2. Instale as dependências:
```
npm install
```

3. Configure as variáveis de ambiente no arquivo `.env` com suas credenciais do PostgreSQL.

4. Inicie o servidor:
```
npm start
```

### Configuração do Frontend

1. Navegue até a pasta do frontend:
```
cd frontend
```

2. Instale as dependências:
```
npm install
```

3. Inicie a aplicação:
```
npm start
```

4. Acesse a aplicação em `http://localhost:3000`

## Estrutura do Projeto

```
CashPilot/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Próximos Passos

- Implementação de autenticação de usuários
- Funcionalidades de simulação financeira
- Sistema de alertas e notificações
- Exportação de relatórios
- Aplicativo mobile