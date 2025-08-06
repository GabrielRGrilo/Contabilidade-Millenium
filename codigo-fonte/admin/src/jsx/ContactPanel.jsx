import { useEffect, useState } from 'react'
import { AuthProvider } from '../../../admin/src/context/Authcontext'
import { FaTrash } from 'react-icons/fa'
import OrdenarColuna from '../../../shared/components/jsx/ordenarColuna';

const ContactList = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedContact, setSelectedContact] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [ordenacao, setOrdenacao] = useState({ coluna: null, direcao: null });
  const [ordenacaoColuna, setOrdenacaoColuna] = useState('nome');
  const [ordenacaoCrescente, setOrdenacaoCrescente] = useState(true);


  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = () => {
    setLoading(true)
    fetch('http://localhost:3000/api/contact/getContacts')
      .then(res => {
        if (!res.ok) throw new Error('Erro ao buscar contatos.')
        return res.json()
      })
      .then(data => {
        setContacts(data.sort((a, b) => a.nome.localeCompare(b.nome)))
        setOrdenacaoColuna('nome')
        setOrdenacaoCrescente(true)
        setOrdenacao({ coluna: 'nome', direcao: 'asc' });
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setError('Erro ao carregar contatos.')
        setLoading(false)
      })
  }

  const handleDelete = async id => {
    if (!window.confirm('Tem certeza que deseja excluir este contato?')) return

    try {
      const response = await fetch(
        `http://localhost:3000/api/contact/deleteContact/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Erro ao excluir o contato.')
      }

      setContacts(contacts.filter(contact => contact.id !== id))
    } catch (error) {
      console.error(error)
      alert('Erro ao excluir o contato.')
    }
  }

  const openModal = contact => {
    setSelectedContact(contact)
    setShowModal(true)
  }

  const closeModal = () => {
    setSelectedContact(null)
    setShowModal(false)
  }

  const handleOrdenar = (coluna) => {
    setOrdenacao((prev) => {
      if (prev.coluna === coluna) {
        return { coluna, direcao: prev.direcao === "asc" ? "desc" : "asc" };
      }
      return { coluna, direcao: "asc" };
    });
  };

  const contatosOrdenados = [...contacts].sort((a, b) => {
    if (!ordenacao.coluna) return 0;
    const valorA = a[ordenacao.coluna]?.toLowerCase?.() || "";
    const valorB = b[ordenacao.coluna]?.toLowerCase?.() || "";

    return ordenacao.direcao === "asc"
      ? valorA.localeCompare(valorB)
      : valorB.localeCompare(valorA);
  });


  return (
    <AuthProvider>
      <div className="client-panel-container">
        <div className="client-panel-header contact-header">
          <h1>Lista de Contatos</h1>
          <span className="subtitle">
            Mensagens recebidas via formulário de contato.
          </span>
        </div>

        <table className="client-table header-only">
          <colgroup>
            <col style={{ width: '20%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '40%' }} />
            <col style={{ width: '20%' }} />
          </colgroup>
          <thead>
            <tr>
              <OrdenarColuna
                coluna="nome"
                titulo="Nome"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenar}
              />
              <OrdenarColuna
                coluna="email"
                titulo="Email"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenar}
              />
              <OrdenarColuna
                coluna="message"
                titulo="Mensagem"
                ordenacao={ordenacao}
                onOrdenar={handleOrdenar}
              />
              <th>Ações</th>
            </tr>
          </thead>
        </table>

        <div className="contact-table-wrapper contact-table">
          <table className="requests-table body-only">
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '40%' }} />
              <col style={{ width: '20%' }} />
            </colgroup>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="no-client">
                    Carregando contatos...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="4" className="no-client">
                    {error}
                  </td>
                </tr>
              ) : contacts.length === 0 ? (
                <tr>
                  <td colSpan="4" className="no-client">
                    Nenhum contato encontrado.
                  </td>
                </tr>
              ) : (
                contatosOrdenados.map(contact => (
                  <tr key={contact.id} className="client-row">
                    <td>{contact.nome}</td>
                    <td>{contact.email}</td>
                    <td
                      onClick={() => openModal(contact)}
                      style={{
                        cursor: 'pointer',

                      }}
                    >
                      {contact.message.length > 40
                        ? `${contact.message.slice(0, 40)}...`
                        : contact.message}
                    </td>
                    <td>
                      <FaTrash
                        onClick={() => handleDelete(contact.id)}
                        className="delete-icon"
                        style={{ cursor: 'pointer', color: '#3f3f3f' }}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && selectedContact && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={e => e.stopPropagation()}
          >
            <h2>Mensagem de {selectedContact.nome}</h2>
            <p><strong>Email:</strong> {selectedContact.email}</p>
            <p><strong>Mensagem:</strong></p>
            <p>{selectedContact.message}</p>
            <button onClick={closeModal} className="close-button">
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* CSS embutido */}
      <style>{`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
          }

          .modal-content {
            background: #fff;
            padding: 2rem;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            position: relative;
          }

          .close-button {
            margin-top: 1.5rem;
            padding: 0.5rem 1rem;
            background-color: #2D9CDB;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
          }

          .close-button:hover {
            background-color: #238acb;
          }

          .contact-table-wrapper {
            max-height: 55vh;
            min-height: 30vh;
            height: calc(100vh - 300px);
            overflow-y: auto;
            overflow-x: hidden;
            width: 100%;
          }
        `}</style>
    </AuthProvider>
  )
}

export default ContactList
