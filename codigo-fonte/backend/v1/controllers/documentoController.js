const Documento = require("../models/documentoModel");
const Categoria = require("../models/categoriaModel");
const Tipo = require("../models/tipoModel");
const Cliente = require("../models/clientModel");
const path = require("path");
const fs = require("fs");
const { enviarEmail } = require("../services/emailService");
const logAction = require("../utils/logAction");
const ACTION_TYPES = require("../utils/auditActionTypes");

exports.uploadDocumento = async (req, res) => {
  try {
    console.log("Dados recebidos:", req.body);
    console.log("Arquivos recebidos:", req.files);
    const { id: userId, nome: userName, email: userEmail } = req.user;
    const body = Object.assign({}, req.body);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ erro: "Nenhum arquivo enviado" });
    }

    const clienteIds = Array.isArray(body.cliente_id)
      ? body.cliente_id
      : [body.cliente_id];
    const categoriaIds = Array.isArray(body.categoria_id)
      ? body.categoria_id
      : [body.categoria_id];
    const tipoIds = Array.isArray(body.tipo_id) ? body.tipo_id : [body.tipo_id];
    const competencias = Array.isArray(body.competencia)
      ? body.competencia
      : [body.competencia];
    const vencimentos = Array.isArray(body.vencimento)
      ? body.vencimento
      : [body.vencimento];

    const clienteIdUnico = parseInt(clienteIds[0], 10);
    const clienteExiste = await Cliente.findByPk(clienteIdUnico);
    if (!clienteExiste) {
      return res
        .status(404)
        .json({ erro: `Cliente com ID ${clienteIdUnico} não encontrado` });
    }

    const documentosCriados = await Promise.all(
      req.files.map(async (file, index) => {
        const competenciaValida = competencias[index] || null;
        const vencimentoValido =
          vencimentos[index] && !isNaN(Date.parse(vencimentos[index]))
            ? vencimentos[index]
            : null;

        const categoriaIdNum = parseInt(categoriaIds[index], 10) || null;
        const tipoIdNum = parseInt(tipoIds[index], 10) || null;

        const documento = await Documento.create({
          nome_arquivo: file.originalname,
          caminho_arquivo: path.posix.join("upload/documentos", file.filename),
          cliente_id: clienteIdUnico,
          categoria_id: categoriaIdNum,
          tipo_id: tipoIdNum,
          competencia: competenciaValida ? competenciaValida.toString() : null,
          vencimento: vencimentoValido,
        });

        return documento;
      })
    );

    const documentosCompletos = await Documento.findAll({
      where: {
        id: documentosCriados.map((doc) => doc.id),
      },
      include: [
        { model: Categoria, as: "Categoria", attributes: ["descricao"] },
        { model: Tipo, attributes: ["descricao"] },
      ],
    });

    await logAction({
      userId,
      userName,
      action: ACTION_TYPES.DOCUMENT_UPLOADED,
      description: `Usuário "${userName}" (ID: ${userId}) fez upload de ${documentosCompletos.length} documento(s) para o cliente "${clienteExiste.nome}" (ID: ${clienteExiste.id})`,
      metadata: {
        cliente_id: clienteExiste.id,
        nome_cliente: clienteExiste.nome,
        documentos: documentosCompletos.map((doc) => ({
          id: doc.id,
          nome_arquivo: doc.nome_arquivo,
          caminho: doc.caminho_arquivo,
          categoria_id: doc.categoria_id,
          categoria_descricao: doc.Categoria?.descricao || null,
          tipo_id: doc.tipo_id,
          tipo_descricao: doc.Tipo?.descricao || null,
          competencia: doc.competencia,
          vencimento: doc.vencimento,
        })),
        ip: req.ip,
        user_agent: req.headers["user-agent"],
      },
    });

    const html = `
      <div style="font-family: Arial, sans-serif; font-size: 14px;">
        <h2>Olá,</h2>
        <p>Foram enviados ${
          documentosCompletos.length
        } documento(s) para o cliente <strong>${
      clienteExiste.nome
    }</strong>.</p>
        <ul>
          ${documentosCompletos
            .map(
              (doc) => `
            <li>
              <strong>${doc.nome_arquivo}</strong> - Categoria: ${
                doc.Categoria?.descricao || "N/A"
              }, Tipo: ${doc.Tipo?.descricao || "N/A"}, Competência: ${
                doc.competencia || "N/A"
              }, Vencimento: ${
                doc.vencimento
                  ? new Date(doc.vencimento).toLocaleDateString()
                  : "N/A"
              }
            </li>`
            )
            .join("")}
        </ul>
        <p>Atenciosamente,<br/>Equipe Millenium</p>
      </div>
    `;

    await enviarEmail({
      to: userEmail, // envia para o e-mail do usuário autenticado
      subject: "Notificação de Upload de Documentos - Millenium",
      html,
    });

    res.status(201).json({
      mensagem: "Documentos enviados com sucesso!",
      documentos: documentosCriados,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ erro: error.message || "Erro ao salvar os documentos" });
  }
};

