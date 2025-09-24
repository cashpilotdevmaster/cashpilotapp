module.exports = (sequelize, DataTypes) => {
  const Conta = sequelize.define('Conta', {
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    tipo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    saldo: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    limiteCredito: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    principal: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  });

  Conta.associate = (models) => {
    Conta.hasMany(models.Entrada, {
      foreignKey: 'contaId',
      as: 'entradas'
    });
    Conta.hasMany(models.Saida, {
      foreignKey: 'contaPagamentoId',
      as: 'saidas'
    });
  };

  return Conta;
};