module.exports = (sequelize, DataTypes) => {
  const Entrada = sequelize.define('Entrada', {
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
    tipo: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

  Entrada.associate = (models) => {
    Entrada.belongsTo(models.Conta, {
      foreignKey: 'contaId',
      as: 'conta'
    });
  };

  return Entrada;
};