// Download de documento
exports.downloadDocumento = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId, nome: userName } = req.user;

    const documento = await Documento.findByPk(id, {
      include: [
        {
          model: Cliente,
          as: "Cliente",
          attributes: ["id", "nome"],
        },
        {
          model: Tipo,
          attributes: ["id", "descricao"],
        },
        {
          model: Categoria,
          as: "Categoria",
          attributes: ["id", "descricao"],
        },
      ],
    });

    if (!documento) {
      return res.status(404).json({ erro: "Documento não encontrado" });
    }

    const nomeCliente = documento.Cliente?.nome || "Desconhecido";
    const tipoDocumento = documento.Tipo?.descricao || "Documento";
    const competencia = documento.competencia || "Sem_Competencia";

    const nomeArquivo = `${nomeCliente.replace(
      /\s+/g,
      "_"
    )}-${tipoDocumento.replace(/\s+/g, "_")}-${competencia.replace(
      /\s+/g,
      "_"
    )}.pdf`;

    const caminhoAbsoluto = path.resolve(
      "/var/www/backend",
      documento.caminho_arquivo
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${nomeArquivo}"`
    );
    res.setHeader("Content-Type", "application/pdf");

    res.sendFile(caminhoAbsoluto, async (err) => {
      if (err) {
        console.error("Erro ao baixar o arquivo:", err);
        return res.status(500).json({ erro: "Erro ao baixar o documento" });
      }

      try {
        await documento.update({ acessado_em: new Date() });

        await logAction({
          userId,
          userName,
          action: ACTION_TYPES.DOCUMENT_DOWNLOADED,
          description: `Usuário "${userName}" (ID: ${userId}) fez o download do documento "${documento.nome_arquivo}" (ID: ${documento.id}) do cliente "${nomeCliente}"`,
          metadata: {
            documento_id: documento.id,
            nome_arquivo: documento.nome_arquivo,
            categoria_id: documento.Categoria?.id || null,
            categoria_descricao: documento.Categoria?.descricao || null,
            tipo_id: documento.Tipo?.id || null,
            tipo_descricao: documento.Tipo?.descricao || null,
            cliente_id: documento.Cliente?.id || null,
            nome_cliente: nomeCliente,
            competencia: documento.competencia,
            vencimento: documento.vencimento,
            ip: req.ip,
            user_agent: req.headers["user-agent"],
          },
        });

        console.log(`Documento com ID ${id} marcado como baixado.`);
      } catch (updateError) {
        console.error("Erro ao atualizar o campo 'acessado_em':", updateError);
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao baixar o documento" });
  }
};

// Listar todos os documentos
exports.listarTodosDocumentos = async (req, res) => {
  try {
    const documentos = await Documento.findAll({
      include: [
        {
          model: Cliente,
          as: "Cliente",
          attributes: ["id", "nome"],
          required: true,
        },
        {
          model: Categoria,
          as: "Categoria",
          attributes: ["descricao"],
        },
        {
          model: Tipo,
          as: "Tipo",
          attributes: ["descricao"],
        },
      ],
      order: [["criado_em", "DESC"]],
    });

    res.json(documentos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao listar todos os documentos" });
  }
};

// Buscar informações do documento
exports.getInformacoesDocumento = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`Buscando informações para o documento com ID: ${id}`);

    if (!id) {
      console.log("Nenhum ID foi fornecido!");
      return res.status(400).json({ erro: "ID do documento é obrigatório" });
    }

    const documento = await Documento.findOne({ where: { id } });

    if (!documento) {
      console.log(`Documento com ID ${id} não encontrado`);
      return res.status(404).json({ erro: "Documento não encontrado" });
    }

    console.log("Documento encontrado:", documento);
    res.json(documento);
  } catch (error) {
    console.error("Erro ao buscar documento:", error);
    res
      .status(500)
      .json({ erro: "Erro ao buscar as informações do documento" });
  }
};

