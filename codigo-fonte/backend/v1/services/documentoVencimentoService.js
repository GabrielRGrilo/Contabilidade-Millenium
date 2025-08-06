require("dotenv").config();
const dayjs = require("dayjs");
const Documento = require("../models/documentoModel");
const Cliente = require("../models/clientModel");
const { Op } = require("sequelize");
const { enviarEmail } = require("../services/emailService");

async function notificarDocumentosVencendo() {
  const diasAviso = 7;
  const hoje = dayjs();
  const limite = hoje.add(diasAviso, "day").toDate();

  try {
    const documentos = await Documento.findAll({
      where: {
        vencimento: {
          [Op.between]: [new Date(), limite],
        },
      },
      include: [
        {
          model: Cliente,
          as: "Cliente",
        },
      ],
    });

    console.log(`Documentos encontrados: ${documentos.length}`);
    if (documentos.length === 0) {
      console.log("Nenhum documento com vencimento próximo encontrado.");
      return;
    }

    const tarefasDeEnvio = documentos.map(async (doc) => {
      const cliente = doc.Cliente;

      if (!cliente?.email) {
        console.warn(`Cliente sem email para documento ${doc.nome_arquivo}`);
        return;
      }

      const dataVencimentoFormatada = dayjs(doc.vencimento).format(
        "DD/MM/YYYY"
      );

      const mensagem = `
        <div style="font-family: Arial, sans-serif; font-size: 14px;">
          <h2>Olá ${cliente.nome}!</h2>
          <p>O documento <strong>${doc.nome_arquivo}</strong> vence em <strong>${dataVencimentoFormatada}</strong>.</p>
          <p>Por favor, verifique e tome as devidas providências.</p>
          <br/>
          <p>Atenciosamente,<br/>Contabilidade Millenium</p>
        </div>
      `;

      try {
        await enviarEmail({
          to: cliente.email,
          subject: "Aviso de vencimento de documento",
          html: mensagem,
        });
        console.log(`E-mail enviado para ${cliente.email}`);
      } catch (err) {
        console.warn(
          `Falha ao enviar email para ${cliente.email}: ${err.message}`
        );
      }
    });

    await Promise.all(tarefasDeEnvio);

    console.log("Todos os avisos de vencimento foram enviados.");
  } catch (err) {
    console.error("Erro ao enviar avisos de documentos:", err);
    throw err;
  }
}

module.exports = notificarDocumentosVencendo;
