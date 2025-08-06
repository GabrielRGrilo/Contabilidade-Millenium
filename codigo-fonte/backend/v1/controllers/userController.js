require("dotenv").config();
const bcrypt = require("bcryptjs");
const Usuario = require("../models/userModel");
const Cliente = require("../models/clientModel");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
require("dotenv").config();
const logAction = require("../utils/logAction");
const ACTION_TYPES = require("../utils/auditActionTypes");

// Função de registro de administrador
const registerAdmin = async (req, res) => {
  try {
    const { nome, email, senha, tipo_usuario, cliente_id } = req.body;

    const userExists = await Usuario.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: "Usuário já existe" });
    }

    const senha_hash = await bcrypt.hash(senha, 10);

    const newUser = await Usuario.create({
      nome,
      email,
      senha_hash,
      tipo_usuario,
      cliente_id,
    });

    res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      user: {
        id: newUser.id,
        nome: newUser.nome,
        email: newUser.email,
        tipo_usuario: newUser.tipo_usuario,
        cliente_id: newUser.cliente_id,
      },
    });
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    res.status(500).json({ message: "Erro no servidor", error });
  }
};

// // Função de registro de usuário com envio de e-mail para criar senha
const registerUser = async (req, res) => {};
//   try {
//     const { nome, email, telefone } = req.body;

//     if (!nome || !email) {
//       return res
//         .status(400)
//         .json({ message: "Nome e email são obrigatórios." });
//     }

//     const existingUser = await Usuario.findOne({ where: { email } });
//     if (existingUser) {
//       return res.status(400).json({ message: "Usuário já existe." });
//     }

//     const token = jwt.sign({ email }, process.env.JWT_SECRET, {
//       expiresIn: "1h",
//     });
//     const senhaTemporaria = uuidv4();
//     const senha_hash = await bcrypt.hash(senhaTemporaria, 10);

//     const usuario = await Usuario.create({
//       nome,
//       email,
//       senha_hash,
//       tipo_usuario: "user",
//       token_recuperacao: token,
//     });

//     const linkCriarSenha = `http://localhost:5173/definir-senha?token=${token}`;

//     const mensagem = `
//     <div style="font-family: Arial, sans-serif; font-size: 14px;">
//       <h2>Olá ${usuario.nome},</h2>
//       <p>Você foi cadastrado no sistema da Contabilidade Millenium.</p>
//       <p>Para criar sua senha e acessar o sistema, clique no botão abaixo:</p>
//       <a href="${linkCriarSenha}" style="display: inline-block; padding: 10px 15px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Criar senha</a>
//       <p>Este link expira em 2 horas.</p>
//       <br/>
//       <p>Atenciosamente,<br/>Equipe Millenium</p>
//     </div>
//   `;

//     const resultado = await enviarEmail(
//       email,
//       "Criação de senha - Millenium",
//       mensagem
//     );

//     res
//       .status(201)
//       .json({ message: "Cadastro iniciado. Verifique seu e-mail." });
//   } catch (error) {
//     console.error("Erro no registro:", error);
//     res.status(500).json({ message: "Erro interno do servidor." });
//   }
// };

// Função de login do usuário
const loginUser = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res
        .status(400)
        .json({ message: "E-mail e senha são obrigatórios." });
    }

    const user = await Usuario.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    if (user.tipo_usuario === "admin") {
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    // Verificar se o campo senha_hash existe
    if (!user.senha_hash) {
      console.error(
        "Erro: Campo senha_hash não encontrado para o usuário:",
        user.email
      );
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    // Verificar se a senha está correta
    const passwordMatch = await bcrypt.compare(senha, user.senha_hash);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    // Validar a chave secreta do JWT
    if (!process.env.JWT_SECRET) {
      console.error("Erro: JWT_SECRET não está definido.");
      return res
        .status(500)
        .json({ message: "Erro no servidor: Configuração inválida." });
    }

    // Gerar um token JWT para autenticação
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        nome: user.nome,
        tipo_usuario: user.tipo_usuario,
        cliente_id: user.cliente_id,
        cliente_nome: user.cliente_nome,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Buscar cliente para log
    const cliente = user.cliente_id
      ? await Cliente.findByPk(user.cliente_id)
      : null;

    // Registrar log de login
    await logAction({
      userId: user.id,
      action: ACTION_TYPES.USER_LOGIN,
      description: `Usuário "${user.nome}" (ID: ${user.id}) logou no sistema`,
      metadata: {
        nome_usuario: user.nome,
        cliente_id: user.cliente_id,
        nome_cliente: cliente ? cliente.nome : null,
        ip: req.ip,
        user_agent: req.headers["user-agent"],
      },
    });

    // Retornar resposta de sucesso
    res.status(200).json({
      message: "Login bem-sucedido",
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        tipo_usuario: user.tipo_usuario,
        cliente_id: user.cliente_id,
      },
      token,
    });
  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({ message: "Erro no servidor" }); // Não expor o erro bruto
  }
};

const loginAdmin = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Validação de entrada: verificar se email e senha foram fornecidos
    if (!email || !senha) {
      console.log("Erro: E-mail ou senha não fornecidos.");
      return res
        .status(400)
        .json({ message: "E-mail e senha são obrigatórios." });
    }

    // Remover espaços em branco do e-mail
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      return res.status(400).json({ message: "E-mail não pode ser vazio." });
    }

    // Validação adicional: verificar o formato do e-mail
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({ message: "Formato de e-mail inválido." });
    }
    // Validação adicional: verificar o comprimento mínimo da senha
    //if (senha.length < 6) {
    //   return res.status(400).json({ message: "A senha deve ter pelo menos 6 caracteres." });
    //}

    // Verificar se o usuário existe no banco
    const user = await Usuario.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    if (user.tipo_usuario === "user") {
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    const passwordMatch = await bcrypt.compare(senha, user.senha_hash);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Usuário ou senha incorretos" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        nome: user.nome,
        tipo_usuario: user.tipo_usuario,
        cliente_id: user.cliente_id,
        cliente_nome: user.cliente_nome,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login bem-sucedido",
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        tipo_usuario: user.tipo_usuario,
        cliente_id: user.cliente_id,
      },
      token,
    });
  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({ message: "Erro no servidor" });
  }
};

// Função para recuperar todos os usuários
const getUsers = async (req, res) => {
  try {
    const users = await Usuario.findAll({
      attributes: { exclude: ["senha_hash"] },
    });

    res.status(200).json(users);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ message: "Erro ao buscar usuários", error });
  }
};

const getClientUsers = async (req, res) => {
  try {
    const { cliente_id } = req.params;

    if (!cliente_id) {
      return res.status(400).json({ message: "ID do cliente é obrigatório." });
    }

    const users = await Usuario.findAll({
      where: {
        cliente_id,
        tipo_usuario: "user",
      },
      attributes: { exclude: ["senha_hash"] },
    });

    res.status(200).json(users);
  } catch (error) {
    console.error("Erro ao buscar usuários do cliente:", error);
    res.status(500).json({ message: "Erro ao buscar usuários", error });
  }
};

const definirSenha = async (req, res) => {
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

module.exports = {
  registerAdmin,
  registerUser,
  loginUser,
  loginAdmin,
  getUsers,
  definirSenha,
  getClientUsers,
};
