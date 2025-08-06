const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "/var/www/backend/upload/documentos");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const nomeArquivo = `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`;
    cb(null, nomeArquivo);
  },
});

// Filtro para permitir apenas arquivos PDF
const fileFilter = (req, file, cb) => {
  if (file.mimetype !== "application/pdf") {
    return cb(new Error("Apenas arquivos PDF são permitidos"), false);
  }
  cb(null, true);
};

const upload = multer({ storage, fileFilter });

module.exports = upload.array("documentos", 10);