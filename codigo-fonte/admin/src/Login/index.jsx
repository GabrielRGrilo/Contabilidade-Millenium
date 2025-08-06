import React, { useState, useContext } from "react";
import "./styles.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Logo from "../../../shared/components/assets/logoFundo_escuro.png";
import { MdMailOutline } from "react-icons/md";
import { AuthContext } from "../context/Authcontext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [senha, setPassword] = useState("");
  const [error, setError] = useState(""); // Para mensagens de erro
  const [loading, setLoading] = useState(false); // Para estado de carregamento
  const navigate = useNavigate(); // Hook para redirecionamento
  const context = useContext(AuthContext);

  if (!context) {
    console.error(
      "AuthContext não está disponível. Certifique-se de que o Login está dentro de um AuthProvider."
    );
    return <div>Erro: Contexto de autenticação não encontrado.</div>;
  }

  const { login } = context;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.trim() || !senha.trim()) {
      setError("Por favor, preencha o e-mail e a senha.");
      setLoading(false);
      return;
    }

    // Validação de e-mail no frontend com o mesmo regex do backend
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      setError("Formato de e-mail inválido.");
      setLoading(false);
      return;
    }
    try {
      // Enviar requisição para o backend
      const response = await axios.post(
        "http://localhost:3000/api/admin-login",
        {
          email,
          senha,
        }
      );

      const { token, user } = response.data;
      console.log("Tipo de usuário logado:", user.tipo_usuario);

      const { tipo_usuario } = user;
      login(token, user.tipo_usuario);
      sessionStorage.setItem("token", token);

      if (user.tipo_usuario === "admin") {
        console.log("Redirecionando para /dashboard/admin");
        navigate("/dashboard/admin");
      } else if (user.tipo_usuario === "user") {
        console.log("Redirecionando para /dashboard/user");
        navigate("/dashboard/user");
      } else {
        setError("Tipo de usuário inválido.");
      }
    } catch (err) {
      console.log("Erro capturado:", err); // Logar o erro completo
      console.log("Resposta do erro:", err.response); // Logar a resposta do erro
      const errorMessage =
        err.response?.data?.message || "Erro ao fazer login. Tente novamente.";
      setError(errorMessage); // Exibir mensagem de erro (ex.: "Usuário ou senha incorretos")
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Faça login para acessar sua conta!</h2>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="logininput-group">
            <label htmlFor="email"></label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
            />
          </div>
          <div className="logininput-group">
            <label htmlFor="password"></label>

            <input
              type="password"
              id="password"
              value={senha}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              required
            />
          </div>

          <div className="loginButtonContainer">
            <button type="submit" className="login-button">
              LOG IN
            </button>
          </div>
        </form>
      </div>
      <div className="logo-section">
        <div className=".milleniumlogo">
          <img src={Logo}></img>
        </div>
      </div>
    </div>
  );
};

export default Login;