// Visualizar documento
exports.visualizarDocumento = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(">>> ID BACK: ", id);
    const documento = await Documento.findByPk(id, {
      include: [
        { model: Categoria, as: "Categoria", attributes: ["descricao"] },
        { model: Tipo, attributes: ["descricao"] },
        { model: Cliente, as: "Cliente", attributes: ["id", "nome"] },
      ],
    });

    if (!documento) {
      return res.status(404).json({ erro: "Documento não encontrado" });
    }

    const caminhoAbsoluto = path.resolve(
      "/var/www/backend/",
      documento.caminho_arquivo
    );

    console.log(">>> CAMINHO ABSOLUTO: ", caminhoAbsoluto);

    res.setHeader(
      "Content-Disposition",
      `inline; filename="${documento.nome_arquivo}"`
    );
    res.setHeader("Content-Type", "application/pdf");

    res.sendFile(caminhoAbsoluto, (err) => {
      if (err) {
        console.error("Erro ao enviar o arquivo:", err);
        return res
          .status(500)
          .json({ erro: "Erro ao visualizar o documento." });
      }
    });
  } catch (error) {
    console.error("Erro ao visualizar o documento:", error);
    res.status(500).json({ erro: "Erro ao visualizar o documento" });
  }
};

// Listar documentos por cliente
exports.listarDocumentosPorCliente = async (req, res) => {
  try {
    const { cliente_id } = req.params;
    const documentos = await Documento.findAll({
      where: { cliente_id },
      include: [
        {
          model: Cliente,
          as: "Cliente",
          attributes: ["id", "nome"],
        },
        {
          model: Categoria,
          as: "Categoria",
          attributes: ["descricao"],
        },
        {
          model: Tipo,
          as: "Tipo",
          attributes: ["descricao"],
        },
      ],
      order: [["criado_em", "DESC"]],
    });

    res.json(documentos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao listar documentos" });
  }
};

// Excluir documento
exports.excluirDocumento = async (req, res) => {
  try {
    const { id } = req.params;
    const documento = await Documento.findByPk(Number(id), {
      include: [
        { model: Cliente, as: "Cliente", attributes: ["nome"] },
        { model: Categoria, as: "Categoria", attributes: ["descricao"] },
        { model: Tipo, attributes: ["descricao"] },
      ],
    });
    const { id: userId, nome: userName } = req.user;

    if (!documento) {
      return res.status(404).json({ erro: "Documento não encontrado" });
    }

    if (documento.caminho_arquivo) {
      const caminhoAbsoluto = path.resolve(
        "/var/www/backend",
        documento.caminho_arquivo
      );

      console.log("Tentando excluir o arquivo:", caminhoAbsoluto);

      if (fs.existsSync(caminhoAbsoluto)) {
        try {
          fs.unlinkSync(caminhoAbsoluto);
          console.log("Arquivo excluído com sucesso:", caminhoAbsoluto);
        } catch (err) {
          console.error("Erro ao excluir o arquivo:", err);
          return res
            .status(500)
            .json({ erro: "Erro ao excluir o arquivo do sistema" });
        }
      } else {
        console.warn(
          "Arquivo não encontrado, prosseguindo com a exclusão do banco."
        );
      }
    }
    const nomeCliente = documento.Cliente?.nome;
    await Documento.destroy({ where: { id } });
    await logAction({
      userId,
      userName,
      action: ACTION_TYPES.DOCUMENT_DELETED,
      description: `Usuário "${userName}" (ID: ${userId}) deletou o documento "${documento.nome_arquivo}" do cliente "${documento.Cliente?.nome}" (ID: ${documento.cliente_id})`,
      metadata: {
        cliente_id: documento.cliente_id,
        nome_cliente: nomeCliente,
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
        ip: req.ip,
        user_agent: req.headers["user-agent"],
      },
    });

    console.log(`Documento com ID ${id} excluído do banco.`);
    res.status(200).json({ mensagem: "Documento excluído com sucesso" });
  } catch (error) {
    console.error("Erro ao excluir o documento:", error);
    res.status(500).json({ erro: "Erro ao excluir o documento" });
  }
};

// Editar documento
exports.editarDocumento = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId, nome: userName } = req.user;
    console.log(`Iniciando atualização do documento com ID: ${id}`);

    const {
      categoria_id,
      tipo_id,
      vencimento,
      nome_arquivo,
      competencia,
      cliente_id,
      acessado_em,
    } = req.body;

    const documento = await Documento.findByPk(Number(id));

    if (!documento) {
      console.log(`Documento com ID ${id} não encontrado`);
      return res.status(404).json({ erro: "Documento não encontrado" });
    }

    let novoCaminho = documento.caminho_arquivo;
    let novoNomeArquivo = documento.nome_arquivo;
    const pastaDocumentos = "/var/www/backend/upload/documentos";

    if (req.files && req.files.length > 0) {
      const novoArquivo = req.files[0];
      const caminhoAntigo = path.resolve(
        "/var/www/backend",
        documento.caminho_arquivo
      );

      console.log("Verificando existência do arquivo:", caminhoAntigo);
      if (fs.existsSync(caminhoAntigo)) {
        try {
          fs.unlinkSync(caminhoAntigo);
        } catch (err) {
          console.error("Erro ao excluir o arquivo antigo:", err);
        }
      }

      novoCaminho = path.join("upload/documentos", novoArquivo.filename);
      novoNomeArquivo = novoArquivo.filename;
    } else if (
      nome_arquivo &&
      !documento.nome_arquivo.includes(nome_arquivo.trim())
    ) {
      console.log("Renomeando arquivo...");

      const caminhoAntigo = path.resolve(
        pastaDocumentos,
        documento.nome_arquivo
      );
      const extensao = path.extname(documento.nome_arquivo) || ".pdf";
      const novoNomeFormatado = `${Date.now()}-${nome_arquivo.replace(
        /\s+/g,
        "_"
      )}${extensao}`;
      const caminhoNovo = path.resolve(pastaDocumentos, novoNomeFormatado);

      if (fs.existsSync(caminhoAntigo)) {
        try {
          fs.renameSync(caminhoAntigo, caminhoNovo);
          if (fs.existsSync(caminhoNovo)) {
            console.log("Arquivo renomeado com sucesso:", caminhoNovo);
          } else {
            console.error("Falha ao renomear o arquivo!");
          }

          novoNomeArquivo = novoNomeFormatado;
          novoCaminho = path.join("upload/documentos", novoNomeFormatado);
        } catch (err) {
          console.error("Erro ao renomear o arquivo:", err);
          return res.status(500).json({ erro: "Erro ao renomear o arquivo" });
        }
      }
    }

    await documento.update({
      nome_arquivo: novoNomeArquivo,
      caminho_arquivo: novoCaminho,
      categoria_id,
      tipo_id,
      vencimento,
      competencia,
      cliente_id,
      acessado_em,
    });

    await documento.reload();

    await logAction({
      userId,
      userName,
      action: ACTION_TYPES.DOCUMENT_EDITED,
      description: `Usuário "${req.user.nome}" (ID: ${req.user.id}) editou o documento "${documento.nome_arquivo}" (ID: ${documento.id}) do cliente "${documento.cliente_id}"`,
      metadata: {
        documento_id: documento.id,
        nome_arquivo: documento.nome_arquivo,
        categoria_id: documento.categoria_id,
        tipo_id: documento.tipo_id,
        cliente_id: documento.cliente_id,
        competencia: documento.competencia,
        vencimento: documento.vencimento,
        ip: req.ip,
        user_agent: req.headers["user-agent"],
      },
    });

    console.log(`Documento com ID ${id} atualizado com sucesso`);

    res
      .status(200)
      .json({ mensagem: "Documento atualizado com sucesso", documento });
  } catch (error) {
    console.error("Erro ao atualizar o documento:", error);
    res.status(500).json({ erro: "Erro ao atualizar o documento" });
  }
};

//Buscar Categorias
exports.getCategorias = async (req, res) => {
  try {
    const categorias = await Categoria.findAll({
      attributes: ["id", "descricao"],
    });
    res.status(200).json(categorias);
  } catch (error) {
    console.error("Erro ao buscar categorias:", error);
    res.status(500).json({ erro: "Erro ao buscar categorias" });
  }
};

// Buscar Tipos
exports.getTipos = async (req, res) => {
  try {
    const tipos = await Tipo.findAll({
      attributes: ["id", "descricao"],
    });
    res.status(200).json(tipos);
  } catch (error) {
    console.error("Erro ao buscar tipos:", error);
    res.status(500).json({ erro: "Erro ao buscar tipos" });
  }
};

exports.dispararAviso = async (req, res) => {
  try {
    await notificarDocumentosVencendo();
    res
      .status(200)
      .json({ mensagem: "Avisos de vencimento enviados com sucesso!" });
  } catch (err) {
    res
      .status(500)
      .json({ erro: "Erro ao enviar avisos", detalhes: err.message });
  }
};
