const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Contato = sequelize.define(
  "Contato",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      unique: false,
      allowNull: false,
    },
    message: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    deletedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "Contato",
    timestamps: true,
    paranoid: false,
  }
);

module.exports = Contato;
