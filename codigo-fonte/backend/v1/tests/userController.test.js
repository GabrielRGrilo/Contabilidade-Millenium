const {
  getAllUsers,
  getUsersById,
  registerUser,
  updateUser,
  deleteClient,
} = require("../controllers/usersManagementController");

const Users = require("../models/userModel");
const bcrypt = require("bcryptjs");

jest.mock("../models/userModel");
jest.mock("bcryptjs");

describe("User Controller", () => {
  let req, res;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = {
      status: jest.fn(() => res),
      json: jest.fn(),
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ===============================
  // getAllUsers
  // ===============================
  describe("getAllUsers", () => {
    it("deve retornar todos os usuários", async () => {
      const mockUsers = [{ id: 1, nome: "João" }];
      Users.findAll.mockResolvedValue(mockUsers);

      await getAllUsers(req, res);

      expect(res.json).toHaveBeenCalledWith(mockUsers);
    });

    it("deve lidar com erro ao buscar usuários", async () => {
      Users.findAll.mockRejectedValue(new Error("DB Error"));

      await getAllUsers(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ erro: "Erro ao buscar todos os usuarios." });
    });
  });

  // ===============================
  // getUsersById
  // ===============================
  describe("getUsersById", () => {
    it("deve retornar usuário por ID", async () => {
      const mockUser = { id: 1, nome: "João" };
      req.params = { id: 1 };
      Users.findByPk.mockResolvedValue(mockUser);

      await getUsersById(req, res);

      expect(res.json).toHaveBeenCalledWith(mockUser);
    });

    it("deve retornar 404 se não encontrar usuário", async () => {
      req.params = { id: 999 };
      Users.findByPk.mockResolvedValue(null);

      await getUsersById(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ erro: "Usuarios não encontrado." });
    });

    it("deve lidar com erro interno", async () => {
      req.params = { id: 1 };
      Users.findByPk.mockRejectedValue(new Error("DB Error"));

      await getUsersById(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ erro: "Erro ao buscar usuarios por ID." });
    });
  });

  // ===============================
  // registerUser
  // ===============================
  describe("registerUser", () => {
    const mockUserData = {
      nome: "Maria",
      senha: "123456",
      email: "maria@test.com",
      telefone: "123456789",
      tipo_usuario: "admin",
      cliente_id: 1,
    };

    it("deve registrar um novo usuário", async () => {
      req.body = mockUserData;

      Users.findOne.mockResolvedValue(null);
      bcrypt.hash.mockResolvedValue("hashed_password");

      const createdUser = {
        id: 1,
        ...mockUserData,
        senha_hash: "hashed_password"
      };

      Users.create.mockResolvedValue(createdUser);

      await registerUser(req, res);

      expect(bcrypt.hash).toHaveBeenCalledWith("123456", 10);
      expect(Users.create).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        message: "Usuário cadastrado com sucesso!",
        user: expect.objectContaining({
          id: 1,
          nome: "Maria"
        })
      }));
    });

    it("deve retornar erro se o usuário já existir", async () => {
      req.body = { email: "existente@email.com" };
      Users.findOne.mockResolvedValue({ id: 1 });

      await registerUser(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: "Usuário já existe" });
    });

    it("deve lidar com erro interno", async () => {
      req.body = mockUserData;
      Users.findOne.mockRejectedValue(new Error("DB Error"));

      await registerUser(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Erro no servidor" }));
    });
  });

  // ===============================
  // updateUser
  // ===============================
  describe("updateUser", () => {
    it("deve atualizar o usuário com sucesso", async () => {
      req.params = { id: 1 };
      req.body = { nome: "Atualizado", email: "novo@email.com", telefone: "9999" };

      const mockUser = { update: jest.fn() };
      Users.findByPk.mockResolvedValue(mockUser);

      await updateUser(req, res);

      expect(mockUser.update).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: "Usuario atualizado com sucesso" });
    });

    it("deve retornar 404 se não encontrar usuário", async () => {
      req.params = { id: 1 };
      Users.findByPk.mockResolvedValue(null);

      await updateUser(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: "Usuario não encontrado" });
    });

    it("deve lidar com erro interno", async () => {
      req.params = { id: 1 };
      Users.findByPk.mockRejectedValue(new Error("DB Error"));

      await updateUser(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: "Erro ao atualizar usuario" });
    });
  });

  // ===============================
  // deleteClient
  // ===============================
  describe("deleteClient", () => {
    it("deve deletar usuário com sucesso", async () => {
      req.params = { id: 1 };
      const mockUser = { destroy: jest.fn() };
      Users.findByPk.mockResolvedValue(mockUser);

      await deleteClient(req, res);

      expect(mockUser.destroy).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ mensagem: "Usuario deletado com sucesso." });
    });

    it("deve retornar 404 se usuário não for encontrado", async () => {
      req.params = { id: 1 };
      Users.findByPk.mockResolvedValue(null);

      await deleteClient(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ erro: "Usuario não encontrado." });
    });

    it("deve lidar com erro interno", async () => {
      req.params = { id: 1 };
      Users.findByPk.mockRejectedValue(new Error("DB Error"));

      await deleteClient(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ erro: "Erro ao deletar usuario." });
    });
  });
});
