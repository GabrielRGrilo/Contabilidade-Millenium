import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import "./css/variables.css";
import Base from "./jsx/base.jsx";
import Login from "./Login";
import UserDashboard from "./jsx/UserDashboard.jsx";
import SolicitarDocumento from "./jsx/SolicitarDocumento.jsx";
import MinhasSolicitacoes from "./jsx/MinhasSolicitacoes.jsx";
import UserDocumentsPanel from "./userDocumentsPanel";
import CadastroUsuario from "./userRegister/index.jsx";
import CriarSenha from "./createUserPassword/index.jsx";

import { useContext } from "react";
import { AuthContext } from "./context/Authcontext.jsx";

// Componentes de página
const Home = () => <div>Home Page</div>;
const Documents = () => <div>Documents Page</div>;
const Solicitations = () => <div>Solicitations Page</div>;

function App() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        <Route path="/registro" element={<CadastroUsuario />} />
        <Route path="/definir-senha" element={<CriarSenha />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <Base>
                <Routes>
                  <Route path="/dashboard/user" element={<UserDashboard />} />
                  <Route path="/documents" element={<UserDocumentsPanel />} />
                  <Route path="/minhas-solicitacoes" element={<MinhasSolicitacoes />} />
                  <Route path="/solicitar-documento" element={<SolicitarDocumento />} />
                  <Route path="*" element={<Navigate to="/dashboard/user" replace />} />
                </Routes>
              </Base>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
