import React, { useEffect, useState } from "react";
import "../css/solicitarDocumento.css";
import { AuthProvider } from "../../../admin/src/context/Authcontext";
import { useNavigate } from "react-router-dom";

//Images and Icons
import checkIcon from '../../../shared/components/assets/check-icon.svg'
import pencilIcon from '../../../shared/components/assets/pencil-icon.svg'
import folderIcon from '../../../shared/components/assets/folder-icon.svg'
import documentIcon from '../../../shared/components/assets/doc-icon.svg'

function SolicitarDocumento() {
  const [categoria, setCategoria] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState(null);
  const [solicitacoesDocumentos, setSolicitacoesDocumentos] = useState([]);
  const descricaoSolicitacaoRef = React.useRef(null);

  const navigate = useNavigate();

  // Função para buscar os pedidos do usuário logado
  const fetchCategoria = async (categoria = null) => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      console.log("Token não encontrado.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/api/documentos/categorias",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao buscar as categorias.");
      }
      const data = await response.json();
      // console.log(">> CATEGORIAS: ", data);
      setCategoria(data);
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  useEffect(() => {
    fetchCategoria();
  }, []);

  const handleFilter = (categoria) => {
    if (filtroCategoria === categoria) {
      setFiltroCategoria(null);
    } else {
      setFiltroCategoria(categoria);
    }
  };

  const goToUserDashboard = () => {
    navigate("/userdashboard");
  };

  const sendDocumentRequest = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      console.log("Token não encontrado.");
      return;
    }

    if (!filtroCategoria) {
      alert("Por favor, selecione uma categoria de documento.");
      return;
    }

    const categoriaSelecionada = categoria.find(
      (cat) => cat.descricao === filtroCategoria
    );
    if (!categoriaSelecionada?.id) {
      alert("Erro ao encontrar o ID da categoria selecionada.");
      return;
    }

    const descricao = descricaoSolicitacaoRef.current.value;
    if (!descricao.trim()) {
      alert("Por favor, adicione uma descrição para a sua solicitação.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/pedidos", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          descricao: descricao,
          categoria_id: categoriaSelecionada.id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage =
          errorData?.error || "Erro ao enviar a solicitação.";
        throw new Error(errorMessage);
      }

      const data = await response.json();
      alert("Solicitação enviada com sucesso!");
      descricaoSolicitacaoRef.current.value = "";
      setFiltroCategoria(null);
      navigate("/minhas-solicitacoes");
    } catch (error) {
      console.error("Erro ao enviar a solicitação:", error);
      alert(`Erro ao enviar a solicitação: ${error.message}`);
    }
  };

  return (
    <AuthProvider>
      <div className="user-dashboard-container">
        <div className="header-box">
          <div className="text-box">
            <h1 className="font-title">Solicitar documento</h1>
            <p className="subtitle">
              Informe os dados abaixo para solicitar um documento:
            </p>
          </div>
        </div>
        <div  className='title-description-category'>
          <span>➜</span> Selecione uma categoria
        </div>
        <div className="button-section">
          <button
            className={`btn btn-fiscal ${filtroCategoria === "Fiscal" ? "selected" : ""
              }`}
            onClick={() => handleFilter("Fiscal")}
          >
            <div className="icon-circle icon-fiscal">
              <img
                src={documentIcon}
                alt="Fiscal"
                className="btn-icon"
              />
            </div>
            Fiscal
          </button>
          <button
            className={`btn btn-pessoal ${filtroCategoria === "Pessoal" ? "selected" : ""
              }`}
            onClick={() => handleFilter("Pessoal")}
          >
            <div className="icon-circle icon-pessoal">
              <img
                src={pencilIcon}
                alt="Pessoal"
                className="btn-icon"
              />
            </div>
            Pessoal
          </button>
          <button
            className={`btn btn-contabil ${filtroCategoria === "Contábil" ? "selected" : ""
              }`}
            onClick={() => handleFilter("Contábil")}
          >
            <div className="icon-circle icon-contabil">
              <img
                src={checkIcon}
                alt="Contábil"
                className="btn-icon"
              />
            </div>
            Contábil
          </button>
          <button
            className={`btn btn-outros ${filtroCategoria === "Outros" ? "selected" : ""
              }`}
            onClick={() => handleFilter("Outros")}
          >
            <div className="icon-circle icon-outros">
              <img
                src={folderIcon}
                alt="Outros"
                className="btn-icon"
              />
            </div>
            Outros
          </button>
        </div>
        <div className="requests-section2">
          <div className='title-description'>
            <span>➜</span> Descreva sua solicitação
          </div>
          <textarea
            className="text-area"
            ref={descricaoSolicitacaoRef}
              rows={8}
            cols={90}
          ></textarea>
          <div className="button-section3">
            <button
              className={`btn btn-cancel`}
              onClick={() => goToUserDashboard()}
            >
              Cancelar
            </button>
            <button
              className={`btn btn-send`}
              onClick={() => sendDocumentRequest()}
            >
              Enviar solicitação
            </button>
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}

export default SolicitarDocumento;
