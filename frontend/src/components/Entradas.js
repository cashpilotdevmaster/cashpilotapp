import React, { useState, useEffect } from 'react';
import './Entradas.css';

const Entradas = () => {
  const [entradas, setEntradas] = useState([]);
  const [contas, setContas] = useState([]);
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    data: '',
    frequencia: 'unica',
    tipo: '',
    contaId: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Simulação de dados para demonstração
  useEffect(() => {
    // Em um ambiente real, isso seria uma chamada à API
    const entradasSimuladas = [
      { id: 1, descricao: 'Salário', valor: 3500, data: '2023-11-05', frequencia: 'mensal', tipo: 'Salário', contaId: 1 },
      { id: 2, descricao: 'Freelance', valor: 800, data: '2023-11-15', frequencia: 'unica', tipo: 'Serviço', contaId: 2 },
      { id: 3, descricao: 'Dividendos', valor: 200, data: '2023-11-20', frequencia: 'mensal', tipo: 'Investimento', contaId: 1 }
    ];
    
    const contasSimuladas = [
      { id: 1, nome: 'C6 Bank' },
      { id: 2, nome: 'Nubank' },
      { id: 3, nome: 'Willbank' }
    ];
    
    setEntradas(entradasSimuladas);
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
      const updatedEntradas = entradas.map(entrada => 
        entrada.id === currentId ? { ...formData, id: currentId } : entrada
      );
      setEntradas(updatedEntradas);
      setMessage({ text: 'Entrada atualizada com sucesso!', type: 'success' });
    } else {
      // Simulação de criação
      const newEntrada = {
        ...formData,
        id: entradas.length + 1
      };
      setEntradas([...entradas, newEntrada]);
      setMessage({ text: 'Entrada criada com sucesso!', type: 'success' });
    }
    
    resetForm();
  };

  const handleEdit = (entrada) => {
    setFormData(entrada);
    setEditMode(true);
    setCurrentId(entrada.id);
  };

  const handleDelete = (id) => {
    // Simulação de exclusão
    setEntradas(entradas.filter(entrada => entrada.id !== id));
    setMessage({ text: 'Entrada excluída com sucesso!', type: 'success' });
  };

  const resetForm = () => {
    setFormData({
      descricao: '',
      valor: '',
      data: '',
      frequencia: 'unica',
      tipo: '',
      contaId: ''
    });
    setEditMode(false);
    setCurrentId(null);
  };

  // Função para formatar a data para exibição
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  // Função para encontrar o nome da conta pelo ID
  const getContaNome = (contaId) => {
    const conta = contas.find(c => c.id === contaId);
    return conta ? conta.nome : 'N/A';
  };

  return (
    <div className="entradas-container">
      <h1>Gestão de Entradas</h1>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}
      
      <div className="entradas-grid">
        <div className="entradas-form card">
          <h2>{editMode ? 'Editar Entrada' : 'Nova Entrada'}</h2>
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
              <label htmlFor="valor">Valor (R$)</label>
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
              <label htmlFor="data">Data</label>
              <input
                type="date"
                id="data"
                name="data"
                value={formData.data}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="frequencia">Frequência</label>
              <select
                id="frequencia"
                name="frequencia"
                value={formData.frequencia}
                onChange={handleChange}
                required
              >
                <option value="unica">Única</option>
                <option value="diaria">Diária</option>
                <option value="quinzenal">Quinzenal</option>
                <option value="mensal">Mensal</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="tipo">Tipo</label>
              <input
                type="text"
                id="tipo"
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="contaId">Conta</label>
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
        
        <div className="entradas-list">
          <h2>Minhas Entradas</h2>
          {entradas.length === 0 ? (
            <p>Nenhuma entrada cadastrada.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Valor (R$)</th>
                  <th>Data</th>
                  <th>Frequência</th>
                  <th>Tipo</th>
                  <th>Conta</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {entradas.map((entrada) => (
                  <tr key={entrada.id}>
                    <td>{entrada.descricao}</td>
                    <td>{parseFloat(entrada.valor).toFixed(2)}</td>
                    <td>{formatDate(entrada.data)}</td>
                    <td>{entrada.frequencia}</td>
                    <td>{entrada.tipo}</td>
                    <td>{getContaNome(entrada.contaId)}</td>
                    <td>
                      <button 
                        className="btn-edit" 
                        onClick={() => handleEdit(entrada)}
                      >
                        Editar
                      </button>
                      <button 
                        className="btn-delete" 
                        onClick={() => handleDelete(entrada.id)}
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

export default Entradas;