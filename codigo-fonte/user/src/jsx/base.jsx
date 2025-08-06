import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaFileAlt, FaBell, FaUser, FaSignOutAlt } from "react-icons/fa";
import logo from "../../../shared/components/assets/logoFundo_escuro.png";
import "../../../shared/components/css/base.css"; 
import { AuthContext } from "../context/Authcontext.jsx";


const Base = ({ children }) => {

  const { logout } = useContext(AuthContext); // Acessar a função logout
  const navigate = useNavigate(); // Hook para redirecionamento

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="base-container">
      <aside className="sidebar">
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>
        <nav className="menu">
          <Link to="/dashboard/user">
            <FaHome className="icon" title="Home" />
          </Link>
          <Link to="/documents">
            <FaFileAlt className="icon" title="Documentos" />
          </Link>
          <Link to="/minhas-solicitacoes">
            <FaBell className="icon" title="Solicitações" />
          </Link>
        </nav>

        <div className="logout" onClick={handleLogout} style={{ cursor: "pointer" }}>
          <FaSignOutAlt className="icon" title="Logout" />
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
};

export default Base;
