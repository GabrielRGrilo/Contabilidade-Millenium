import "../css/clientModal.css";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";

const ClientModal = ({ onClose, onClientRegistered, editingClient, viewingClient }) => {
  const [formData, setFormData] = useState({
    nome: "",
    cpf_cnpj: "",
    email: "",
    telefone: ""
  });

  const [errors, setErrors] = useState({});
  const [clientStatus, setClientStatus] = useState(null);
  const isViewingMode = !!viewingClient;

  useEffect(() => {
    if (editingClient) {
      setFormData({
        nome: editingClient.nome || "",
        cpf_cnpj: editingClient.cpf_cnpj || "",
        email: editingClient.email || "",
        telefone: editingClient.telefone || ""
      });
      setClientStatus(editingClient.deletedAt ? "inativo" : "ativo");
    } else if (viewingClient) {
      setFormData({
        nome: viewingClient.nome || "",
        cpf_cnpj: viewingClient.cpf_cnpj || "",
        email: viewingClient.email || "",
        telefone: viewingClient.telefone || ""
      });
      setClientStatus(viewingClient.deletedAt ? "inativo" : "ativo");
    } else {
      setFormData({ nome: "", cpf_cnpj: "", email: "", telefone: "" });
      setClientStatus(null);
    }
  }, [editingClient, viewingClient]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let novoValor = value;

    if (name === "telefone") {
      novoValor = aplicarMascaraTelefone(value);
    } else if (name === "cpf_cnpj") {
      novoValor = aplicarMascaraCpfCnpj(value);
    }

    setFormData((prev) => ({ ...prev, [name]: novoValor }));
  };

  const handleCadastrar = () => {
    const novosErros = validarCampos();
    if (Object.keys(novosErros).length > 0) return;

    fetch("http://localhost:3000/api/client", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => {
      if (!res.ok) {
        return res.json().then((error) => {
          throw new Error(error.message || "Erro ao cadastrar cliente");
        });
      }
      return res.json();
    })
    .then(() => {
      onClientRegistered();
      onClose();
    })
    .catch((err) => {
      console.error(err);
      alert(err.message);
    });
};

  const handleEditar = () => {
    fetch(`http://localhost:3000/api/client/${editingClient.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao editar cliente");
        return res.json();
      })
      .then(() => {
        alert("Cliente atualizado com sucesso!");
        onClientRegistered();
        onClose();
      })
      .catch((err) => {
        console.error(err);
        alert("Erro ao editar cliente");
      });
  };

  const handleActivateOrInactivate = () => {
    const action = clientStatus === "ativo" ? "inativar" : "ativar";
    const confirmar = window.confirm(`Tem certeza que deseja ${action} este cliente?`);
    if (!confirmar) return;

    const apiAction = clientStatus === "ativo" ? "inactivate" : "activate";

    fetch(`http://localhost:3000/api/client/${editingClient.id}/${apiAction}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" }
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Erro ao ${apiAction} cliente`);
        return res.json();
      })
      .then(() => {
        const newStatus = apiAction === "activate" ? "ativo" : "inativo";
        setClientStatus(newStatus);
        alert(`Cliente ${apiAction === "activate" ? "ativado" : "inativado"} com sucesso!`);
        onClientRegistered();
        onClose();
      })
      .catch((err) => {
        console.error(err);
        alert(`Erro ao ${apiAction} cliente`);
      });
  };

  const handleCancelar = () => {
    setFormData({ nome: "", cpf_cnpj: "", email: "", telefone: "" });
    onClose();
  };

  const validarCampos = () => {
    const novosErros = {};
    if (!formData.nome) novosErros.nome = "Nome é obrigatório.";
    if (!formData.cpf_cnpj) {
      novosErros.cpf_cnpj = "CPF ou CNPJ é obrigatório.";
    } else if (!validarCpfCnpj(formData.cpf_cnpj)) {
      novosErros.cpf_cnpj = "CPF ou CNPJ inválido.";
    }
    if (!formData.email) {
      novosErros.email = "E-mail é obrigatório.";
    } else if (!validarEmail(formData.email)) {
      novosErros.email = "E-mail inválido.";
    }
    if (!formData.telefone) {
      novosErros.telefone = "Telefone é obrigatório.";
    } else if (!validarTelefone(formData.telefone)) {
      novosErros.telefone = "Telefone inválido. Ex: (11) 91234-5678";
    }

    setErrors(novosErros);
    return novosErros;
  };

  const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validarTelefone = (telefone) => {
    return /^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(telefone);
  };
  const validarCpfCnpj = (valor) => {
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    const cnpjRegex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;
    return cpfRegex.test(valor) || cnpjRegex.test(valor);
  };

  const aplicarMascaraTelefone = (valor) => {
    valor = valor.replace(/\D/g, "").slice(0, 11);
    if (valor.length <= 10) {
      return valor.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else {
      return valor.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    }
  };

  const aplicarMascaraCpfCnpj = (valor) => {
    valor = valor.replace(/\D/g, "").slice(0, 14);
    if (valor.length <= 11) {
      return valor.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, "$1.$2.$3-$4");
    } else {
      return valor.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{0,2})/, "$1.$2.$3/$4-$5");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-conteudo">
          <button className="fechar-modal" onClick={handleCancelar}>X</button>
          <h2>
            {isViewingMode
              ? "Detalhes do Cliente"
              : editingClient
                ? "Editar Cliente"
                : "Cadastrar Novo Cliente"}
          </h2>
          <form className="formulario-novo-cliente">
            <div className="campo-formulario">
              <input
                type="text"
                name="nome"
                placeholder="Nome do Cliente *"
                value={formData.nome}
                onChange={handleChange}
                disabled={isViewingMode}
              />
              {errors.nome && <p className="erro-campo">{errors.nome}</p>}
            </div>

            <div className="campo-formulario">
              <input
                type="text"
                name="cpf_cnpj"
                placeholder="CNPJ ou CPF *"
                value={formData.cpf_cnpj}
                onChange={handleChange}
                disabled={isViewingMode}
              />
              {errors.cpf_cnpj && <p className="erro-campo">{errors.cpf_cnpj}</p>}
            </div>

            <div className="campo-formulario">
              <input
                type="email"
                name="email"
                placeholder="E-mail *"
                value={formData.email}
                onChange={handleChange}
                disabled={isViewingMode}
              />
              {errors.email && <p className="erro-campo">{errors.email}</p>}
            </div>

            <div className="campo-formulario">
              <input
                type="text"
                name="telefone"
                placeholder="Telefone *"
                value={formData.telefone}
                onChange={handleChange}
                disabled={isViewingMode}
              />
              {errors.telefone && <p className="erro-campo">{errors.telefone}</p>}
            </div>

            {!isViewingMode && (
              <div className="botoes-modal">
                <button type="button" onClick={handleCancelar} className="botao-cancelar">CANCELAR</button>
                <button
                  type="button"
                  onClick={editingClient ? handleEditar : handleCadastrar}
                  className="botao-salvar"
                >
                  {editingClient ? "SALVAR" : "CADASTRAR"}
                </button>
                {editingClient && (
                  <button
                    type="button"
                    onClick={handleActivateOrInactivate}
                    className="botao-status"
                    style={{
                      backgroundColor: clientStatus === "ativo" ? "darkred" : "green",
                      color: "white"
                    }}
                  >
                    {clientStatus === "ativo" ? "INATIVAR" : "ATIVAR"}
                  </button>
                )}
              </div>
            )}

          </form>
        </div>
      </div>
    </div>
  );
};

ClientModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onClientRegistered: PropTypes.func.isRequired,
  editingClient: PropTypes.object,
  viewingClient: PropTypes.object,
};

export default ClientModal;
