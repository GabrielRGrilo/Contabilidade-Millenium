import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaFileAlt,
  FaBell,
  FaUser,
  FaSignOutAlt,
  FaEnvelope,
  FaClipboardList,
} from "react-icons/fa";
import logo from "../../../shared/components/assets/logoFundo_escuro.png";
import "../../../shared/components/css/base.css";
import { AuthContext } from "../context/Authcontext.jsx";

const Base = ({ children }) => {
  const { logout, tipoUsuario } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="base-container">
      <aside className="sidebar">
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>
        <nav className="menu">
          <Link to="/dashboard/admin">
            <FaHome className="icon" title="Home" />
          </Link>
          <Link to="/documents">
            <FaFileAlt className="icon" title="Documentos" />
          </Link>
          <Link to="/solicitacoes">
            <FaBell className="icon" title="Solicitações" />
          </Link>
          {tipoUsuario !== "user" && (
            <>
              <Link to="/client">
                <FaUser className="icon" title="Clientes" />
              </Link>
              <Link to="/logs">
                <FaClipboardList className="icon" title="Logs" />
              </Link>
            </>
          )}
          {tipoUsuario !== "user" && (
            <Link to="/contact">
              <FaEnvelope className="icon" title="Contatos" />
            </Link>
          )}
        </nav>

        <div
          className="logout"
          onClick={handleLogout}
          style={{ cursor: "pointer" }}
        >
          <FaSignOutAlt className="icon" title="Logout" />
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
};

export default Base;
