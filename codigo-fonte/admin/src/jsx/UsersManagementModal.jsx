import "../css/usersManagementModal.css";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import useClient from "./GetClientBySessionStoraged.jsx";

const UsersManagementModal = ({ onClose, onClientRegistered, editingClient: editingUsers, viewingClient: viewingUsers }) => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: ""
  });

  const { clientId } = useClient();
  console.log("Frontend clientId:", clientId)

  const [errors, setErrors] = useState({});
  const [userStatus, setUserStatus] = useState(null);
  const isViewingMode = !!viewingUsers;

  useEffect(() => {
    const base = editingUsers || viewingUsers;
    if (base) {
      setFormData({
        nome: base.nome || "",
        email: base.email || "",
        telefone: base.telefone || ""
      });
      setUserStatus(base.deletedAt ? "inativo" : "ativo");
    } else {
      setFormData({ nome: "", email: "", telefone: "" });
      setUserStatus(null);
    }
  }, [editingUsers, viewingUsers]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let novoValor = value;

    if (name === "telefone") {
      novoValor = aplicarMascaraTelefone(value);
    }

    setFormData((prev) => ({ ...prev, [name]: novoValor }));
  };

const handleCadastrar = () => {
  const novosErros = validarCampos();
  if (Object.keys(novosErros).length > 0) return;

  const confirmacao = window.confirm(
    `Confirma o cadastro do usuário com os seguintes dados?\n\n` +
    `Nome: ${formData.nome}\n` +
    `E-mail: ${formData.email}\n` +
    `Telefone: ${formData.telefone}`
  );

  if (!confirmacao) return;

  fetch("http://localhost:3000/api/management/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...formData, clientId }),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Erro ao cadastrar usuário");
      return res.json();
    })
    .then(() => {
      alert("Usuário cadastrado e Email enviado com sucesso! ");
      onClientRegistered();
      onClose();
    })
    .catch((err) => {
      console.error(err);
      alert("Erro ao cadastrar usuário");
    });
};


  const handleEditar = () => {
    const novosErros = validarCampos();
    if (Object.keys(novosErros).length > 0) return;

    fetch(`http://localhost:3000/api/management/users/${editingUsers.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao editar usuário");
        return res.json();
      })
      .then(() => {
        alert("Usuário atualizado com sucesso!");
        onClientRegistered();
        onClose();
      })
      .catch((err) => {
        console.error(err);
        alert("Erro ao editar usuário");
      });
  };


const handleResendPassword = () => {

  const userName = editingUsers?.nome || '';
  const userEmail = editingUsers?.email || '';

  const confirmacao = window.confirm(
    `Deseja mesmo reenviar o e-mail de criação de senha para o usuário ${userName} (${userEmail})?`
  );

  if (!confirmacao) return;

  fetch(`http://localhost:3000/api/management/users/${editingUsers.id}/resend-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" } 
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Falha ao reenviar e-mail de redefinição de senha");
      }
      return res.json();
    })
    .then(() => {
      alert("E-mail para redefinição de senha enviado com sucesso!");
      onClose();
    })
    .catch((err) => {
      console.error(err);
      alert("Erro ao reenviar e-mail. Tente novamente.");
    });
};

  const handleCancelar = () => {
    setFormData({ nome: "", email: "", telefone: "" });
    onClose();
  };

  const validarCampos = () => {
    const novosErros = {};
    if (!formData.nome) novosErros.nome = "Nome é obrigatório.";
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
  const aplicarMascaraTelefone = (valor) => {
    valor = valor.replace(/\D/g, "").slice(0, 11);
    if (valor.length <= 10) {
      return valor.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else {
      return valor.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    }
  };


  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-conteudo">
          <button className="fechar-modal" onClick={handleCancelar}>X</button>
          <h2>
            {isViewingMode
              ? "Detalhes do Usuário"
              : editingUsers
                ? "Editar Usuário"
                : "Cadastrar Novo Usuário"}
          </h2>
          <form className="formulario-novo-cliente">
            <div className="campo-formulario">
              <input
                type="text"
                name="nome"
                placeholder="Nome do Usuário *"
                value={formData.nome}
                onChange={handleChange}
                disabled={isViewingMode}
              />
              {errors.nome && <p className="erro-campo">{errors.nome}</p>}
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
                  onClick={editingUsers ? handleEditar : handleCadastrar}
                  className="botao-salvar"
                >
                  {editingUsers ? "SALVAR" : "CADASTRAR"}
                </button>
                {editingUsers && (
                  <button type="button" onClick={handleResendPassword} className="botao-reset-password" style={{ backgroundColor: "#f0ad4e" }}>
                    REDEFINIR SENHA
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

UsersManagementModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onClientRegistered: PropTypes.func.isRequired,
  editingClient: PropTypes.object,
  viewingClient: PropTypes.object,
};

export default UsersManagementModal;
