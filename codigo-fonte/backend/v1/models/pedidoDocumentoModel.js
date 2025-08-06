const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const Cliente = require("./clientModel");
const Categoria = require("./categoriaModel");
const Usuario = require("./userModel");

const PedidoDocumento = sequelize.define(
  "PedidoDocumento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pendente", "entregue"),
      allowNull: false,
      defaultValue: "pendente",
    },
    criado_em: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    acessado_em: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    entregue_em: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "PedidoDocumento",
    timestamps: true,
  }
);

// Relação
PedidoDocumento.belongsTo(Cliente, {
  foreignKey: "cliente_id",
  onDelete: "CASCADE",
});
PedidoDocumento.belongsTo(Usuario, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
});
PedidoDocumento.belongsTo(Categoria, {
  foreignKey: "categoria_id",
  onDelete: "CASCADE",
  as: "Categoria",
});

module.exports = PedidoDocumento;
