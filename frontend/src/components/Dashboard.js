import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
  const [saldoTotal, setSaldoTotal] = useState(0);
  const [gastoFixo, setGastoFixo] = useState(0);
  const [gastoVariavel, setGastoVariavel] = useState(0);
  const [reserva, setReserva] = useState(0);
  const [saldoLiquido, setSaldoLiquido] = useState(0);

  // Dados de exemplo para demonstração
  useEffect(() => {
    // Simulação de dados
    setSaldoTotal(5000);
    setGastoFixo(1500);
    setGastoVariavel(800);
    setReserva(1000);
    setSaldoLiquido(1700);
  }, []);

  const pieData = {
    labels: ['Gastos Fixos', 'Gastos Variáveis', 'Reserva', 'Saldo Líquido'],
    datasets: [
      {
        data: [gastoFixo, gastoVariavel, reserva, saldoLiquido],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
    datasets: [
      {
        label: 'Entradas',
        data: [2500, 0, 2500, 0],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
      {
        label: 'Saídas',
        data: [800, 500, 700, 300],
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
      },
    ],
  };

  return (
    <div className="dashboard">
      <h1>Dashboard Financeiro</h1>
      
      <div className="summary-cards">
        <div className="card">
          <h3>Saldo Total</h3>
          <p className="amount">R$ {saldoTotal.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Gastos Fixos</h3>
          <p className="amount">R$ {gastoFixo.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Gastos Variáveis</h3>
          <p className="amount">R$ {gastoVariavel.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Reserva</h3>
          <p className="amount">R$ {reserva.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Saldo Líquido</h3>
          <p className="amount">R$ {saldoLiquido.toFixed(2)}</p>
        </div>
      </div>

      <div className="charts">
        <div className="chart-container">
          <h2>Distribuição de Recursos</h2>
          <Pie data={pieData} />
        </div>
        <div className="chart-container">
          <h2>Fluxo Mensal</h2>
          <Bar data={barData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;