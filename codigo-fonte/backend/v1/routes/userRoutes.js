const express = require("express");
const {
  registerAdmin,
  registerUser,
  loginUser,
  loginAdmin,
  getUsers,
  definirSenha,
  getClientUsers,
} = require("../controllers/userController");
const router = express.Router();

router.post("/register-admin", registerAdmin);
router.post("/register", registerUser);
router.post("/user-login", loginUser);
router.post("/admin-login", loginAdmin);
router.get("/usuarios", getUsers);
router.get("/usuarios/cliente/:cliente_id", getClientUsers);
router.post("/definir-senha", definirSenha);

module.exports = router;
