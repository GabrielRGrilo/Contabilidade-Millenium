const express = require("express");
const router = express.Router();
const clientController = require("../controllers/clientController");

router.get("/", clientController.getAllClients);
router.get("/active", clientController.getActiveClients);
router.get("/inactive", clientController.getInactiveClients);
router.get("/:id", clientController.getClientById);
router.post("/", clientController.createClient);
router.put("/:id", clientController.atualizarCliente);
router.put("/:id/inactivate", clientController.inactivateClient);
router.post("/:id/activate", clientController.activateClient);

module.exports = router;
