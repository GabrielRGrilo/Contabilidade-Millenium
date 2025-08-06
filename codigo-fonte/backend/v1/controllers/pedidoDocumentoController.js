require("dotenv").config();
const jwt = require("jsonwebtoken");
const PedidoDocumento = require("../models/pedidoDocumentoModel");
const Cliente = require("../models/clientModel");
const Categoria = require("../models/categoriaModel");
const logAction = require("../utils/logAction");
const ACTION_TYPES = require("../utils/auditActionTypes");
const { enviarEmail } = require("../services/emailService");
require("dotenv").config();

exports.getPedidos = async (req, res) => {
  try {
    const pedidos = await PedidoDocumento.findAll({
      include: [Cliente, { model: Categoria, as: "Categoria" }],
      order: [["criado_em", "DESC"]],
    });
    res.json(pedidos);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erro ao buscar solicitações de documento." });
  }
};

exports.getPedidosById = async (req, res) => {
  const { id } = req.params;

  try {
    const pedidos = await PedidoDocumento.findAll({
      where: { id: id },
      include: [Cliente, { model: Categoria, as: "Categoria" }],
      order: [["criado_em", "DESC"]],
    });

    res.json(pedidos);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erro ao buscar a solicitação de documentos " + id });
  }
};

exports.getPedidosByCliente = async (req, res) => {
  const { clientId } = req.params;

  try {
    const pedidos = await PedidoDocumento.findAll({
      where: { client_id: clientId },
      include: [Cliente, { model: Categoria, as: "Categoria" }],
      order: [["criado_em", "DESC"]],
    });

    res.json(pedidos);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erro ao buscar solicitações de documentos do cliente." });
  }
};

exports.getPedidosPendentesByCliente = async (req, res) => {
  const { clientId } = req.params;

  try {
    const pedidos = await PedidoDocumento.findAll({
      where: {
        client_id: clientId,
        status: "pendente",
      },
      include: [Cliente, { model: Categoria, as: "Categoria" }],
      order: [["criado_em", "DESC"]],
    });

    res.json(pedidos);
  } catch (err) {
    res.status(500).json({
      error: "Erro ao buscar solicitações de documentos pendentes do cliente.",
    });
  }
};

exports.createPedido = async (req, res) => {
  const { descricao, categoria_id, status } = req.body;
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(403).json({ message: "Token não fornecido" });
  }

  try {
    const decoded = await validarToken(token);
    const cliente_id = decoded.cliente_id;

    console.log("decoded:", decoded);

    // Carregar cliente e categoria para usar no log
    const cliente = await Cliente.findByPk(cliente_id);
    const categoria = await Categoria.findByPk(categoria_id);

    if (!cliente || !categoria) {
      return res
        .status(404)
        .json({ message: "Cliente ou categoria não encontrado" });
    }

    const novoPedido = await PedidoDocumento.create({
      descricao,
      cliente_id,
      categoria_id,
      status: status || "pendente",
    });
    console.log("novoPedido:", novoPedido);
    console.log("Registrando log...");

    // Registrar o log da criação do pedido
    await logAction({
      userId: decoded.id,
      userName: decoded.nome,
      action: ACTION_TYPES.DOCUMENT_REQUEST_CREATED,
      description: `Usuário "${decoded.nome}" (ID: ${decoded.id}) criou uma solicitação de documento (ID: ${novoPedido.id}) para o cliente "${cliente?.nome}"`,
      metadata: {
        pedido_id: novoPedido.id,
        descricao: novoPedido.descricao,
        status: novoPedido.status,
        categoria_id: categoria?.id || null,
        categoria_descricao: categoria?.descricao || null,
        cliente_id: cliente?.id || cliente_id,
        nome_cliente: cliente?.nome || null,
        criado_em: novoPedido.criado_em,
        ip: req.ip,
        user_agent: req.headers["user-agent"],
      },
    });

    res.status(201).json(novoPedido);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erro ao criar solicitação de documento." + err });
  }
};

exports.updatePedido = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const pedido = await PedidoDocumento.findByPk(id, {
      include: [{ model: Cliente }, { model: Categoria, as: "Categoria" }],
    });

    if (!pedido) {
      return res
        .status(404)
        .json({ error: "Solicitação de documento não encontrada." });
    }

    const cliente = pedido.Cliente;
    const categoria = pedido.Categoria;

    pedido.entregue_em = new Date();
    if (status) {
      pedido.status = status;
    }
    console.log("Usuário autenticado:", req.user);
    await pedido.save();

    // Enviar e-mail ao cliente
    if (cliente?.email) {
      const assunto = `Documento entregue - ${
        categoria?.descricao || "Solicitação"
      }`;
      const html = `
        <div style="font-family: Arial, sans-serif; font-size: 14px;">
          <h2>Olá ${cliente.nome},</h2>
          <p>Informamos que o documento solicitado foi entregue com sucesso.</p>
          <p><strong>Descrição:</strong> ${pedido.descricao}</p>
          <p><strong>Categoria:</strong> ${categoria?.descricao || "N/A"}</p>
          <p><strong>Entregue em:</strong> ${new Date(
            pedido.entregue_em
          ).toLocaleString("pt-BR")}</p>
          <br/>
          <p>Atenciosamente,<br/>Equipe Millenium</p>
        </div>
      `;

      await enviarEmail({
        to: cliente.email,
        subject: assunto,
        html,
      });
    }

    // Registrar o log da atualização do pedido
    await logAction({
      userId: req.user?.id,
      userName: req.user?.nome,
      action: ACTION_TYPES.DOCUMENT_REQUEST_DELIVERED,
      description: `Usuário "${req.user?.nome || "Desconhecido"}" (ID: ${
        req.user?.id || "N/A"
      }) atualizou a solicitação de documento (ID: ${
        pedido.id
      }) para o cliente "${cliente?.nome}" com status "${pedido.status}"`,
      metadata: {
        pedido_id: pedido.id,
        descricao: pedido.descricao,
        status: pedido.status,
        categoria_id: categoria?.id || null,
        categoria_descricao: categoria?.descricao || null,
        cliente_id: cliente?.id || null,
        nome_cliente: cliente?.nome || null,
        entregue_em: pedido.entregue_em,
        criado_em: pedido.criado_em,
        ip: req.ip,
        user_agent: req.headers["user-agent"],
      },
    });

    res.json(pedido);
  } catch (error) {
    console.error("Erro ao atualizar o pedido:", error);
    res
      .status(500)
      .json({ error: "Erro ao atualizar a solicitação de documento." });
  }
};

// Talita - Dashboard Usuário
const validarToken = (token) => {
  return new Promise((resolve, reject) => {
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        reject("Token inválido");
      }
      resolve(decoded);
    });
  });
};

exports.getPedidosDoMeuCliente = async (req, res) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1];

    if (!token) {
      return res.status(403).json({ message: "Token não fornecido" });
    }

    const decoded = await validarToken(token);

    const clienteId = decoded.cliente_id;

    const pedidos = await PedidoDocumento.findAll({
      where: { cliente_id: clienteId },
      include: [Cliente, { model: Categoria, as: "Categoria" }],
      order: [["criado_em", "DESC"]],
    });

    res.json(pedidos);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erro ao buscar suas solicitações de documento." });
  }
};
