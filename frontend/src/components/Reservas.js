import React, { useState, useEffect } from 'react';
import './Reservas.css';

const Reservas = () => {
  const [reservas, setReservas] = useState([]);
  const [contas, setContas] = useState([]);
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    periodo: '',
    contaId: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Simulação de dados para demonstração
  useEffect(() => {
    // Em um ambiente real, isso seria uma chamada à API
    const reservasSimuladas = [
      { id: 1, descricao: 'Emergências', valor: 5000, periodo: '6 meses', contaId: 1 },
      { id: 2, descricao: 'Férias', valor: 3000, periodo: '12 meses', contaId: 2 },
      { id: 3, descricao: 'Novo Carro', valor: 15000, periodo: '24 meses', contaId: 3 }
    ];
    
    const contasSimuladas = [
      { id: 1, nome: 'C6 Bank' },
      { id: 2, nome: 'Nubank' },
      { id: 3, nome: 'Willbank' }
    ];
    
    setReservas(reservasSimuladas);
    setContas(contasSimuladas);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editMode) {
      // Simulação de atualização
      const updatedReservas = reservas.map(reserva => 
        reserva.id === currentId ? { ...formData, id: currentId } : reserva
      );
      setReservas(updatedReservas);
      setMessage({ text: 'Reserva atualizada com sucesso!', type: 'success' });
    } else {
      // Simulação de criação
      const newReserva = {
        ...formData,
        id: reservas.length + 1
      };
      setReservas([...reservas, newReserva]);
      setMessage({ text: 'Reserva criada com sucesso!', type: 'success' });
    }
    
    resetForm();
  };

  const handleEdit = (reserva) => {
    setFormData(reserva);
    setEditMode(true);
    setCurrentId(reserva.id);
  };

  const handleDelete = (id) => {
    // Simulação de exclusão
    setReservas(reservas.filter(reserva => reserva.id !== id));
    setMessage({ text: 'Reserva excluída com sucesso!', type: 'success' });
  };

  const resetForm = () => {
    setFormData({
      descricao: '',
      valor: '',
      periodo: '',
      contaId: ''
    });
    setEditMode(false);
    setCurrentId(null);
  };

  // Função para encontrar o nome da conta pelo ID
  const getContaNome = (contaId) => {
    const conta = contas.find(c => c.id === parseInt(contaId));
    return conta ? conta.nome : 'N/A';
  };

  return (
    <div className="reservas-container">
      <h1>Gestão de Reservas</h1>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}
      
      <div className="reservas-grid">
        <div className="reservas-form card">
          <h2>{editMode ? 'Editar Reserva' : 'Nova Reserva'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="descricao">Descrição</label>
              <input
                type="text"
                id="descricao"
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="valor">Valor Alvo (R$)</label>
              <input
                type="number"
                id="valor"
                name="valor"
                value={formData.valor}
                onChange={handleChange}
                step="0.01"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="periodo">Período</label>
              <input
                type="text"
                id="periodo"
                name="periodo"
                value={formData.periodo}
                onChange={handleChange}
                placeholder="Ex: 6 meses, 1 ano"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="contaId">Conta Associada</label>
              <select
                id="contaId"
                name="contaId"
                value={formData.contaId}
                onChange={handleChange}
                required
              >
                <option value="">Selecione uma conta</option>
                {contas.map(conta => (
                  <option key={conta.id} value={conta.id}>
                    {conta.nome}
                  </option>
                ))}
              </select>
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
        
        <div className="reservas-list">
          <h2>Minhas Reservas</h2>
          {reservas.length === 0 ? (
            <p>Nenhuma reserva cadastrada.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Valor Alvo (R$)</th>
                  <th>Período</th>
                  <th>Conta</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {reservas.map((reserva) => (
                  <tr key={reserva.id}>
                    <td>{reserva.descricao}</td>
                    <td>{parseFloat(reserva.valor).toFixed(2)}</td>
                    <td>{reserva.periodo}</td>
                    <td>{getContaNome(reserva.contaId)}</td>
                    <td>
                      <button 
                        className="btn-edit" 
                        onClick={() => handleEdit(reserva)}
                      >
                        Editar
                      </button>
                      <button 
                        className="btn-delete" 
                        onClick={() => handleDelete(reserva.id)}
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

export default Reservas;