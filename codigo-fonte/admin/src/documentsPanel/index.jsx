import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./styles.css";
import { Eye, Pencil, Trash } from "lucide-react";
import OrdenarColuna from "../../../shared/components/jsx/ordenarColuna";

// Modal de edição de documento
const Modal = ({ isOpen, closeModal, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={closeModal}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

const DocumentsPanel = () => {
  const navigate = useNavigate();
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

  const [modalOpen, setModalOpen] = useState(false);
  const [documentoEdicao, setDocumentoEdicao] = useState(null);
  const [formData, setFormData] = useState({
    categoria_id: "",
    tipo_id: "",
    vencimento: "",
    nome_arquivo: "",
  });

  const status = [
    { value: "baixado", label: "Baixado" },
    { value: "pendente", label: "Pendente" },
  ];

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/client/active")
      .then((res) => {
        const options = [
          { value: "todos", label: "Todos" },
          ...res.data.map((c) => ({ value: c.id, label: c.nome })),
        ];
        setClientes(options);
        setClienteSelecionado(options[0] || null);
      })
      .catch((err) => console.error("Erro ao buscar clientes:", err));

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

  useEffect(() => {
    if (!clienteSelecionado) return;

    const url =
      clienteSelecionado.value === "todos"
        ? "http://localhost:3000/api/documentos/"
        : `http://localhost:3000/api/documentos/cliente/${clienteSelecionado.value}`;

    axios
      .get(url)
      .then((res) => setDocumentos(res.data))
      .catch((err) => console.error("Erro ao buscar documentos:", err));
  }, [clienteSelecionado]);

  const handleFiltroChange = (campo, valor) => {
    setFiltros((prev) => ({
      ...prev,
      [campo]: valor && valor.value ? valor : null,
    }));
  };

  const handleBusca = (e) => {
    setFiltros((prev) => ({ ...prev, busca: e.target.value }));
  };

  const handleEditarDocumento = (doc) => {
    setDocumentoEdicao(doc);

    const nomeArquivoLimpo = doc.nome_arquivo.replace(/^\d+-/, "");

    setFormData({
      categoria_id: doc.categoria_id,
      tipo_id: doc.tipo_id,
      vencimento: doc.vencimento || "",
      nome_arquivo: nomeArquivoLimpo,
      competencia: doc.competencia || "",
      caminho_arquivo: doc.caminho_arquivo || "",
      cliente_id: doc.cliente_id,
    });

    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let vencimentoValue = formData.vencimento;

    if (vencimentoValue && !Date.parse(vencimentoValue)) {
      vencimentoValue = "";
    }

    const dataToUpdate = {
      nome_arquivo: formData.nome_arquivo,
      caminho_arquivo: formData.caminho_arquivo || "",
      vencimento: vencimentoValue || null,
      competencia: formData.competencia,
      cliente_id: formData.cliente_id,
      categoria_id: formData.categoria_id,
      tipo_id: formData.tipo_id,
      acessado_em: formData.acessado_em || null,
    };
    const token = sessionStorage.getItem("token");

    axios
      .put(
        `http://localhost:3000/api/documentos/${documentoEdicao.id}`,
        dataToUpdate,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        alert("Documento atualizado com sucesso!");
        const url =
          clienteSelecionado.value === "todos"
            ? "http://localhost:3000/api/documentos/"
            : `http://localhost:3000/api/documentos/cliente/${clienteSelecionado.value}`;

        axios
          .get(url)
          .then((res) => {
            setDocumentos(res.data);
            setModalOpen(false);
            setDocumentoEdicao(null);
            setFormData({
              categoria_id: "",
              tipo_id: "",
              vencimento: "",
              nome_arquivo: "",
            });
          })
          .catch((err) =>
            console.error("Erro ao buscar documentos atualizados:", err)
          );
      })
      .catch((err) => console.error("Erro ao atualizar documento:", err));
  };

  const handleVisualizarDocumento = async (id) => {
    const token = sessionStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:3000/api/documentos/visualizar/${id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank");
    } catch (err) {
      console.error("Erro ao visualizar documento:", err);
    }
  };

  const handleDeletarDocumento = (id) => {
    if (window.confirm("Tem certeza que deseja deletar este documento?")) {
      const token = sessionStorage.getItem("token");
      axios
        .delete(`http://localhost:3000/api/documentos/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          setDocumentos((prev) => prev.filter((doc) => doc.id !== id));
          alert("Documento deletado com sucesso!");
        })
        .catch((err) => console.error("Erro ao deletar documento:", err));
    }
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

  const [ordenacao, setOrdenacao] = useState({ coluna: "Cliente.nome", direcao: "asc" });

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

  const renderSetaOrdenacao = (coluna) => {
    const ativo = ordenacao.coluna === coluna;
    const direcao = ordenacao.direcao;

    if (!ativo) return <span style={{ opacity: 0.3, marginLeft: 4 }}>⇅</span>;
    return (
      <span style={{ marginLeft: 4 }}>{direcao === "asc" ? "▲" : "▼"}</span>
    );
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
    singleValue: (provided) => ({
    ...provided,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }),
  };

  const selectEditStyles = {
    control: (base, state) => ({
      ...base,
      borderColor: state.isFocused ? "#2684FF" : "#ccc",
      boxShadow: state.isFocused ? "0 0 0 1px #2684FF" : "none",
      "&:hover": {
        borderColor: "#2684FF",
      },
      fontSize: "1rem",
      padding: "1px",
      height: "40px",
      borderRadius: "50px",
      minHeight: "40",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }),
    menu: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (base, { isFocused, isSelected }) => ({
      ...base,
      backgroundColor: isSelected
        ? "#2684FF"
        : isFocused
        ? "#f0f0f0"
        : undefined,
      color: isSelected ? "#fff" : "#333",
      cursor: "pointer",
      fontSize: "14px",
      padding: "8px",
      borderRadius: "4px",
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0",
      display: "flex",
      alignItems: "",
    }),
    input: (base) => ({
      ...base,
      margin: "0",
      padding: "0",
      height: "50%",
    }),
    indicatorSeparator: (base) => ({
      ...base,
      display: "none",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#555",
      padding: "0",
      marginRight: "0px",
      alignItems: "right",
    }),
  };

  return (
    <div className="documents-panel">
      <div className="panel-header">
        <div className="panel-title-area">
          <h1 className="text-box">Painel de Documentos</h1>
          <p className="subtitle"> Contabilidade Millenium</p>
        </div>
        <div className="panel-actions">
          <div className="select-client">
            <Select
              className="largura"
              options={clientes}
              value={clienteSelecionado}
              onChange={setClienteSelecionado}
              placeholder="Selecionar Cliente"
              styles={selectStyles}
            />
          </div>
          <button
            className="btn-add-document"
            onClick={() => navigate("/upload")}
          >
            + Adicionar Novo Documento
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
            placeholder="Buscar por Cliente ou Tipo de documento..."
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
          <col style={{ width: "09%" }} />
          <col style={{ width: "23%" }} />
          <col style={{ width: "12%" }} />
          <col style={{ width: "13%" }} />
          <col style={{ width: "14%" }} />
          <col style={{ width: "11%" }} />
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
      <div className="documents-table-wrapper-doc">
        <table className="requests-table body-only">
          <colgroup>
          <col style={{ width: "18%" }} />
          <col style={{ width: "09%" }} />
          <col style={{ width: "23%" }} />
          <col style={{ width: "12%" }} />
          <col style={{ width: "13%" }} />
          <col style={{ width: "14%" }} />
          <col style={{ width: "11%" }} />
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
                  <td className="no-break">{doc.Tipo?.descricao}</td>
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
                    <button onClick={() => handleVisualizarDocumento(doc.id)}>
                      <Eye size={20} color="black" />
                    </button>
                    <button onClick={() => handleEditarDocumento(doc)}>
                      <Pencil size={20} color="black" />
                    </button>
                    <button onClick={() => handleDeletarDocumento(doc.id)}>
                      <Trash size={20} color="black" />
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

        {/* Modal de Edição */}
        <Modal isOpen={modalOpen} closeModal={handleModalClose}>
          <h2>Edição de Documento</h2>
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label>Categoria:</label>
              <select
                name="categoria_id"
                value={formData.categoria_id}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    categoria_id: e.target.value,
                  }))
                }
                className="upload-select"
              >
                <option value="">Selecione uma Categoria</option>
                {categorias.map((categoria) => (
                  <option key={categoria.value} value={categoria.value}>
                    {categoria.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Tipo de Documento:</label>
              <select
                name="tipo_id"
                value={formData.tipo_id}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    tipo_id: e.target.value,
                  }))
                }
                className="upload-select"
              >
                <option value="">Selecione um Tipo</option>
                {tipos.map((tipo) => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Vencimento:</label>
              <DatePicker
                selected={
                  formData.vencimento ? new Date(formData.vencimento) : null
                }
                onChange={(date) => {
                  setFormData((prev) => ({
                    ...prev,
                    vencimento: date ? date.toISOString().split("T")[0] : "",
                  }));
                }}
                dateFormat="dd/MM/yyyy"
                placeholderText="Selecione a data"
                className="react-datepicker-wrapper"
                id="vencimento-datepicker"
              />
            </div>

            <div className="form-field">
              <label>Nome do Arquivo:</label>
              <input
                type="text"
                name="nome_arquivo"
                value={formData.nome_arquivo}
                onChange={handleInputChange}
                className="upload-input"
              />
            </div>

            <div className="form-field">
              <label>Competência:</label>
              <DatePicker
                selected={
                  formData.competencia
                    ? new Date(
                        formData.competencia.split("/")[1],
                        formData.competencia.split("/")[0] - 1
                      )
                    : null
                }
                onChange={(date) => {
                  if (date) {
                    const competenciaFormatada = `${String(
                      date.getMonth() + 1
                    ).padStart(2, "0")}/${date.getFullYear()}`;
                    setFormData((prev) => ({
                      ...prev,
                      competencia: competenciaFormatada,
                    }));
                  }
                }}
                dateFormat="MM/yyyy"
                showMonthYearPicker
                locale="pt-BR"
                placeholderText="Selecione competência"
                className="react-datepicker-wrapper"
                id="competencia-datepicker"
              />
            </div>

            <div className="modal-buttons">
              <button type="button" onClick={handleModalClose}>
                Fechar
              </button>
              <button type="submit">Salvar</button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};

export default DocumentsPanel;
