const Client = require("../models/clientModel");
const Sequelize = require("sequelize");

// Buscar todos os clientes
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.findAll({ paranoid: false });
    res.json(clients);
  } catch (error) {
    console.error("Erro no getAllClients:", error);
    res.status(500).json({ erro: "Erro ao buscar todos os clientes." });
  }
};

// Buscar clientes ativos
exports.getActiveClients = async (req, res) => {
  try {
    const activeClients = await Client.findAll({
      where: {
        deletedAt: null,
      },
      paranoid: false,
    });
    res.json(activeClients);
  } catch (error) {
    console.error("Erro no getActiveClients:", error);
    res.status(500).json({ erro: "Erro ao buscar clientes ativos." });
  }
};

// Buscar clientes deletados
exports.getInactiveClients = async (req, res) => {
  try {
    const inactiveClients = await Client.findAll({
      where: {
        deletedAt: { [Sequelize.Op.ne]: null },
      },
      paranoid: false,
    });
    res.json(inactiveClients);
  } catch (error) {
    console.error("Erro no getInactiveClients:", error);
    res.status(500).json({ erro: "Erro ao buscar clientes inativos." });
  }
};

// Buscar cliente por ID
exports.getClientById = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Client.findByPk(id);

    if (!client) {
      return res.status(404).json({ erro: "Cliente não encontrado." });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar cliente por ID." });
  }
};

// Criar novo cliente
exports.createClient = async (req, res) => {
  try {
    const { nome, cpf_cnpj, email, telefone } = req.body;

    if (!nome || !cpf_cnpj || !email) {
      return res
        .status(400)
        .json({ erro: "Nome, CPF/CNPJ e Email são obrigatórios." });
    }

    const novoCliente = await Client.create({
      nome,
      cpf_cnpj,
      email,
      telefone,
    });

    res.status(201).json(novoCliente);
  }  catch (error) {
    console.error("Erro ao criar cliente:", error);

    if (error.name === "SequelizeUniqueConstraintError") {
      return res
        .status(409)
        .json({ message: "CPF/CNPJ já cadastrado no sistema." });
    }

    res.status(500).json({ message: "Erro ao criar cliente." });
  }
};

// Atualizar cliente por ID
exports.atualizarCliente = async (req, res) => {
  const { id } = req.params;
  const { nome, cpf_cnpj, email, telefone } = req.body;

  try {
    const cliente = await Client.findByPk(id);
    if (!cliente) {
      return res.status(404).json({ error: "Cliente não encontrado" });
    }

    await cliente.update({ nome, cpf_cnpj, email, telefone });
    return res.status(200).json({ message: "Cliente atualizado com sucesso" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao atualizar cliente" });
  }
};

// Inativar o cliente
exports.inactivateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Client.findByPk(id);
    if (!client)
      return res.status(404).json({ message: "Cliente não encontrado." });

    await client.destroy();
    res.json({ message: "Cliente inativado com sucesso." });
  } catch (error) {
    res.status(500).json({ message: "Erro ao inativar cliente.", error });
  }
};

// Ativar o cliente
exports.activateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Client.findByPk(id, { paranoid: false });
    if (!client)
      return res.status(404).json({ message: "Cliente não encontrado." });

    if (client.deletedAt === null) {
      return res.status(400).json({ message: "Cliente já está ativo." });
    }

    await client.restore();
    res.json({ message: "Cliente ativado com sucesso." });
  } catch (error) {
    console.error("Erro no activateClient:", error);
    res.status(500).json({ message: "Erro ao ativar cliente.", error });
  }
};
