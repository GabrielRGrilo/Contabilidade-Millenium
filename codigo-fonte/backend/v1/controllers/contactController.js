const Contato = require('../models/contactModel');

const test = async (req, res) => {
  res
    .status(200)
    .json({ message: 'Usuário cadastrado e email enviado com sucesso' })
}

const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contato.findAll({ paranoid: false });
    res.json(contacts);
  } catch (error) {
    console.error("Erro no getAllContacts:", error);
    res.status(500).json({ erro: "Erro ao buscar todos os contatos." });
  }
};

const deleteContact = async (req, res) => {
  try {
    const id = Number(req.params.id.trim());

    const contact = await Contato.findByPk(id, { paranoid: false });

    if (!contact) {
      return res.status(404).json({ erro: "Contato não encontrado." });
    }

    await contact.destroy();  // Exclui o contato do banco de dados

    res.status(200).json({ message: "Contato excluído com sucesso." });
  } catch (error) {
    console.error("Erro ao excluir contato:", error);
    res.status(500).json({ erro: "Erro ao excluir contato." });
  }
};


const saveContact = async (req, res) => {
  try {
    const { nome, email, mensagem } = req.body

    if (!nome || !email || !mensagem) {
      return res
        .status(400)
        .json({ erro: "Nome, mensagem e Email são obrigatórios." });
    }

    const novoContato = await Contato.create({
      nome,
      email,
      message: mensagem,
    });

    res.status(201).json(novoContato);
  } catch (error) {
    console.error("Erro ao criar contato:", error);
    res.status(500).json({ erro: "Erro ao criar contato." });
  }
};

module.exports = { getAllContacts, saveContact, test, deleteContact  }
