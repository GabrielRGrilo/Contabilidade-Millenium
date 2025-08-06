import "../css/log.css";
import axios from "axios";
import { AuthProvider } from "../context/Authcontext";
import { useEffect, useState } from "react";
import Select from "react-select";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import OrdenarColuna from "../../../shared/components/jsx/ordenarColuna";

const LogPanel = () => {
  const [clientes, setClientes] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
  const [logs, setLogs] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [ordenacao, setOrdenacao] = useState({ coluna: null, direcao: null });
  const [selectedLogs, setSelectedLogs] = useState(new Set());
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");

  // Buscar clientes
  useEffect(() => {
    axios.get("http://localhost:3000/api/client/active").then((res) => {
      setClientes(res.data.map((c) => ({ value: c.id, label: c.nome })));
    });
  }, []);

  // Buscar usuários do cliente selecionado
  useEffect(() => {
    if (clienteSelecionado) {
      axios
        .get(
          `http://localhost:3000/api/usuarios/cliente/${clienteSelecionado.value}`
        )

        .then((res) => {
          setUsuarios(res.data.map((u) => ({ value: u.id, label: u.nome })));
        });
    } else {
      setUsuarios([]);
      setUsuarioSelecionado(null);
    }
  }, [clienteSelecionado]);

  // Buscar logs do usuário selecionado
  useEffect(() => {
    if (usuarioSelecionado) {
      axios
        .get(`http://localhost:3000/api/logs/${usuarioSelecionado.value}`)
        .then((res) => setLogs(res.data));
    } else {
      setLogs([]);
    }
  }, [usuarioSelecionado]);

  // Filtro e ordenação
  const logsFiltrados = logs
    .filter((log) => {
      const dataLog = new Date(log.created_at);
      const dentroDoTexto =
        log.action.toLowerCase().includes(filtro.toLowerCase()) ||
        log.description.toLowerCase().includes(filtro.toLowerCase());

      const dentroDoPeriodo =
        (!dataInicio || dataLog >= new Date(dataInicio)) &&
        (!dataFim || dataLog <= new Date(dataFim + "T23:59:59"));

      return dentroDoTexto && dentroDoPeriodo;
    })
    .sort((a, b) => {
      if (!ordenacao.coluna) return 0;
      let valorA = a[ordenacao.coluna];
      let valorB = b[ordenacao.coluna];
      if (typeof valorA === "string") {
        return ordenacao.direcao === "asc"
          ? valorA.localeCompare(valorB)
          : valorB.localeCompare(valorA);
      }
      return 0;
    });

  const handleOrdenar = (coluna) => {
    setOrdenacao((prev) => {
      if (prev.coluna === coluna) {
        return { coluna, direcao: prev.direcao === "asc" ? "desc" : "asc" };
      }
      return { coluna, direcao: "asc" };
    });
  };

  // Marcar ou desmarcar um log
  const toggleSelectLog = (id) => {
    const newSelected = new Set(selectedLogs);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedLogs(newSelected);
  };

  //limpar filtros
  const limparFiltros = () => {
    setFiltro('');
    setDataInicio('');
    setDataFim('');
    setClienteSelecionado(null);
    setUsuarioSelecionado(null);
  };


  // Exportar logs selecionados para PDF
  const exportToPDF = () => {
    if (selectedLogs.size === 0) {
      alert("Selecione pelo menos um log para baixar.");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("Relatório de Logs do Sistema", 14, 20);

    const tableColumn = ["ID", "Ação", "Descrição", "Data"];
    const tableRows = [];

    logs.forEach((log) => {
      if (selectedLogs.has(log.id)) {
        const row = [
          log.id,
          log.action,
          log.description,
          new Date(log.created_at).toLocaleString("pt-BR"),
        ];
        tableRows.push(row);
      }
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [41, 128, 185] },
    });

    doc.save("logs.pdf");
  };

  return (
    <AuthProvider>
      <div className="log-container">
        <div className="header-box">
          <div className="text-box">
            <h1>Logs do Sistema</h1>
            <p className="subtitle">
              Selecione um usuário para visualizar os logs:
            </p>
          </div>
          <div className="select-pai">
            <div className="select-company">
              <Select
                commentMore
                actions
                options={clientes}
                value={clienteSelecionado}
                onChange={setClienteSelecionado}
                placeholder="Selecionar Empresa"
                styles={{
                  control: (base) => ({
                    ...base,
                    borderRadius: "2rem",
                    borderColor: "#ccc",
                    padding: "2px 8px",
                    boxShadow: "none",
                    width: "110%",
                  }),
                  placeholder: (base) => ({
                    ...base,
                    color: "#2980b9",
                    fontSize: "0.8rem",
                    fontWeight: "normal",
                  }),
                  menu: (base) => ({
                    ...base,
                    zIndex: 99999,
                  }),
                  menuPortal: (base) => ({
                    ...base,
                    zIndex: 99999,
                  }),
                }}
                menuPortalTarget={document.body}
              />
            </div>
            <Select
              options={usuarios}
              value={usuarioSelecionado}
              onChange={setUsuarioSelecionado}
              placeholder="Selecionar Usuário"
              isDisabled={!clienteSelecionado || usuarios.length === 0}
              className="select-user"
              styles={{
                control: (base) => ({
                  ...base,
                  borderRadius: "2rem",
                  borderColor: "#ccc",
                  padding: "2px 8px",
                  boxShadow: "none",
                  width: "110%",
                }),
                placeholder: (base) => ({
                  ...base,
                  color: "#b3b3b3",
                  fontSize: "0.8rem",
                  fontWeight: "normal",
                }),
                menu: (base) => ({
                  ...base,
                  zIndex: 99999,
                }),
                menuPortal: (base) => ({
                  ...base,
                  zIndex: 99999,
                }),
              }}
              menuPortalTarget={document.body}
            />
          </div>
        </div>
      </div>
      <div className="filtersLog-container">
        <input
          type="text"
          placeholder="Buscar por ação ou descrição..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="input-busca"
        />
        <label htmlFor="" className="labels">
          Data de Início
        </label>
        <input
          type="date"
          value={dataInicio}
          onChange={(e) => setDataInicio(e.target.value)}
          className="date-filter"
        />
        <label htmlFor="" className="labels">
          Data Fim
        </label>
        <input
          type="date"
          value={dataFim}
          onChange={(e) => setDataFim(e.target.value)}
          className="date-filter"
        />
        <button className="btn-limpar" onClick={limparFiltros}>
          Limpar Filtros
        </button>
      </div>
      <div style={{ margin: "2rem" }}>
        <button className="btn-download" onClick={exportToPDF}>
          Baixar PDF dos Logs Selecionados
        </button>
      </div>

      <div className="documents-table-wrapper">
        <table className="requests-table body-only">
          <thead>
            <tr>
              <th className="checkbox-column"></th>
              <OrdenarColuna
                coluna="action"
                titulo="Ação"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenar}
              />
              <OrdenarColuna
                coluna="description"
                titulo="Descrição"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenar}
              />
              <OrdenarColuna
                coluna="created_at"
                titulo="Data"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenar}
              />
            </tr>
          </thead>
          <tbody>
            {logsFiltrados.length > 0 ? (
              logsFiltrados.map((log) => (
                <tr key={log.id}>
                  <td className="checkbox-column">
                    <input
                      type="checkbox"
                      checked={selectedLogs.has(log.id)}
                      onChange={() => toggleSelectLog(log.id)}
                    />
                  </td>
                  <td>{log.action}</td>
                  <td>{log.description}</td>
                  <td>{new Date(log.created_at).toLocaleString("pt-BR")}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>Nenhum log encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AuthProvider>
  );
};

export default LogPanel;
