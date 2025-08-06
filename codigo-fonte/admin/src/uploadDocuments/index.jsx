import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./styles.css";
import { FiUploadCloud } from "react-icons/fi";
import { components } from "react-select";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const UploadDocuments = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cliente_id, cliente_nome, categoria_descricao } =
    location.state || {};
  const [clientes, setClientes] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [arquivoSelecionado, setArquivoSelecionado] = useState(null);
  const [formData, setFormData] = useState({
    cliente_id: "",
    categoria_id: "",
    tipo_id: "",
    competencia: "",
    vencimento: "",
  });

  const inputFileRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const clientesResponse = await axios.get(
          "http://localhost:3000/api/client/active"
        );
        const clienteOptions = clientesResponse.data.map((c) => ({
          value: c.id,
          label: c.nome,
        }));
        const categoriasResponse = await axios.get(
          "http://localhost:3000/api/documentos/categorias"
        );
        const tiposResponse = await axios.get(
          "http://localhost:3000/api/documentos/tipos"
        );
        setClientes(clienteOptions);
        setCategorias(categoriasResponse.data);
        setTipos(tiposResponse.data);

        // Auto preencher campos se estado for informado
        if (cliente_id) {
          const selectedClient = clienteOptions.find(
            (c) => c.value === cliente_id
          );
          if (selectedClient) {
            setClienteSelecionado(selectedClient);
            setFormData((prev) => ({ ...prev, cliente_id: cliente_id }));
          }
        }

        if (categoria_descricao) {
          const matchedCategory = categoriasResponse.data.find(
            (cat) => cat.descricao === categoria_descricao
          );
          if (matchedCategory) {
            setFormData((prev) => ({
              ...prev,
              categoria_id: matchedCategory.id,
            }));
          }
        }
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      }
    };
    fetchData();
  }, [cliente_id, categoria_descricao]);

  const handleClienteChange = (selectedOption) => {
    setClienteSelecionado(selectedOption);
    setFormData((prev) => ({
      ...prev,
      cliente_id: selectedOption?.value || "",
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCompetenciaChange = (date) => {
    if (date) {
      const formattedDate = `${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}/${date.getFullYear()}`;
      setFormData((prev) => ({ ...prev, competencia: formattedDate }));
    }
  };

  const getCompetenciaDate = (competencia) => {
    if (!competencia) return null;
    const [month, year] = competencia.split("/");
    const date = new Date(year, month - 1, 1);
    return isNaN(date.getTime()) ? null : date;
  };

  const handleVencimentoChange = (date) => {
    if (date) {
      const formattedDate = date.toISOString().split("T")[0];
      setFormData((prev) => ({ ...prev, vencimento: formattedDate }));
    }
  };

  const handleAdicionarArquivo = () => {
    const { cliente_id, categoria_id, tipo_id, competencia } = formData;

    if (
      !arquivoSelecionado ||
      !cliente_id ||
      !categoria_id ||
      !tipo_id ||
      !competencia
    ) {
      alert(
        "Preencha todos os campos obrigatórios e selecione um arquivo PDF."
      );
      return;
    }

    const novaEntrada = {
      ...formData,
      arquivo: arquivoSelecionado,
      categoria_nome:
        categorias.find((c) => c.id === parseInt(categoria_id))?.descricao ||
        "",
      tipo_nome: tipos.find((t) => t.id === parseInt(tipo_id))?.descricao || "",
    };

    setDocumentos([...documentos, novaEntrada]);

    setArquivoSelecionado(null);
    setFormData((prev) => ({
      ...prev,
      categoria_id: "",
      tipo_id: "",
      vencimento: "",
    }));
  };

  const handleRemoverArquivo = (index) => {
    setDocumentos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCancelar = () => {
    setDocumentos([]);
    setArquivoSelecionado(null);
    setFormData({
      cliente_id: "",
      categoria_id: "",
      tipo_id: "",
      competencia: "",
      vencimento: "",
    });
    navigate("/documents");
  };

  const handleEnviar = async () => {
    if (documentos.length === 0) {
      alert("Nenhum documento para enviar!");
      return;
    }

    const formDataToSend = new FormData();
    documentos.forEach((doc) => {
      formDataToSend.append("documentos", doc.arquivo);
      formDataToSend.append("cliente_id", doc.cliente_id);
      formDataToSend.append("categoria_id", doc.categoria_id);
      formDataToSend.append("tipo_id", doc.tipo_id);
      formDataToSend.append("competencia", doc.competencia);
      formDataToSend.append("vencimento", doc.vencimento || "");
    });
    const token = sessionStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:3000/api/documentos/upload",
        formDataToSend,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Documentos enviados com sucesso!");
      handleCancelar();
    } catch (error) {
      alert("Erro ao enviar documentos.");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") {
      setArquivoSelecionado(file);
    } else {
      alert("Apenas arquivos PDF são permitidos.");
    }
  };

  const handleClickDropzone = () => {
    inputFileRef.current.click();
  };

  const DropdownIndicator = (props) => (
    <components.DropdownIndicator {...props}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="black"
        viewBox="0 0 16 16"
      >
        <path
          fillRule="evenodd"
          d="M1.646 5.646a.5.5 0 0 1 .708 0L8 11.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
        />
      </svg>
    </components.DropdownIndicator>
  );

  const customStyles = {
    control: (base, state) => ({
      ...base,
      height: "44px",
      minHeight: "44px",
      borderRadius: "8px",
      borderColor: state.isFocused ? "#3b82f6" : "#cbd5e1",
      boxShadow: "none",
      fontSize: "1rem",
      backgroundColor: "white",
      color: "black",
      display: "flex",
      alignItems: "center",
      "&:hover": {
        borderColor: "#3b82f6",
      },
    }),
    placeholder: (base) => ({
      ...base,
      color: "#000",
      fontSize: "1rem",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#000",
    }),
    dropdownIndicator: () => ({
      padding: 0,
    }),
    indicatorsContainer: (base) => ({
      ...base,
      color: "black",
      paddingRight: "8px",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0 12px",
      height: "44px",
      display: "flex",
      alignItems: "center",
    }),
  };

  return (
    <div className="documents-upload">
      <div className="panel-header">
        <div className="panel-title-area">
          <h1 className="text-box">Cadastro de Documentos</h1>
          <p className="subtitle"> Millenium Contabilidade</p>
        </div>
      </div>

      <div className="upload-container">
        <div className="upload-form">
          <div
            title={
              documentos.length > 0
                ? "Não é possível trocar o cliente após adicionar documentos"
                : ""
            }
          >
            <select
              name="cliente_id"
              value={formData.cliente_id}
              onChange={(e) =>
                handleClienteChange({
                  value: e.target.value,
                  label: e.target.options[e.target.selectedIndex].text,
                })
              }
              className="upload-select"
              disabled={documentos.length > 0}
            >
              <option value="">Selecionar Cliente</option>
              {clientes.map((cliente) => (
                <option key={cliente.value} value={cliente.value}>
                  {cliente.label}
                </option>
              ))}
            </select>
          </div>
          <select
            name="categoria_id"
            value={formData.categoria_id}
            onChange={handleInputChange}
            className="upload-select"
          >
            <option value="">Selecione uma Categoria</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.descricao}
              </option>
            ))}
          </select>
          <select
            name="tipo_id"
            value={formData.tipo_id}
            onChange={handleInputChange}
            className="upload-select"
          >
            <option value="">Selecione um Tipo</option>
            {tipos.map((tipo) => (
              <option key={tipo.id} value={tipo.id}>
                {tipo.descricao}
              </option>
            ))}
          </select>
          <DatePicker
            selected={getCompetenciaDate(formData.competencia)}
            onChange={handleCompetenciaChange}
            dateFormat="MM/yyyy"
            showMonthYearPicker
            className="upload-datepicker"
            placeholderText="Competência (MM/AAAA)"
          />
          <DatePicker
            selected={
              formData.vencimento ? new Date(formData.vencimento) : null
            }
            onChange={handleVencimentoChange}
            dateFormat="dd/MM/yyyy"
            className="upload-datepicker"
            placeholderText="Vencimento (DD/MM/AAAA)"
          />

          <div
            className={`upload-dropzone ${
              arquivoSelecionado ? "file-selected" : ""
            }`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={handleClickDropzone}
          >
            <FiUploadCloud size={40} color="#60a5fa" />
            {arquivoSelecionado ? (
              <p className="file-name">{arquivoSelecionado.name}</p>
            ) : (
              <p>
                Arraste e solte um arquivo PDF ou{" "}
                <span style={{ color: "#3b82f6", cursor: "pointer" }}>
                  clique aqui
                </span>
              </p>
            )}
            <p style={{ fontSize: "0.8rem" }}>Formatos suportados: PDF</p>
          </div>

          <input
            type="file"
            accept="application/pdf"
            ref={inputFileRef}
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file && file.type === "application/pdf") {
                setArquivoSelecionado(file);
              } else {
                alert("Apenas arquivos PDF são permitidos.");
              }
            }}
          />

          <button onClick={handleAdicionarArquivo} className="upload-add-btn">
            Adicionar Arquivo
          </button>
        </div>

        {documentos.length > 0 && (
          <div className="upload-documents-list">
            <h2 className="upload-subtitle">Documentos Adicionados:</h2>
            <ul>
              {documentos.map((doc, index) => (
                <li key={index} className="upload-document-item">
                  <div>
                    <strong>Arquivo:</strong> {doc.arquivo.name} <br />
                    <strong>Categoria:</strong> {doc.categoria_nome} <br />
                    <strong>Tipo:</strong> {doc.tipo_nome} <br />
                    <strong>Competência:</strong> {doc.competencia} <br />
                    <strong>Vencimento:</strong> {doc.vencimento || "-"}
                  </div>
                  <button
                    onClick={() => handleRemoverArquivo(index)}
                    className="upload-remove-btn"
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="upload-buttons">
          <button onClick={handleCancelar} className="upload-cancel-btn">
            Cancelar
          </button>
          <button onClick={handleEnviar} className="upload-send-btn">
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadDocuments;
