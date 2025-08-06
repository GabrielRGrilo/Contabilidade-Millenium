import { useEffect, useState, useMemo } from "react";
import "../css/usersManagementPanel.css";
import UsersManagementModal from "./UsersManagementModal.jsx";
import { Edit, Trash2 } from "lucide-react";
import useClient from "./GetClientBySessionStoraged.jsx";

const UsersManagementPanel = () => {
  const { clientId, clientName } = useClient();
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showInactive, setShowInactive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = () => {
    if (!clientId) return;

    const url = showInactive
      ? `http://localhost:3000/api/management/users/inactive?clientId=${clientId}`
      : `http://localhost:3000/api/management/users/active?clientId=${clientId}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Erro ao buscar usuários:", err));
  };

  useEffect(() => {
    if (clientId) fetchUsers();
  }, [clientId, showInactive]);

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleActivateOrInactivate = (user) => {
    if (!user?.id) return;

    const status = user.deletedAt ? "inativo" : "ativo";
    const action = status === "ativo" ? "inativar" : "ativar";
    const confirmar = window.confirm(`Tem certeza que deseja ${action} este usuário?`);
    if (!confirmar) return;

    const apiAction = status === "ativo" ? "inactivate" : "activate";

    fetch(`http://localhost:3000/api/management/users/${user.id}/${apiAction}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" }
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Erro ao ${apiAction} usuário`);
        return res.json();
      })
      .then(() => {
        alert(`Usuário ${apiAction === "activate" ? "ativado" : "inativado"} com sucesso!`);
        fetchUsers();
      })
      .catch((err) => {
        console.error(err);
        alert(`Erro ao ${apiAction} usuário`);
      });
  };

  const handleActivateUser = (userId) => {
    if (!window.confirm("Deseja ativar este usuário?")) return;
    fetch(`http://localhost:3000/api/management/users/${userId}/activate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao ativar usuário");
        return res.json();
      })
      .then(() => {
        alert("Usuário ativado com sucesso!");
        fetchUsers();
      })
      .catch((err) => {
        console.error(err);
        alert("Erro ao ativar usuário");
      });
  };

  const filteredUsers = users.filter(user =>
    user.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) =>
      a.nome.localeCompare(b.nome)
    );
  }, [filteredUsers]);

  return (
      <div className="client-panel-container">
        <div className="client-panel-header">
          <h2>
            Painel de Usuário
            {clientName && <span className="client-name panel-subtitle">Cliente: {clientName}</span>}
          </h2>
          <button className="add-button" onClick={() => setShowModal(true)}>
            + Adicionar Novo Usuário
          </button>
        </div>

        <div className="client-panel-controls">
          <div className="search-field">
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
              <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="21" y1="21" x2="16.6" y2="16.6" stroke="currentColor" strokeWidth="2" />
            </svg>
            <input
              type="text"
              placeholder="Buscar usuário..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="inactive-button" onClick={() => setShowInactive(!showInactive)}>
            {showInactive ? " ⮨ Usuários Ativos" : " ⮩ Usuários Inativos"}
          </button>
        </div>

        <table className="client-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>Data de Cadastro</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {sortedUsers.length > 0 ? (
              sortedUsers.map((user) => (
                <tr key={user.id} className={user.deletedAt ? "client-row deleted" : "client-row"}>
                  <td>{user.nome}</td>
                  <td>{user.email}</td>
                  <td>{user.telefone || "N/A"}</td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="actions">
                    {user.deletedAt ? (
                      <button className="activate-button" onClick={() => handleActivateUser(user.id)}>
                        Ativar
                      </button>
                    ) : (
                      <>
                        <span onClick={() => handleEditUser(user)}>
                          <Edit className="action-icon" />
                        </span>
                        <span onClick={() => handleActivateOrInactivate(user)}>
                          <Trash2 className="action-icon" />
                        </span>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-client">Nenhum usuário encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>

        {showModal && (
          <UsersManagementModal
            onClose={() => {
              setShowModal(false);
              setEditingUser(null);
            }}
            onClientRegistered={fetchUsers}
            editingClient={editingUser}
          />
        )}
      </div>
  );
};

export default UsersManagementPanel;
