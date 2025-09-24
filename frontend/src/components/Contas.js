import React, { useState, useEffect } from 'react';
import './Contas.css';

const Contas = () => {
  const [contas, setContas] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    tipo: 'Corrente',
    saldo: 0,
    limiteCredito: 0,
    principal: false
  });
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Simulação de dados para demonstração
  useEffect(() => {
    // Em um ambiente real, isso seria uma chamada à API
    const contasSimuladas = [
      { id: 1, nome: 'C6 Bank', tipo: 'Corrente', saldo: 3500, limiteCredito: 2000, principal: true },
      { id: 2, nome: 'Nubank', tipo: 'Corrente', saldo: 1200, limiteCredito: 1500, principal: false },
      { id: 3, nome: 'Willbank', tipo: 'Poupança', saldo: 800, limiteCredito: 0, principal: false }
    ];
    setContas(contasSimuladas);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editMode) {
      // Simulação de atualização
      const updatedContas = contas.map(conta => 
        conta.id === currentId ? { ...formData, id: currentId } : conta
      );
      setContas(updatedContas);
      setMessage({ text: 'Conta atualizada com sucesso!', type: 'success' });
    } else {
      // Simulação de criação
      const newConta = {
        ...formData,
        id: contas.length + 1
      };
      setContas([...contas, newConta]);
      setMessage({ text: 'Conta criada com sucesso!', type: 'success' });
    }
    
    resetForm();
  };

  const handleEdit = (conta) => {
    setFormData(conta);
    setEditMode(true);
    setCurrentId(conta.id);
  };

  const handleDelete = (id) => {
    // Simulação de exclusão
    setContas(contas.filter(conta => conta.id !== id));
    setMessage({ text: 'Conta excluída com sucesso!', type: 'success' });
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      tipo: 'Corrente',
      saldo: 0,
      limiteCredito: 0,
      principal: false
    });
    setEditMode(false);
    setCurrentId(null);
  };

  return (
    <div className="contas-container">
      <h1>Gerenciamento de Contas</h1>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}
      
      <div className="contas-grid">
        <div className="contas-form card">
          <h2>{editMode ? 'Editar Conta' : 'Nova Conta'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nome">Nome da Conta</label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="tipo">Tipo de Conta</label>
              <select
                id="tipo"
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
                required
              >
                <option value="Corrente">Corrente</option>
                <option value="Poupança">Poupança</option>
                <option value="Investimento">Investimento</option>
                <option value="Crédito">Crédito</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="saldo">Saldo Atual (R$)</label>
              <input
                type="number"
                id="saldo"
                name="saldo"
                value={formData.saldo}
                onChange={handleChange}
                step="0.01"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="limiteCredito">Limite de Crédito (R$)</label>
              <input
                type="number"
                id="limiteCredito"
                name="limiteCredito"
                value={formData.limiteCredito}
                onChange={handleChange}
                step="0.01"
              />
            </div>
            
            <div className="form-group checkbox-group">
              <input
                type="checkbox"
                id="principal"
                name="principal"
                checked={formData.principal}
                onChange={handleChange}
              />
              <label htmlFor="principal">Conta Principal</label>
            </div>
            
            <div className="form-buttons">
              <button type="submit" className="btn-primary">
                {editMode ? 'Atualizar' : 'Adicionar'}
              </button>
              {editMode && (
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
        
        <div className="contas-list">
          <h2>Minhas Contas</h2>
          {contas.length === 0 ? (
            <p>Nenhuma conta cadastrada.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Tipo</th>
                  <th>Saldo (R$)</th>
                  <th>Limite (R$)</th>
                  <th>Principal</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {contas.map((conta) => (
                  <tr key={conta.id}>
                    <td>{conta.nome}</td>
                    <td>{conta.tipo}</td>
                    <td>{parseFloat(conta.saldo).toFixed(2)}</td>
                    <td>{parseFloat(conta.limiteCredito).toFixed(2)}</td>
                    <td>{conta.principal ? 'Sim' : 'Não'}</td>
                    <td>
                      <button 
                        className="btn-edit" 
                        onClick={() => handleEdit(conta)}
                      >
                        Editar
                      </button>
                      <button 
                        className="btn-delete" 
                        onClick={() => handleDelete(conta.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contas;