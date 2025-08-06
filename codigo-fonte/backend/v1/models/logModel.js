const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const Usuario = require("./userModel");

const Log = sequelize.define(
  "Log",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    action: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "Log",
    timestamps: false,
  }
);

Log.belongsTo(Usuario, { foreignKey: "user_id", onDelete: "SET NULL" });

module.exports = Log;
