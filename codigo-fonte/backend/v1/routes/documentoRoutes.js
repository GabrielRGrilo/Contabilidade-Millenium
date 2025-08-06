const express = require("express");
const router = express.Router();
const documentoController = require("../controllers/documentoController");
const upload = require("../middlewares/uploadMiddleware");
const token = require("../utils/tokenDecoded");

router.post("/upload", token, upload, documentoController.uploadDocumento);
router.get("/download/:id", token, documentoController.downloadDocumento);
router.get("/visualizar/:id", token, documentoController.visualizarDocumento);
router.get("/cliente/:cliente_id", documentoController.listarDocumentosPorCliente);
router.get("/categorias", documentoController.getCategorias);
router.get("/tipos", documentoController.getTipos);
router.get("/info/:id", documentoController.getInformacoesDocumento);
router.get("/", documentoController.listarTodosDocumentos); // <- deixe por último entre os GETs
router.post("/avisar-vencimentos", documentoController.dispararAviso);
router.put("/:id", token, upload, documentoController.editarDocumento);
router.delete("/:id", token, documentoController.excluirDocumento);

module.exports = router;
