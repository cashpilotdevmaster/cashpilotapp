module.exports = (sequelize, DataTypes) => {
  const Saida = sequelize.define('Saida', {
    descricao: {
      type: DataTypes.STRING,
      allowNull: false
    },
    valor: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    data: {
      type: DataTypes.DATE,
      allowNull: false
    },
    frequencia: {
      type: DataTypes.ENUM('unica', 'diaria', 'quinzenal', 'mensal'),
      defaultValue: 'unica'
    },
    categoria: {
      type: DataTypes.ENUM('fixa', 'variavel'),
      defaultValue: 'variavel'
    },
    prioridade: {
      type: DataTypes.INTEGER,
      defaultValue: 1
    }
  });

  Saida.associate = (models) => {
    Saida.belongsTo(models.Conta, {
      foreignKey: 'contaPagamentoId',
      as: 'contaPagamento'
    });
  };

  return Saida;
};