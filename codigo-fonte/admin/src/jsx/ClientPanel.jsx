import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthProvider } from "../context/Authcontext";
import "../css/clientPanel.css";
import ClientModal from "./ClientModal";
import { Edit, Eye, Users } from "lucide-react";
import OrdenarColuna from "../../../shared/components/jsx/ordenarColuna";
import { useMemo } from "react";

const ClientPanel = () => {
  const [clients, setClients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [viewingClient, setViewingClient] = useState(null);
  const [showInactive, setShowInactive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchClients = () => {
    const url = showInactive
      ? "http://localhost:3000/api/client/inactive"
      : "http://localhost:3000/api/client/active";

    fetch(url)
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((err) => console.error("Erro ao buscar clientes:", err));
  };

  const [ordenacao, setOrdenacao] = useState({ coluna: "nome", direcao: "asc" });

  const handleOrdenarPorColuna = (coluna) => {
    setOrdenacao((prev) => {
      if (prev.coluna === coluna) {
        if (prev.direcao === "asc") return { coluna, direcao: "desc" };
        if (prev.direcao === "desc") return { coluna: null, direcao: null };
      }
      return { coluna, direcao: "asc" };
    });
  };

  const getValorCampo = (obj, path) =>
    path.split(".").reduce((acc, p) => acc?.[p], obj);

  const filteredClients = clients.filter((client) =>
    client.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedClients = useMemo(() => {
    if (!ordenacao.coluna || !ordenacao.direcao) return filteredClients;
    return [...filteredClients].sort((a, b) => {
      let aVal = getValorCampo(a, ordenacao.coluna);
      let bVal = getValorCampo(b, ordenacao.coluna);

      if (ordenacao.coluna === "createdAt") {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (aVal == null) return 1;
      if (bVal == null) return -1;

      if (typeof aVal === "string") {
        return ordenacao.direcao === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      if (aVal instanceof Date) {
        return ordenacao.direcao === "asc" ? aVal - bVal : bVal - aVal;
      }
      return ordenacao.direcao === "asc" ? aVal - bVal : bVal - aVal;
    });
  }, [filteredClients, ordenacao]);

  const handleEditClient = (client) => {
    setEditingClient(client);
    setShowModal(true);
  };

  const handleViewClient = (clientId) => {
    fetch(`http://localhost:3000/api/client/${clientId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar cliente");
        return res.json();
      })
      .then((data) => {
        setViewingClient(data);
        setShowModal(true);
      })
      .catch((err) => {
        console.error(err);
        alert("Erro ao buscar dados do cliente");
      });
  };

  const handleActivateClient = (clientId) => {
    if (!window.confirm("Deseja ativar este cliente?")) return;

    fetch(`http://localhost:3000/api/client/${clientId}/activate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao ativar cliente");
        return res.json();
      })
      .then(() => {
        alert("Cliente ativado com sucesso!");
        fetchClients();
      })
      .catch((err) => {
        console.error(err);
        alert("Erro ao ativar cliente");
      });
  };

  const toggleShowInactive = () => {
    setShowInactive(!showInactive);
  };

  useEffect(() => {
    fetchClients();
  }, [showInactive]);

  const navigate = useNavigate();

  const handleRedirectToUsers = (clientId) => {
    sessionStorage.setItem("selectedClientId", clientId);
    navigate("/management/users/");
  };

  return (
    <AuthProvider>
      <div className="client-panel-container">
        <div className="client-panel-header">
          <div className="panel-title-area">
            <h1 className="text-box">Painel de Clientes</h1>
            <p className="subtitle"> Contabilidade Millenium</p>
          </div>
          <div className="panel-actions">
            <button className="add-button" onClick={() => setShowModal(true)}>
              + Adicionar Novo Cliente
            </button>
          </div>
        </div>

        <div className="client-panel-controls">
          <div className="search-field">
            <svg
              className="search-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
            >
              <circle
                cx="11"
                cy="11"
                r="8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line
                x1="21"
                y1="21"
                x2="16.6"
                y2="16.6"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <input
              type="text"
              placeholder="Buscar cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="inactive-button" onClick={toggleShowInactive}>
            {showInactive ? " ⮨ Clientes Ativos" : " ⮩ Clientes Inativos"}
          </button>
        </div>

        {/* Tabela de cabeçalho fixa */}
        <table className="client-table header-only">
          <colgroup>
              <col style={{ width: "19%" }} />
              <col style={{ width: "17%" }} />
              <col style={{ width: "22%" }} />
              <col style={{ width: "16%" }} />
              <col style={{ width: "15%" }} />
              <col style={{ width: "11%" }} />
          </colgroup>

          <thead>
            <tr>
              <OrdenarColuna
                coluna="nome"
                titulo="Nome"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenarPorColuna}
              />
              <OrdenarColuna
                coluna="cpf_cnpj"
                titulo="CPF/CNPJ"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenarPorColuna}
              />
              <OrdenarColuna
                coluna="email"
                titulo="E-mail"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenarPorColuna}
              />
              <OrdenarColuna
                coluna="telefone"
                titulo="Telefone"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenarPorColuna}
              />
              <OrdenarColuna
                coluna="createdAt"
                titulo="Data de Cadastro"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenarPorColuna}
              />
              <th>Ações</th>
            </tr>
          </thead>
        </table>
        {/* Tabela de dados com scroll próprio */}
        <div className="client-table-wrapper">
          <table className="requests-table body-only">
            <colgroup>
              <col style={{ width: "19%" }} />
              <col style={{ width: "17%" }} />
              <col style={{ width: "22%" }} />
              <col style={{ width: "16%" }} />
              <col style={{ width: "15%" }} />
              <col style={{ width: "11%" }} />
            </colgroup>

            <tbody>
              {sortedClients.length > 0 ? (
                sortedClients.map((client) => (
                  <tr
                    key={client.id}
                    className={
                      client.deletedAt ? "client-row deleted" : "client-row"
                    }
                  >
                    <td>{client.nome}</td>
                    <td>{client.cpf_cnpj}</td>
                    <td title={client.email}>{client.email}</td>
                    <td>{client.telefone || "N/A"}</td>
                    <td>{new Date(client.createdAt).toLocaleDateString()}</td>
                    <td className="actions">
                      {client.deletedAt ? (
                        <button
                          className="activate-button"
                          onClick={() => handleActivateClient(client.id)}
                        >
                          Ativar
                        </button>
                      ) : (
                        <>
                          <span
                            onClick={() => handleRedirectToUsers(client.id)}
                            title="Ver Usuários"
                          >
                            <Users className="action-icon" />
                          </span>
                          <span onClick={() => handleViewClient(client.id)}>
                            <Eye className="action-icon" />
                          </span>
                          <span onClick={() => handleEditClient(client)}>
                            <Edit className="action-icon" />
                          </span>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-client">
                    Nenhum cliente encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <ClientModal
            onClose={() => {
              setShowModal(false);
              setEditingClient(null);
              setViewingClient(null);
            }}
            onClientRegistered={fetchClients}
            editingClient={editingClient}
            viewingClient={viewingClient}
          />
        )}
      </div>
    </AuthProvider>
  );
};

export default ClientPanel;
