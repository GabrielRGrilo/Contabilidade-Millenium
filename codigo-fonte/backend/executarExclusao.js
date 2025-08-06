require("dotenv").config();
const excluirDocumentosAntigos = require("../backend/v1/services/excluirDocumentosAntigosService"); // ajuste o caminho conforme a localização real

(async () => {
  try {
    await excluirDocumentosAntigos();
    console.log("Documentos antigos excluídos com sucesso!");
  } catch (error) {
    console.error("Erro ao excluir documentos:", error);
  }
})();