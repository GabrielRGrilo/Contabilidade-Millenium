const Log = require("../models/logModel");
const Usuario = require("../models/userModel");

const getLogsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res
        .status(400)
        .json({ error: "Parâmetro 'userId' é obrigatório." });
    }

    const logs = await Log.findAll({
      where: { user_id: userId },
      include: {
        model: Usuario,
        attributes: ["id", "nome", "email"],
      },
      order: [["created_at", "DESC"]],
    });

    res.status(200).json(logs);
  } catch (error) {
    console.error("Erro ao buscar logs por usuário:", error);
    res.status(500).json({ error: "Erro interno do servidor." });
  }
};

const getAllLogs = async (req, res) => {
  try {
    const logs = await Log.findAll({
      include: {
        model: Usuario,
        attributes: ["id", "nome", "email"],
      },
      order: [["created_at", "DESC"]],
    });

    res.status(200).json(logs);
  } catch (error) {
    console.error("Erro ao buscar todos os logs:", error);
    res.status(500).json({ error: "Erro interno do servidor." });
  }
};

module.exports = {
  getLogsByUser,
  getAllLogs,
};
