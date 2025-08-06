import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../css/solicitacoesRecebidas.css";
import { AuthProvider } from "../../../admin/src/context/Authcontext";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function SolicitacaoDocumento() {
  const { id } = useParams();
  const [solicitacao, setSolicitacao] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetalhesSolicitacao = async () => {
      setLoading(true);
      setError(null);
      const token = sessionStorage.getItem("token");
      if (!token) {
        console.log("Token não encontrado.");
        setError("Não autenticado.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3000/api/pedidos/${id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar os detalhes da solicitação.");
        }

        const data = await response.json();
        setSolicitacao(data[0]);
        setLoading(false);
      } catch (err) {
        console.error("Erro:", err);
        setError(err.message);
      }
    };

    fetchDetalhesSolicitacao();
  }, [id]);

  const handleChangeStatus = async (buttonText) => {
    let newStatus;
    if (buttonText === "Entregue") {
      newStatus = "entregue";
    } else if (buttonText === "Em atendimento") {
      newStatus = "pendente";
    } else {
      console.error("Status de botão desconhecido:", buttonText);
      return;
    }

    if (solicitacao?.status?.toLowerCase() !== newStatus) {
      const token = sessionStorage.getItem("token");
      if (!token) {
        console.log("Token não encontrado.");
        setError("Não autenticado.");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3000/api/pedidos/${id}`,
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ status: newStatus }),
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          const errorMessage =
            errorData?.error || "Erro ao atualizar o status do pedido.";
          throw new Error(errorMessage);
        }

        const updatedData = await response.json();
        console.log(">>> Status do pedido atualizado:", updatedData);
        setSolicitacao({ ...solicitacao, status: updatedData.status }); // Atualiza o estado local
      } catch (err) {
        console.error("Erro ao atualizar o status:", err);
        setError(err.message);
      }
    }
  };

  const goToRequests = () => {
    navigate("/solicitacoes");
  };

  const goToUploadDocuments = () => {
    navigate("/upload", {
      state: {
        cliente_id: solicitacao.cliente_id,
        cliente_nome: solicitacao.Cliente?.nome,
        categoria_descricao: solicitacao.Categorium?.descricao,
        // You might need to add tipo_id here if it's available and relevant
      },
    });
  };

  if (loading) {
    return <p>Carregando detalhes da solicitação...</p>;
  }

  if (error) {
    return <p>Erro ao carregar os detalhes da solicitação: {error}</p>;
  }

  if (!solicitacao) {
    return <p>Solicitação não encontrada.</p>;
  }

  const categoria = solicitacao.Categorium?.descricao;
  let buttonClass = "btn";
  let buttonText = "";

  switch (categoria) {
    case "Fiscal":
      buttonClass += " btn-fiscal";
      buttonText = "Fiscal";
      break;
    case "Pessoal":
      buttonClass += " btn-pessoal";
      buttonText = "Pessoal";
      break;
    case "Contábil":
      buttonClass += " btn-contabil";
      buttonText = "Contábil";
      break;
    case "Outros":
      buttonClass += " btn-outros";
      buttonText = "Outros";
      break;
    default:
      buttonText = "Categoria Desconhecida";
      break;
  }

  return (
    <AuthProvider>
      <div className="user-dashboard-container">
        <div className="header-box">
          <div className="text-box">
            <h1>Detalhes da Solicitação Recebida</h1>
            <p className="subtitle">Millenium Contabilidade</p>
          </div>

          <div>
            <span className="tipo-categoria">Categoria da solicitação:</span>
            {categoria && (
              <span className={`categoria ${categoria.toLowerCase()}`}>
                {buttonText}
              </span>
            )}
          </div>
        </div>

        <div className="requests-section2">
          <div className="request-header">
            <h2 className="margin2">Informações da Solicitação:</h2>
            {/* Exiba os detalhes da solicitação aqui */}
            <p>
              <strong>Cliente:</strong>{" "}
              {solicitacao.Cliente?.nome || "Cliente não encontrado"}
            </p>
            <p>
              <strong>Solicitado em:</strong>{" "}
              {new Date(solicitacao.criado_em).toLocaleDateString("pt-BR")}
            </p>
          </div>

          <strong className="margin">Descrição:</strong>
          <textarea
            className="text-area"
            readOnly
            value={solicitacao.descricao || "Sem descrição"}
            rows={6}
            cols={90}
          ></textarea>
          <div className="button-section3">
            <button onClick={goToUploadDocuments} className="upload-doc-button">
              Atender Solicitação
            </button>
          </div>
          <p className="margin3">
            <strong>Altere o status da solicitação de documento:</strong>{" "}
          </p>
        </div>

        {/* Seção de botões de status */}
        <div className="button-section3">
          <button
            className={`btn btn-status ${
              solicitacao.status?.toLowerCase() === "pendente"
                ? "selected-pendente pendente-btn"
                : ""
            }`}
            onClick={() => handleChangeStatus("Em atendimento")}
            disabled={solicitacao.status?.toLowerCase() === "entregue"}
          >
            Em atendimento
          </button>
          <button
            className={`btn btn-status ${
              solicitacao.status?.toLowerCase() === "entregue"
                ? "selected-entregue"
                : ""
            }`}
            onClick={() => handleChangeStatus("Entregue")}
            disabled={solicitacao.status?.toLowerCase() === "entregue"}
          >
            Entregue
          </button>
        </div>
        <div>
          <button onClick={() => goToRequests()}>
            <FaArrowLeft />
          </button>
        </div>
      </div>
    </AuthProvider>
  );
}

export default SolicitacaoDocumento;
