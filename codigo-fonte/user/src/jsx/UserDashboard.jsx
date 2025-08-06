import React, { useEffect, useState } from "react";
import "../../../shared/components/css/dashboard.css";
import { AuthProvider } from "../../../admin/src/context/Authcontext";
import { useNavigate } from "react-router-dom";
import OrdenarColuna from "../../../shared/components/jsx/ordenarColuna.jsx";
import { useMemo } from "react";

//Images and Icons import
import imgHeader1 from "../../../shared/components/assets/img-header1.png";
import documentIcon from "../../../shared/components/assets/doc-icon.svg";
import pencilIcon from "../../../shared/components/assets/pencil-icon.svg";
import checkIcon from "../../../shared/components/assets/check-icon.svg";

function UserDashboard() {
  const [pedidos, setPedidos] = useState([]);
  const navigate = useNavigate();

  const [ordenacao, setOrdenacao] = useState({
    coluna: "criado_em",
    direcao: "desc",
  });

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

  const sortedPedidos = useMemo(() => {
    if (!ordenacao.coluna || !ordenacao.direcao) return pedidos;
    return [...pedidos].sort((a, b) => {
      let aVal = getValorCampo(a, ordenacao.coluna);
      let bVal = getValorCampo(b, ordenacao.coluna);
      if (
        ordenacao.coluna === "criado_em" ||
        ordenacao.coluna === "entregue_em"
      ) {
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
  }, [pedidos, ordenacao]);

  // Função para buscar os pedidos do usuário logado
  const fetchPedidos = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      console.log("Token não encontrado.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/api/pedidos/pedidos",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao buscar os pedidos.");
      }

      const data = await response.json();
      const limitedData = data.slice(0, 15);
      setPedidos(limitedData);
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  useEffect(() => {
    fetchPedidos();
  }, []);

  const handleGoToDocuments = () => {
    navigate("/documents");
  };

  const handleGoToRequestDocument = () => {
    navigate("/solicitar-documento");
  };

  const handleGoToMyRequests = () => {
    navigate("/minhas-solicitacoes");
  };

  return (
    <AuthProvider>
      <div className="dashboard-container">
        <div className="header-box">
          <div className="text-box">
            <h1 className="font-title">Painel do Usuário</h1>
            <p className="subtitle">
              Acompanhe solicitações, baixe arquivos e cuide da sua
              contabilidade com facilidade
            </p>
          </div>
          <img
            src={imgHeader1}
            alt="Usuário"
            className="user-image-dashboard"
          />
        </div>
        <div className="button-section">
          <button className="btn btn-first" onClick={handleGoToDocuments}>
            <div className="icon-circle icon-documents">
              <img src={documentIcon} alt="Documentos" className="btn-icon" />
            </div>
            Documentos
          </button>
          <button
            className="btn btn-second"
            onClick={handleGoToRequestDocument}
          >
            <div className="icon-circle icon-pessoal">
              <img
                src={pencilIcon}
                alt="Solicitar Documento"
                className="btn-icon pessoal"
              />
            </div>
            Solicitar Documento
          </button>
          <button className="btn btn-third" onClick={handleGoToMyRequests}>
            <div className="icon-circle icon-myrequests">
              <img
                src={checkIcon}
                alt="Minhas Solicitações"
                className="btn-icon"
              />
            </div>
            Minhas Solicitações
          </button>
        </div>
        <div className="requests-section">
          <h2 className="margin-bottom">Minhas Solicitações</h2>

          {/* Tabela de cabeçalho fixa */}
          <table className="requests-table header-only">
            <colgroup>
              <col style={{ width: "16%" }} />
              <col style={{ width: "15%" }} />
              <col style={{ width: "30%" }} />
              <col style={{ width: "23%" }} />
              <col style={{ width: "14%" }} />
            </colgroup>
            <thead>
              <tr>
                <OrdenarColuna
                  coluna="criado_em"
                  titulo="Solicitado em"
                  ordenacao={ordenacao}
                  onOrdenar={handleOrdenarPorColuna}
                  //mostrarIcone={false}
                />
                <OrdenarColuna
                  coluna="Categorium.descricao"
                  titulo="Categoria"
                  ordenacao={ordenacao}
                  onOrdenar={handleOrdenarPorColuna}
                />
                <OrdenarColuna
                  coluna="descricao"
                  titulo="Descrição"
                  ordenacao={ordenacao}
                  onOrdenar={handleOrdenarPorColuna}
                />
                <OrdenarColuna
                  coluna="Cliente.nome"
                  titulo="Cliente"
                  ordenacao={ordenacao}
                  onOrdenar={handleOrdenarPorColuna}
                  mostrarIcone={false}
                />
                <OrdenarColuna
                  coluna="status"
                  titulo="Status"
                  ordenacao={ordenacao}
                  onOrdenar={handleOrdenarPorColuna}
                />
              </tr>
            </thead>
          </table>

          {/* Tabela de dados com scroll próprio */}
          <div className="requests-table-wrapper">
            <table className="requests-table body-only">
              <colgroup>
                <col style={{ width: "16%" }} />
                <col style={{ width: "15%" }} />
                <col style={{ width: "30%" }} />
                <col style={{ width: "23%" }} />
                <col style={{ width: "14%" }} />
              </colgroup>

              <tbody>
                {sortedPedidos.length === 0 ? (
                  <tr>
                    <td colSpan="5">Nenhuma solicitação encontrada.</td>
                  </tr>
                ) : (
                  sortedPedidos.map((pedido) => (
                    <tr key={pedido.id}>
                      <td>{new Date(pedido.criado_em).toLocaleDateString()}</td>
                      <td>{pedido.Categoria?.descricao || "Não disponível"}</td>
                      <td>{pedido.descricao || "Sem descrição"}</td>
                      <td>
                        {pedido.Cliente?.nome || "Cliente não encontrado"}
                      </td>
                      <td>
                        <span
                          className={
                            pedido.status?.trim().toLowerCase() === "pendente"
                              ? "status-base status-pendente"
                              : "status-base status-entregue"
                          }
                        >
                          {pedido.status?.trim().toLowerCase() === "pendente"
                            ? "pendente"
                            : `entregue em ${new Date(
                                pedido.entregue_em
                              ).toLocaleDateString("pt-BR")}`}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}

export default UserDashboard;
