import React, { useState } from "react";
import axios from "axios";
import "./styles.css";
import Logo from "../../../shared/components/assets/logoFundo_escuro.png";
import { useNavigate } from "react-router-dom";


export default function CadastroUsuario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/register", { nome, email });
      setMensagem("Cadastro realizado! Verifique seu e-mail para criar a senha.");
      setNome("");
      setEmail("");
    } catch (error) {
      console.error(error);
      setMensagem(error.response?.data?.message || "Erro ao cadastrar.");
    }
  };

  return (
    <div className="login-container">
      <button className="back-button" onClick={() => navigate("/login")}>
        &#8592; Voltar
      </button>
      <div className="logo-section">
             <div className=".milleniumlogo">
               <img src={Logo}></img>
             </div>
           </div>
      <div className="login-form">
        <h2>Cadastro de Usuário</h2>
        {mensagem && <div className="error-message">{mensagem}</div>}
        <form onSubmit={handleSubmit}>
          <div className="logininput-group">
            
            <input value={nome} placeholder="Nome" onChange={(e) => setNome(e.target.value)} required />
            
          </div>
          <div className="logininput-group">
            
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="loginButtonContainer">
            <button className="login-button" type="submit">Cadastrar</button>
          </div>
        </form>
        
      </div>
    </div>
  );
}
