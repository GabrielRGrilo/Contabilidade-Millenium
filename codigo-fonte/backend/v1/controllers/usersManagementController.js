require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Users = require("../models/userModel");
const Sequelize = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const { enviarEmail } = require("../services/emailService");
require("dotenv").config();

// Buscar todos os usuarios
exports.getAllUsers = async (req, res) => {
  try {
    const users = await Users.findAll();
    res.json(users);
  } catch (error) {
    console.error("Erro no getAllUsers:", error);
    res.status(500).json({ erro: "Erro ao buscar todos os usuários." });
  }
};

// Buscar clientes ativos
exports.getActiveUsers = async (req, res) => {
  try {
    const cliente_id = req.query.clientId;
    const activeUsers = await Users.findAll({
      where: {
        cliente_id: cliente_id,
        deletedAt: null,
      },
      paranoid: false,
    });
    res.json(activeUsers);
  } catch (error) {
    console.error("Erro no getActiveUsers:", error);
    res.status(500).json({ erro: "Erro ao buscar usuários ativos." });
  }
};

// Buscar clientes deletados
exports.getInactiveUsers = async (req, res) => {
  try {
    const cliente_id = req.query.clientId;
    const inactiveUsers = await Users.findAll({
      where: {
        cliente_id: cliente_id,
        deletedAt: { [Sequelize.Op.ne]: null },
      },
      paranoid: false,
    });
    res.json(inactiveUsers);
  } catch (error) {
    console.error("Erro no getDeletedUsers:", error);
    res.status(500).json({ erro: "Erro ao buscar usuários deletados." });
  }
};

// Criar novo Usuario
exports.registerUser = async (req, res) => {
  try {
    const { nome, email, telefone, clientId } = req.body;

    // Validação básica
    if (!nome || !email || !telefone || !clientId) {
      return res.status(400).json({
        error:
          "Todos os campos são obrigatórios: nome, email, telefone e clientId.",
      });
    }

    // Verifica se o e-mail já está cadastrado
    const userExists = await Users.findOne({ where: { email } });
    if (userExists) {
      return res.status(409).json({
        error:
          "Este e-mail já está cadastrado. Tente outro ou recupere a senha.",
      });
    }

    // Gera senha e cria usuário
    const senhaTemporaria = uuidv4();
    const senha_hash = await bcrypt.hash(senhaTemporaria, 10);
    const tipo_usuario = "user";

    const newUser = await Users.create({
      nome,
      email,
      telefone,
      senha_hash,
      tipo_usuario,
      cliente_id: clientId,
    });

    // Gera link para criação de senha
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    require("dotenv").config();

    const linkCriarSenha = `${process.env.USER_FRONTEND_URL}/definir-senha?token=${token}`;

    // HTML do e-mail
    const html = `
      <div style="font-family: Arial, sans-serif; font-size: 14px;">
        <h2>Olá ${newUser.nome},</h2>
        <p>Você foi cadastrado no sistema da Contabilidade Millenium.</p>
        <p>Para criar sua senha e acessar o sistema, clique no botão abaixo:</p>
        <a href="${linkCriarSenha}" style="
          display: inline-block;
          padding: 10px 15px;
          background-color: #007bff;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        ">Criar senha</a>
        <p>Este link expira em 1 hora.</p>
        <br/>
        <p>Atenciosamente,<br/>Equipe Millenium</p>
      </div>
    `;

    // Envia e-mail
    await enviarEmail({
      to: email,
      subject: "Criação de senha - Millenium",
      html,
    });

    // Retorno ao cliente
    return res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      user: {
        id: newUser.id,
        nome: newUser.nome,
        email: newUser.email,
        telefone: newUser.telefone,
        tipo_usuario: newUser.tipo_usuario,
        cliente_id: newUser.cliente_id,
      },
    });
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);

    if (error.code === "EAUTH") {
      return res.status(502).json({
        error: "Erro ao enviar e-mail. Verifique as credenciais SMTP.",
      });
    }

    return res.status(500).json({
      error: "Erro interno no servidor. Tente novamente mais tarde.",
    });
  }
};

