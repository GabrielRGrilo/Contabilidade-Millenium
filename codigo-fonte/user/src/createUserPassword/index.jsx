import React, { useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import "./styles.css";
import Logo from "../../../shared/components/assets/logoFundo_escuro.png";

export default function CriarSenha() {
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  if (!token) {
    return <div>Token inválido ou expirado. Por favor, tente novamente.</div>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      setMensagem("As senhas não coincidem.");
      return;
    }

    const confirm = window.confirm("Tem certeza de que deseja cadastrar esta senha?");
    if (!confirm) return;

    try {
      await axios.post("http://localhost:3000/api/definir-senha", {
        token,
        senha,
      });

      // Mostra popup de sucesso
      window.alert("Senha cadastrada com sucesso!");
      setSenha("");
      setConfirmarSenha("");

      // Redireciona para tela de login
      navigate("/login");
    } catch (error) {
      setMensagem("Erro ao criar senha. Link inválido ou expirado.");
    }
  };

  return (
    <div className="login-container">
       <div className="logo-section">
              <div className=".milleniumlogo">
                <img src={Logo}></img>
              </div>
            </div>
      <div className="login-form">
        <h2>Criar Nova Senha</h2>
        {mensagem && <div className="error-message">{mensagem}</div>}
        <form onSubmit={handleSubmit}>
          <div className="logininput-group">
            
            <input
              type="password"
              value={senha}
              placeholder="Nova Senha"
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>
          <div className="logininput-group">
            
            <input
              type="password"
              value={confirmarSenha}
              placeholder="Confirmar Senha"
              onChange={(e) => setConfirmarSenha(e.target.value)}
              required
            />
          </div>
          <div className="loginButtonContainer">
            <button className="login-button" type="submit">Criar Senha</button>
          </div>
        </form>
      </div>
    </div>
  );
}
