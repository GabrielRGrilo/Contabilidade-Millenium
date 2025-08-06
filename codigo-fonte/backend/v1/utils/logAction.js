const Log = require("../models/logModel");

async function logAction({
  userId = null,
  action,
  description = "",
  metadata = {},
}) {
  try {
    await Log.create({
      user_id: userId,
      action,
      description,
      metadata,
      created_at: new Date(),
    });
  } catch (error) {
    throw new Error(error.message);
    // console.error("Erro ao registrar log de auditoria:", error);
  }
}

module.exports = logAction;