// Atualizar usuario por ID
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { nome, email, telefone } = req.body;

  try {
    const user = await Users.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    await user.update({ nome, email, telefone });
    return res.status(200).json({ message: "Usuário atualizado com sucesso" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao atualizar usuário" });
  }
};

// Inativar o Usuário
exports.inactivateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.findByPk(id);
    if (!user)
      return res.status(404).json({ message: "Usuário não encontrado." });

    await user.destroy();
    res.json({ message: "Usuário inativado com sucesso." });
  } catch (error) {
    res.status(500).json({ message: "Erro ao inativar usuário.", error });
  }
};

// Ativar o Usuário
exports.activateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.findByPk(id, { paranoid: false });
    if (!user)
      return res.status(404).json({ message: "Usuário não encontrado." });

    if (user.deletedAt === null) {
      return res.status(400).json({ message: "Usuário já está ativo." });
    }

    await user.restore();
    res.json({ message: "Usuário ativado com sucesso." });
  } catch (error) {
    console.error("Erro no activateUser:", error);
    res.status(500).json({ message: "Erro ao ativar usuário.", error });
  }
};

exports.definirSenha = async (req, res) => {
  const { token, senha } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const usuario = await Usuario.findOne({
      where: {
        email: decoded.email,
      },
    });

    if (!usuario) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    usuario.senha_hash = senhaHash;
    await usuario.save();

    res.status(200).json({ message: "Senha definida com sucesso." });
  } catch (error) {
    console.error("Erro ao definir senha:", error);
    res.status(400).json({ message: "Token inválido ou expirado." });
  }
};


exports.resendPasswordEmail = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.findByPk(id);

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado." });
    }

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    const linkDefinirSenha = `${process.env.USER_FRONTEND_URL}/definir-senha?token=${token}`;

    const html = `
      <div style="font-family: Arial, sans-serif; font-size: 14px;">
        <h2>Olá ${user.nome},</h2>
        <p>Conforme solicitado, um novo link para redefinição de senha foi gerado para você.</p>
        <p>Para definir sua nova senha e acessar o sistema, clique no botão abaixo:</p>
        <a href="${linkDefinirSenha}" style="
          display: inline-block;
          padding: 10px 15px;
          background-color: #007bff;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        ">Redefinir senha</a>
        <p>Este link expira em 1 hora.</p>
        <br/>
        <p>Atenciosamente,<br/>Equipe Contabilidade Millenium</p>
      </div>
    `;

    await enviarEmail({
      to: user.email,
      subject: "Redefinição de senha - Millenium",
      html,
    });

    return res.status(200).json({ message: "E-mail para redefinição de senha enviado com sucesso!" });

  } catch (error) {
    console.error("Erro ao reenviar email de senha:", error);
    return res.status(500).json({
      error: "Erro interno no servidor. Tente novamente mais tarde.",
    });
  }
};

exports.testarEnvioEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "E-mail é obrigatório." });
    }

    const mensagem = `
      <div style="font-family: Arial, sans-serif; font-size: 14px;">
        <h2>Olá!</h2>
        <p>Este é um teste de envio de e-mail pelo sistema da Contabilidade Millenium.</p>
        <br/>
        <p>Atenciosamente,<br/>Equipe Millenium</p>
      </div>
    `;

    const resultado = await enviarEmail(
      email,
      "Teste de envio de e-mail - Millenium",
      mensagem
    );

    if (!resultado.success) {
      return res
        .status(500)
        .json({ message: "Erro ao enviar e-mail.", error: resultado.error });
    }

    res.status(200).json({ message: "E-mail enviado com sucesso." });
  } catch (error) {
    console.error("Erro no teste de envio de e-mail:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
};
