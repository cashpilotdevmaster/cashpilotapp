import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import Contas from './components/Contas';
import Entradas from './components/Entradas';
import Saidas from './components/Saidas';
import Reservas from './components/Reservas';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contas" element={<Contas />} />
            <Route path="/entradas" element={<Entradas />} />
            <Route path="/saidas" element={<Saidas />} />
            <Route path="/reservas" element={<Reservas />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;