const cron = require("node-cron");
const excluirDocumentosAntigos = require("../services/excluirDocumentosAntigosService");
const notificarDocumentosVencendo = require("../services/documentoVencimentoService")

// Executa diariamente às 02:00 da manhã
cron.schedule("00 08 * * *", async () => {
  console.log("Iniciando rotina de exclusão de documentos antigos e executando verificação diária de vencimento de documentos...");
  await excluirDocumentosAntigos();
  await notificarDocumentosVencendo();
}, {
  timezone: "America/Sao_Paulo"
});