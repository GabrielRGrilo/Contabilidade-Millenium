const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Categoria = sequelize.define(
  "Categoria",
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
    tableName: "Categoria",
    timestamps: false,
  }
);

module.exports = Categoria;
