const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const Categoria = require("./categoriaModel");

const Tipo = sequelize.define(
  "Tipo",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    descricao: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    tableName: "Tipo",
    timestamps: false,
  }
);

// Relação: Um `Tipo` pertence a uma `Area`
Tipo.belongsTo(Categoria, { foreignKey: "categoria_id", onDelete: "CASCADE" });

module.exports = Tipo;
