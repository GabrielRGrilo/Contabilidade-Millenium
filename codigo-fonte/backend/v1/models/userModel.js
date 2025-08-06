const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const Cliente = require("./clientModel");

const Usuario = sequelize.define(
  "Usuario",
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
      unique: true,
      allowNull: false,
    },
    senha_hash: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tipo_usuario: {
      type: DataTypes.ENUM("admin", "user"),
      allowNull: false,
    },
    telefone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    cliente_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Cliente,
        key: "id",
      },
      allowNull: true,
    },
    deletedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "Usuario",
    timestamps: true,
    paranoid: true,
  }
);

// Define a relação entre Usuario e Cliente
Usuario.belongsTo(Cliente, { foreignKey: "cliente_id", onDelete: "SET NULL" });

module.exports = Usuario;
