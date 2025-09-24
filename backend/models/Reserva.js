module.exports = (sequelize, DataTypes) => {
  const Reserva = sequelize.define('Reserva', {
    descricao: {
      type: DataTypes.STRING,
      allowNull: false
    },
    valor: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    periodo: {
      type: DataTypes.ENUM('quinzenal', 'mensal'),
      defaultValue: 'mensal'
    }
  });

  Reserva.associate = (models) => {
    Reserva.belongsTo(models.Conta, {
      foreignKey: 'contaId',
      as: 'conta'
    });
  };

  return Reserva;
};