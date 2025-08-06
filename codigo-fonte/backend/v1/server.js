require("dotenv").config();

const express = require("express");
//const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const helmet = require("helmet");
const morgan = require("morgan");
require("../v1/utils/cronJobs");

const sequelize = require("./database");

// Importando models
const clientModel = require("./models/clientModel");
const userModel = require("./models/userModel");
const logModel = require("./models/logModel");
const categoriaModel = require("./models/categoriaModel");
const tipoModel = require("./models/tipoModel");
const documentoModel = require("./models/documentoModel");
const pedidoDocumentoModel = require("./models/pedidoDocumentoModel");

// Importando rotas
const userRoutes = require("./routes/userRoutes");
const documentoRoutes = require("./routes/documentoRoutes");
const clientRoutes = require("./routes/clientRoutes");
const usersManagementRoutes = require("./routes/usersManagementRoutes");
const pedidoDocumentoRoutes = require("./routes/pedidoDocumentoRoutes");
const logRoutes = require("./routes/auditLogsRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

const corsOptions = {
  // origin: "*",
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:8080",
    "https://millenium.vps-kinghost.net",
    "https://admin.millenium.vps-kinghost.net",
    "https://user.millenium.vps-kinghost.net",
  ],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
  allowedHeaders: "Content-Type, Authorization",
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
//app.use(bodyParser.json());
// app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(morgan("dev"));

app.use(
  "/upload/documentos",
  express.static(path.join(__dirname, "upload/documentos"))
);

// Rotas da API
app.use("/api", userRoutes);
app.use("/api/documentos", documentoRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/management/users", usersManagementRoutes);
app.use("/api/pedidos", pedidoDocumentoRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API is running successfully!" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erro: "Erro interno no servidor" });
});

sequelize
  // .sync({ force: true }) // PARA CRIAR AS TABELAS E RELAÇÕES -- APAGA OS DADOS
  .sync({ alter: true }) // PARA ATUALIZAR AS TABELAS E RELAÇÕES -- NÃO APAGA OS DADOS
  // .sync()
  .then((server) => {
    app.listen(3000, () => console.log("Server is running at port 3000...."));
  })
  .catch((err) => console.log(err));
