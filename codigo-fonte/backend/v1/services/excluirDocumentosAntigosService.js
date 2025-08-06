const { Op } = require("sequelize");
const path = require("path");
const fs = require("fs");
const Documento = require("../models/documentoModel");
const Cliente = require("../models/clientModel");
const Categoria = require("../models/categoriaModel");
const Tipo = require("../models/tipoModel");
const logAction = require("../utils/logAction");
const ACTION_TYPES = require("../utils/auditActionTypes");

async function excluirDocumentosAntigos() {
  const dataLimite = new Date();
  dataLimite.setMonth(dataLimite.getMonth() - 3); // 3 meses atrás

  try {
    const documentos = await Documento.findAll({
      where: {
        criado_em: {
          [Op.lt]: dataLimite,
        },
      },
      include: [
        { model: Cliente, as: "Cliente", attributes: ["nome"] },
        { model: Categoria, as: "Categoria", attributes: ["descricao"] },
        { model: Tipo, attributes: ["descricao"] },
      ],
    });

    for (const documento of documentos) {
      const caminhoAbsoluto = path.resolve(
        "/var/www/backend",
        documento.caminho_arquivo
      );

      if (fs.existsSync(caminhoAbsoluto)) {
        try {
          await fs.promises.unlink(caminhoAbsoluto);
          console.log(`Arquivo excluído: ${caminhoAbsoluto}`);
        } catch (erro) {
          console.error(`Erro ao excluir arquivo ${documento.id}:`, erro);
          continue; // tenta excluir os próximos
        }
      } else {
        console.warn(`Arquivo não encontrado: ${caminhoAbsoluto}`);
      }

      await Documento.destroy({ where: { id: documento.id } });

      await logAction({
        userName: "Sistema",
        action: ACTION_TYPES.DOCUMENT_DELETED,
        description: `O sistema deletou na rotina de manutenção o documento "${documento.nome_arquivo}" do cliente "${documento.Cliente?.nome}" (ID: ${documento.cliente_id})`,
        metadata: {
          cliente_id: documento.cliente_id,
          nome_cliente: documento.Cliente?.nome || null,
          documentos: [
            {
              id: documento.id,
              nome_arquivo: documento.nome_arquivo,
              caminho: documento.caminho_arquivo,
              categoria_id: documento.categoria_id,
              categoria_descricao: documento.Categoria?.descricao || null,
              tipo_id: documento.tipo_id,
              tipo_descricao: documento.Tipo?.descricao || null,
              competencia: documento.competencia,
              vencimento: documento.vencimento,
            },
          ],
        },
      });

      console.log(`Registro excluído do banco: ID ${documento.id}`);
    }

    console.log(
      `Exclusão de documentos antigos concluída. Total: ${documentos.length}`
    );
  } catch (error) {
    console.error("Erro ao excluir documentos antigos:", error);
  }
}

module.exports = excluirDocumentosAntigos;
