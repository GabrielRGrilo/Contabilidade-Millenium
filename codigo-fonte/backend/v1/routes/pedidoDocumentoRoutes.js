const express = require("express");
const router = express.Router();
const pedidoController = require("../controllers/pedidoDocumentoController");
const token = require("../utils/tokenDecoded");

router.get("/pedidos", pedidoController.getPedidosDoMeuCliente); // Talita Dashboarde de usuário
router.get("/", pedidoController.getPedidos);
router.get("/:id", pedidoController.getPedidosById);

router.get("/cliente/:clienteId", pedidoController.getPedidosByCliente);
router.get(
  "/cliente/:clienteId/pendentes",
  pedidoController.getPedidosPendentesByCliente
);
router.post("/", token, pedidoController.createPedido);
router.patch("/:id", token, pedidoController.updatePedido);

module.exports = router;
