require("dotenv").config();
const jwt = require("jsonwebtoken");
require("dotenv").config();
const secret = process.env.JWT_SECRET || "secreta";

const tokenDecoded = (req, res, next) => {
  const rawHeader = req.headers["authorization"];
  const token = rawHeader?.split(" ")[1];

  if (!token) {
    console.warn("Nenhum token fornecido.");
    return res.status(403).json({ message: "Token não fornecido" });
  }

  try {
    const decoded = jwt.verify(token, secret);

    console.log("Token válido!");

    req.user = decoded;
    next();
  } catch (err) {
    console.error("Erro ao verificar o token:", err.name, err.message);
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expirado" });
    }
    return res.status(401).json({ message: "Token inválido" });
  }
};

module.exports = tokenDecoded;
