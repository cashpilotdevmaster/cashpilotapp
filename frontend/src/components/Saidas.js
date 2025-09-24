import React, { useState, useEffect } from 'react';
import './Saidas.css';

const Saidas = () => {
  const [saidas, setSaidas] = useState([]);
  const [contas, setContas] = useState([]);
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    data: '',
    frequencia: 'unica',
    categoria: 'variavel',
    prioridade: 1,
    contaPagamentoId: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Simulação de dados para demonstração
  useEffect(() => {
    // Em um ambiente real, isso seria uma chamada à API
    const saidasSimuladas = [
      { id: 1, descricao: 'Aluguel', valor: 1200, data: '2023-11-10', frequencia: 'mensal', categoria: 'fixa', prioridade: 1, contaPagamentoId: 1 },
      { id: 2, descricao: 'Internet', valor: 120, data: '2023-11-15', frequencia: 'mensal', categoria: 'fixa', prioridade: 2, contaPagamentoId: 1 },
      { id: 3, descricao: 'Supermercado', valor: 500, data: '2023-11-05', frequencia: 'quinzenal', categoria: 'variavel', prioridade: 1, contaPagamentoId: 2 }
    ];
    
    const contasSimuladas = [
      { id: 1, nome: 'C6 Bank' },
      { id: 2, nome: 'Nubank' },
      { id: 3, nome: 'Willbank' }
    ];
    
    setSaidas(saidasSimuladas);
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
      const updatedSaidas = saidas.map(saida => 
        saida.id === currentId ? { ...formData, id: currentId } : saida
      );
      setSaidas(updatedSaidas);
      setMessage({ text: 'Saída atualizada com sucesso!', type: 'success' });
    } else {
      // Simulação de criação
      const newSaida = {
        ...formData,
        id: saidas.length + 1
      };
      setSaidas([...saidas, newSaida]);
      setMessage({ text: 'Saída criada com sucesso!', type: 'success' });
    }
    
    resetForm();
  };

  const handleEdit = (saida) => {
    setFormData(saida);
    setEditMode(true);
    setCurrentId(saida.id);
  };

  const handleDelete = (id) => {
    // Simulação de exclusão
    setSaidas(saidas.filter(saida => saida.id !== id));
    setMessage({ text: 'Saída excluída com sucesso!', type: 'success' });
  };

  const resetForm = () => {
    setFormData({
      descricao: '',
      valor: '',
      data: '',
      frequencia: 'unica',
      categoria: 'variavel',
      prioridade: 1,
      contaPagamentoId: ''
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
    const conta = contas.find(c => c.id === parseInt(contaId));
    return conta ? conta.nome : 'N/A';
  };

  return (
    <div className="saidas-container">
      <h1>Gestão de Saídas</h1>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}
      
      <div className="saidas-grid">
        <div className="saidas-form card">
          <h2>{editMode ? 'Editar Saída' : 'Nova Saída'}</h2>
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
              <label htmlFor="data">Data de Vencimento</label>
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
              <label htmlFor="categoria">Categoria</label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                required
              >
                <option value="fixa">Fixa</option>
                <option value="variavel">Variável</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="prioridade">Prioridade (1-5)</label>
              <input
                type="number"
                id="prioridade"
                name="prioridade"
                value={formData.prioridade}
                onChange={handleChange}
                min="1"
                max="5"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="contaPagamentoId">Conta de Pagamento</label>
              <select
                id="contaPagamentoId"
                name="contaPagamentoId"
                value={formData.contaPagamentoId}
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
        
        <div className="saidas-list">
          <h2>Minhas Saídas</h2>
          {saidas.length === 0 ? (
            <p>Nenhuma saída cadastrada.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Valor (R$)</th>
                  <th>Vencimento</th>
                  <th>Frequência</th>
                  <th>Categoria</th>
                  <th>Prioridade</th>
                  <th>Conta</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {saidas.map((saida) => (
                  <tr key={saida.id}>
                    <td>{saida.descricao}</td>
                    <td>{parseFloat(saida.valor).toFixed(2)}</td>
                    <td>{formatDate(saida.data)}</td>
                    <td>{saida.frequencia}</td>
                    <td>{saida.categoria}</td>
                    <td>{saida.prioridade}</td>
                    <td>{getContaNome(saida.contaPagamentoId)}</td>
                    <td>
                      <button 
                        className="btn-edit" 
                        onClick={() => handleEdit(saida)}
                      >
                        Editar
                      </button>
                      <button 
                        className="btn-delete" 
                        onClick={() => handleDelete(saida.id)}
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

export default Saidas;