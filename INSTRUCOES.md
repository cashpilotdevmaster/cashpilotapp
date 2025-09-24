# Instruções para Execução do CashPilot

## Pré-requisitos
- Node.js (v14+)
- PostgreSQL

## Passos para Execução

### 1. Configuração do Banco de Dados
1. Crie um banco de dados PostgreSQL chamado `cashpilot`
2. Configure as credenciais no arquivo `.env` na pasta `backend`

### 2. Instalação das Dependências

#### Backend
```
cd backend
npm install
```

#### Frontend
```
cd frontend
npm install
```

### 3. Inicialização

#### Backend
```
cd backend
npm start
```
O servidor backend estará disponível em: http://localhost:5000

#### Frontend
```
cd frontend
npm start
```
A aplicação frontend estará disponível em: http://localhost:3000

## Estrutura do Projeto

O CashPilot está organizado em duas partes principais:

### Backend (Node.js/Express)
- Modelos de dados (Sequelize)
- APIs RESTful
- Conexão com banco de dados PostgreSQL

### Frontend (React)
- Interface responsiva
- Componentes para gestão de contas, entradas, saídas e reservas
- Dashboard com visualizações gráficas

## Funcionalidades Implementadas
- Gestão de contas bancárias
- Controle de entradas (receitas)
- Controle de saídas (despesas)
- Gestão de reservas financeiras
- Dashboard com visualizações gráficas