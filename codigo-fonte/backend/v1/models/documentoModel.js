const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const Cliente = require("./clientModel");
const Categoria = require("./categoriaModel");
const Tipo = require("./tipoModel");

const Documento = sequelize.define(
  "Documento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome_arquivo: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    caminho_arquivo: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    vencimento: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    competencia: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
    criado_em: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    acessado_em: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "Documento",
    timestamps: false,
  }
);

// Relações
Documento.belongsTo(Cliente, {
  foreignKey: "cliente_id",
  as: "Cliente",
  onDelete: "CASCADE",
});
Documento.belongsTo(Categoria, {
  foreignKey: "categoria_id",
  as: "Categoria",
  onDelete: "CASCADE",
});
Documento.belongsTo(Tipo, { foreignKey: "tipo_id", onDelete: "CASCADE" });

module.exports = Documento;
