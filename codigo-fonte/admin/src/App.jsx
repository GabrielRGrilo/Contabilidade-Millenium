import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import "./css/variables.css";
import Log from "./jsx/Log.jsx";
import Base from "./jsx/base.jsx";
import Login from "./Login";
import DocumentsPanel from "./documentsPanel";
import UploadDocuments from "./uploadDocuments";
import ClientPanel from "./jsx/ClientPanel";
import UsersManagementPanel from "./jsx/UsersManagementPanel";
import DashboardAdmin from "./jsx/DashboardAdmin";
import SolicitacoesRecebidas from "./jsx/SolicitacoesRecebidas";
import SolicitacaoDocumento from "./jsx/SolicitacaoRecebida";
import { useContext } from "react";
import { AuthContext } from "./context/Authcontext.jsx";
import ContactList from "./jsx/ContactPanel.jsx";

// Componentes de página
const Home = () => <div>Home Page</div>;
const Documents = () => <div>Documents Page</div>;
const Solicitações = () => <div>Notifications Page</div>;
const Client = () => <div>Client Page</div>;
const Contact = () => <div>Contact Page</div>;

const App = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <Base>
                <Routes>
                  <Route path="/dashboard/admin" element={<DashboardAdmin />} />
                  <Route path="/documents" element={<DocumentsPanel />} />
                  <Route path="/solicitacoes" element={<SolicitacoesRecebidas />} />
                  <Route path="/solicitacao-documento/:id" element={<SolicitacaoDocumento />} />
                  <Route path="/client" element={<ClientPanel />} />{" "}
                  <Route path="/contact" element={<ContactList />} />{" "}
                  <Route path="/management/users" element={<UsersManagementPanel />} />{" "}
                  <Route path="*" element={<Navigate to="/dashboard/admin" replace />} />
                  <Route path="/upload" element={<UploadDocuments />} />
                  <Route path="/logs" element={<Log />} />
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
};

export default App;
