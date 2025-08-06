import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./styles.css";
import { ArrowDownCircle } from "lucide-react";
import OrdenarColuna from "../../../shared/components/jsx/ordenarColuna";
import { jwtDecode } from "jwt-decode";

const UserDocumentsPanel = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [filtros, setFiltros] = useState({
    competencia: null,
    categoria: null,
    tipo: null,
    status: null,
    busca: "",
  });
  const [competenciaPickerVisible, setCompetenciaPickerVisible] =
    useState(false);

  const status = [
    { value: "baixado", label: "Baixado" },
    { value: "pendente", label: "Pendente" },
  ];

  // Decodifica o token para obter informações do usuário
  const fetchUserFromToken = () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      console.log("Token não encontrado.");
      return null;
    }

    try {
      const decodedToken = jwtDecode(token);
      console.log("Decoded Token:", decodedToken);

      return {
        id: decodedToken.id,
        clienteId: decodedToken.cliente_id,
      };
    } catch (error) {
      console.error("Erro ao decodificar o token:", error);
      return null;
    }
  };

  // Busca categorias e tipos de documentos
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/documentos/categorias")
      .then((res) => {
        const options = res.data.map((c) => ({
          value: c.id,
          label: c.descricao,
        }));
        setCategorias(options);
      })
      .catch((err) => console.error("Erro ao buscar categorias:", err));

    axios
      .get("http://localhost:3000/api/documentos/tipos")
      .then((res) => {
        const options = res.data.map((t) => ({
          value: t.id,
          label: t.descricao,
        }));
        setTipos(options);
      })
      .catch((err) => console.error("Erro ao buscar tipos:", err));
  }, []);

  // Define o cliente selecionado com base no token
  useEffect(() => {
    const userData = fetchUserFromToken();
    if (userData) {
      setUser(userData);
      const clienteLogado = { value: userData.clienteId, label: userData.nome };
      setClienteSelecionado(clienteLogado);
      setClientes([clienteLogado]);
    }
  }, []);

  // Busca documentos do cliente selecionado
  useEffect(() => {
    fetchDocumentos();
  }, [clienteSelecionado]);

  const fetchDocumentos = () => {
    if (!clienteSelecionado) return;

    axios
      .get(
        `http://localhost:3000/api/documentos/cliente/${clienteSelecionado.value}`
      )
      .then((res) => {
        setDocumentos(res.data);

        if (
          res.data.length > 0 &&
          res.data[0].Cliente?.nome &&
          res.data[0].Cliente.nome !== clienteSelecionado.label
        ) {
          setClienteSelecionado((prev) => ({
            ...prev,
            label: res.data[0].Cliente.nome,
          }));
        }
      })
      .catch((err) => console.error("Erro ao buscar documentos:", err));
  };

  const handleFiltroChange = (campo, valor) => {
    setFiltros((prev) => ({
      ...prev,
      [campo]: valor && valor.value ? valor : null,
    }));
  };

  const getErrorMessageFromBlob = async (blob) => {
    try {
      const text = await blob.text();
      const json = JSON.parse(text);
      return json.message || null;
    } catch {
      return null;
    }
  };

  const handleDownload = async (id) => {
    const token = sessionStorage.getItem("token");

    try {
      const response = await axios.get(
        `http://localhost:3000/api/documentos/download/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `documento-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        fetchDocumentos();
      }, 2000);
    } catch (err) {
      console.error("Erro ao baixar o documento:", err);

      if (err.response?.status === 401) {
        const mensagem = await getErrorMessageFromBlob(err.response.data);

        if (mensagem?.includes("Token expirado")) {
          alert("Sua sessão expirou. Faça login novamente.");
          sessionStorage.removeItem("token");
          window.location.href = "/login";
          return;
        }
      }

      alert("Erro ao baixar o documento");
    }
  };

  const handleBusca = (e) => {
    setFiltros((prev) => ({ ...prev, busca: e.target.value }));
  };

  const documentosFiltrados = documentos.filter((doc) => {
    return (
      (!filtros.busca ||
        doc.Cliente?.nome
          ?.toLowerCase()
          .includes(filtros.busca.toLowerCase()) ||
        doc.Tipo?.descricao
          ?.toLowerCase()
          .includes(filtros.busca.toLowerCase())) &&
      (!filtros.categoria || doc.categoria_id === filtros.categoria.value) &&
      (!filtros.tipo || doc.tipo_id === filtros.tipo.value) &&
      (!filtros.status ||
        (filtros.status.value === "baixado" && doc.acessado_em) ||
        (filtros.status.value === "pendente" && !doc.acessado_em)) &&
      (!filtros.competencia || doc.competencia === filtros.competencia.value)
    );
  });

  const handleLimparFiltros = () => {
    setFiltros({
      busca: "",
      categoria: null,
      tipo: null,
      status: null,
      competencia: null,
    });

    setOrdenacao({
      coluna: null,
      direcao: null,
    });
  };

  const handleCompetenciaChange = (date) => {
    if (date) {
      const competenciaFormatada = `${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}/${date.getFullYear()}`;
      setFiltros((prev) => ({
        ...prev,
        competencia: {
          value: competenciaFormatada,
          label: competenciaFormatada,
        },
      }));
      setCompetenciaPickerVisible(false);
    }
  };

  const getCompetenciaDate = (competencia) => {
    if (!competencia) return null;
    const [month, year] = competencia.value.split("/");
    return new Date(year, month - 1);
  };

  const limparCompetencia = () => {
    setFiltros((prev) => ({
      ...prev,
      competencia: null,
    }));
    setCompetenciaPickerVisible(false);
  };

  const [ordenacao, setOrdenacao] = useState({ campo: null, direcao: null });

  const handleOrdenarPorColuna = (coluna) => {
    setOrdenacao((prev) => {
      if (prev.coluna === coluna) {
        if (prev.direcao === "asc") return { coluna, direcao: "desc" };
        if (prev.direcao === "desc") return { coluna: null, direcao: null };
      }
      return { coluna, direcao: "asc" };
    });
  };

  const getValorCampo = (obj, path) => {
    return path.split(".").reduce((acc, part) => acc?.[part], obj);
  };

  const documentosOrdenados = [...documentosFiltrados].sort((a, b) => {
    if (!ordenacao.coluna || !ordenacao.direcao) return 0;

    let valorA, valorB;

    if (ordenacao.coluna === "status") {
      valorA = a.acessado_em ? "baixado" : "pendente";
      valorB = b.acessado_em ? "baixado" : "pendente";
    } else {
      valorA = getValorCampo(a, ordenacao.coluna);
      valorB = getValorCampo(b, ordenacao.coluna);
    }

    if (valorA == null) return 1;
    if (valorB == null) return -1;

    if (typeof valorA === "string") {
      return ordenacao.direcao === "asc"
        ? valorA.localeCompare(valorB)
        : valorB.localeCompare(valorA);
    }

    if (valorA instanceof Date || !isNaN(new Date(valorA))) {
      return ordenacao.direcao === "asc"
        ? new Date(valorA) - new Date(valorB)
        : new Date(valorB) - new Date(valorA);
    }

    return ordenacao.direcao === "asc" ? valorA - valorB : valorB - valorA;
  });

  const generateFileName = (clienteNome, tipoDocumento, competencia) => {
    // Substitui espaços por underscores e remove caracteres inválidos
    const sanitize = (str) =>
      str?.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_-]/g, "") ||
      "desconhecido";

    const nomeCliente = sanitize(clienteNome);
    const tipo = sanitize(tipoDocumento);
    const comp = sanitize(competencia);

    return `${nomeCliente}-${tipo}-${comp}.pdf`;
  };

  const selectStyles = {
    control: (provided, state) => {
      const selectedValue = state.selectProps.value;
      const isTodosOrEmpty = !selectedValue || selectedValue.value === "todos";

      return {
        ...provided,
        borderRadius: "50px",
        padding: "1px",
        fontSize: "1rem",
        minHeight: "30px",
        width: "100%",
        backgroundColor: isTodosOrEmpty ? "white" : "#d4edda",
        opacity: isTodosOrEmpty ? 1 : 0.8,
        display: "flex",
        alignItems: "center",
      };
    },
    valueContainer: (provided) => ({
      ...provided,
      padding: "0 8px",
      display: "flex",
      alignItems: "center",
    }),
    indicatorSeparator: (base) => ({
      ...base,
      display: "block",
      backgroundColor: "#ccc",
      width: "1px",
      margin: "0 8px",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#555",
      padding: "0",
      marginRight: "0px",
    }),
  };

  return (
    <div className="documents-panel">
      <div className="panel-header">
        <div className="panel-title-area">
          <div className="panel-title">Painel de Documentos</div>
          <div className="panel-subtitle">{clienteSelecionado?.label}</div>
        </div>
        <div className="panel-actions">
          <button
            className="btn-add-document"
            onClick={() => navigate("/solicitar-documento")}
          >
            Solicitar Documento
          </button>
        </div>
      </div>

      <div className="filters-container">
        <div className="filters-selects">
          <div className="filter-item competencia-select">
            <div
              onClick={() =>
                setCompetenciaPickerVisible(!competenciaPickerVisible)
              }
            >
              <Select
                options={[]}
                value={filtros.competencia}
                onChange={(selectedOption) => {
                  if (selectedOption === null) {
                    limparCompetencia();
                  }
                }}
                menuIsOpen={false}
                isClearable
                placeholder="Competência"
                styles={selectStyles}
              />
            </div>
            {competenciaPickerVisible && (
              <div className="competencia-datepicker-wrapper">
                <DatePicker
                  selected={getCompetenciaDate(filtros.competencia)}
                  onChange={handleCompetenciaChange}
                  dateFormat="MM/yyyy"
                  showMonthYearPicker
                  locale="pt-BR"
                  inline
                />
              </div>
            )}
          </div>

          <div className="filter-item">
            <Select
              options={categorias}
              placeholder="Categoria"
              value={filtros.categoria}
              onChange={(val) => handleFiltroChange("categoria", val)}
              isClearable
              styles={selectStyles}
            />
          </div>

          <div className="filter-item">
            <Select
              options={tipos}
              placeholder="Tipo"
              value={filtros.tipo}
              onChange={(val) => handleFiltroChange("tipo", val)}
              isClearable
              styles={selectStyles}
            />
          </div>

          <div className="filter-item">
            <Select
              options={status}
              placeholder="Status"
              value={filtros.status}
              onChange={(val) => handleFiltroChange("status", val)}
              isClearable
              styles={selectStyles}
            />
          </div>
        </div>

        <div className="filters-search">
          <input
            type="text"
            placeholder="Buscar por Tipo de documento..."
            value={filtros.busca}
            onChange={handleBusca}
          />
          <button className="btn-clear" onClick={handleLimparFiltros}>
            Limpar Filtros
          </button>
        </div>
      </div>

      {/* Tabela de cabeçalho fixa */}
      <table className="header-only documents-table">
        <colgroup>
          <col style={{ width: "18%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "23%" }} />
          <col style={{ width: "12%" }} />
          <col style={{ width: "13%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "12%" }} />
        </colgroup>
        <thead>
          <tr>
            <OrdenarColuna
              coluna="Cliente.nome"
              titulo="Cliente"
              ordenacao={ordenacao}
              onOrdenar={handleOrdenarPorColuna}
            />
            <OrdenarColuna
              coluna="Categoria.descricao"
              titulo="Categoria"
              ordenacao={ordenacao}
              onOrdenar={handleOrdenarPorColuna}
            />
            <OrdenarColuna
              coluna="Tipo.descricao"
              titulo="Tipo"
              ordenacao={ordenacao}
              onOrdenar={handleOrdenarPorColuna}
            />
            <OrdenarColuna
              coluna="competencia"
              titulo="Competência"
              ordenacao={ordenacao}
              onOrdenar={handleOrdenarPorColuna}
            />
            <OrdenarColuna
              coluna="criado_em"
              titulo="Data de envio"
              ordenacao={ordenacao}
              onOrdenar={handleOrdenarPorColuna}
            />
            <OrdenarColuna
              coluna="status"
              titulo="Status"
              ordenacao={ordenacao}
              onOrdenar={handleOrdenarPorColuna}
            />
            <th>Ações</th>
          </tr>
        </thead>
      </table>
      {/* Tabela de dados com scroll próprio */}
      <div className="documents-table-wrapper">
        <table className="requests-table body-only">
          <colgroup>
          <col style={{ width: "18%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "23%" }} />
          <col style={{ width: "12%" }} />
          <col style={{ width: "13%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "12%" }} />
          </colgroup>
          <tbody>
            {documentosFiltrados.length > 0 ? (
              documentosOrdenados.map((doc) => (
                <tr key={doc.id}>
                  <td className="client-cell">
                    {/* <img
                        src="/pdf-icon.png"
                        alt="PDF"
                        className="pdf-icon-left"
                      /> */}
                    <span className="client-name">
                      {doc.Cliente?.nome || "Desconhecido"}
                    </span>
                  </td>
                  <td>{doc.Categoria?.descricao}</td>
                  <td>{doc.Tipo?.descricao}</td>
                  <td>{doc.competencia}</td>
                  <td>{new Date(doc.criado_em).toLocaleDateString()}</td>
                  <td>
                    {doc.acessado_em ? (
                      <span className="tag baixado">
                        Baixado:{" "}
                        {new Date(doc.acessado_em).toLocaleDateString()}
                      </span>
                    ) : (
                      <span className="tag pendente">Pendente</span>
                    )}
                  </td>
                  <td className="actions">
                    <button
                      onClick={() => handleDownload(doc.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      <ArrowDownCircle size={20} color="black" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-documents">
                  Nenhum documento encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDocumentsPanel;
