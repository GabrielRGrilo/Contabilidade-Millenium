import React, { useEffect, useState } from 'react'
import '../css/solicitarDocumento.css'
import { AuthProvider } from '../../../admin/src/context/Authcontext'
import { useNavigate } from 'react-router-dom'
import OrdenarColuna from '../../../shared/components/jsx/ordenarColuna'
import { useMemo } from 'react'

//Images and Icons
import folderIcon from '../../../shared/components/assets/folder-icon.svg'
import pessoalIcon from '../../../shared/components/assets/pessoal-icon.svg'
import contabilIcon from '../../../shared/components/assets/contabil-icon.svg'
import documentIcon from '../../../shared/components/assets/doc-icon.svg'

function MeusPedidos() {
  const [solicitacoesDocumentos, setSolicitacoesDocumentos] = useState([])
  const [filtroCategoria, setFiltroCategoria] = useState(null)
  const [pedidosFiltrados, setPedidosFiltrados] = useState([])
  const [filtroDescricao, setFiltroDescricao] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('')

  const navigate = useNavigate()

  const [ordenacao, setOrdenacao] = useState({ coluna: 'criado_em', direcao: 'desc' })

  const handleOrdenarPorColuna = coluna => {
    setOrdenacao(prev => {
      if (prev.coluna === coluna) {
        if (prev.direcao === 'asc') return { coluna, direcao: 'desc' }
        if (prev.direcao === 'desc') return { coluna: null, direcao: null }
      }
      return { coluna, direcao: 'asc' }
    })
  }

  const getValorCampo = (obj, path) =>
    path.split('.').reduce((acc, p) => acc?.[p], obj)

  const sortedPedidos = useMemo(() => {
    if (!ordenacao.coluna || !ordenacao.direcao) return pedidosFiltrados
    return [...pedidosFiltrados].sort((a, b) => {
      let aVal = getValorCampo(a, ordenacao.coluna)
      let bVal = getValorCampo(b, ordenacao.coluna)

      if (
        ordenacao.coluna === 'criado_em' ||
        ordenacao.coluna === 'entregue_em'
      ) {
        aVal = new Date(aVal)
        bVal = new Date(bVal)
      }

      if (aVal == null) return 1
      if (bVal == null) return -1

      if (typeof aVal === 'string') {
        return ordenacao.direcao === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }
      if (aVal instanceof Date) {
        return ordenacao.direcao === 'asc' ? aVal - bVal : bVal - aVal
      }
      return ordenacao.direcao === 'asc' ? aVal - bVal : bVal - aVal
    })
  }, [pedidosFiltrados, ordenacao])

  // Função para buscar os pedidos do usuário logado
  const fetchSolicitacoes = async (categoria = null) => {
    const token = sessionStorage.getItem('token')
    if (!token) {
      console.log('Token não encontrado.')
      return
    }

    try {
      const response = await fetch(
        'http://localhost:3000/api/pedidos/pedidos',
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Erro ao buscar os pedidos.')
      }

      const data = await response.json()
      setSolicitacoesDocumentos(data)
      setPedidosFiltrados(data)
    } catch (error) {
      console.error('Erro:', error)
    }
  }

  useEffect(() => {
    fetchSolicitacoes()
  }, [])

  useEffect(() => {
    let filtrados = solicitacoesDocumentos

    if (filtroCategoria) {
      filtrados = filtrados.filter(
        pedido => pedido.Categorium?.descricao === filtroCategoria
      )
    }

    if (filtroStatus) {
      filtrados = filtrados.filter(
        pedido =>
          pedido.status?.trim().toLowerCase() === filtroStatus.toLowerCase()
      )
    }

    if (filtroDescricao.trim() !== '') {
      filtrados = filtrados.filter(pedido =>
        pedido.descricao?.toLowerCase().includes(filtroDescricao.toLowerCase())
      )
    }

    setPedidosFiltrados(filtrados)
  }, [filtroCategoria, filtroStatus, filtroDescricao, solicitacoesDocumentos])

  const handleFilter = categoria => {
    if (filtroCategoria === categoria) {
      setFiltroCategoria(null)
    } else {
      setFiltroCategoria(categoria)
    }
  }

  const handleGoToRequestDocument = () => {
    navigate('/solicitar-documento')
  }

  return (
    <AuthProvider>
        <div className="user-dashboard-container">
          <div className="header-box">
            <div className="text-box">
              <h1>Minhas Solicitações</h1>
              <div className="subtitle">
                Todas suas solicitações e um só lugar!
              </div>
            </div>
            
            <button
                className="button-section4"
                onClick={() => handleGoToRequestDocument()}
              >
                Solicitar Documento
              </button>
          </div>
          <div className="button-section">
            <button
              className={`btn btn-fiscal ${
                filtroCategoria === 'Fiscal' ? 'selected' : ''
              }`}
              onClick={() => handleFilter('Fiscal')}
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
              className={`btn btn-pessoal ${
                filtroCategoria === 'Pessoal' ? 'selected' : ''
              }`}
              onClick={() => handleFilter('Pessoal')}
            >
              <div className="icon-circle icon-pessoal">
                <img
                  src={pessoalIcon}
                  alt="Pessoal"
                  className="btn-icon"
                />
              </div>
              Pessoal
            </button>
            <button
              className={`btn btn-contabil ${
                filtroCategoria === 'Contábil' ? 'selected' : ''
              }`}
              onClick={() => handleFilter('Contábil')}
            >
              <div className="icon-circle icon-contabil">
                <img
                  src={contabilIcon}
                  alt="Contábil"
                  className="btn-icon"
                />
              </div>
              Contábil
            </button>
            <button
              className={`btn btn-outros ${
                filtroCategoria === 'Outros' ? 'selected' : ''
              }`}
              onClick={() => handleFilter('Outros')}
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
          <div className="filtros-avancados">
            <input
              type="text"
              placeholder="Buscar por descrição"
              value={filtroDescricao}
              onChange={e => setFiltroDescricao(e.target.value)}
            />

            <select
              value={filtroStatus}
              onChange={e => setFiltroStatus(e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="pendente">Pendente</option>
              <option value="entregue">Entregue</option>
            </select>

            <button
              onClick={() => {
                setFiltroCategoria(null)
                setFiltroDescricao('')
                setFiltroStatus('')
              }}
            >
              Limpar Filtros
            </button>
          </div>

          <div className="requests-section">
            <div className="requests-section">
              {/* Tabela de cabeçalho fixa */}
              <table className="header-only requests-table">
                <colgroup>
                  <col style={{ width: '15%' }} />
                  <col style={{ width: '20%' }} />
                  <col style={{ width: '30%' }} />
                  <col style={{ width: '15%' }} />
                </colgroup>
                <thead>
                  <tr>
                    <OrdenarColuna
                      coluna="criado_em"
                      titulo="Solicitado em"
                      ordenacao={ordenacao}
                      onOrdenar={handleOrdenarPorColuna}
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
                      coluna="status"
                      titulo="Status"
                      ordenacao={ordenacao}
                      onOrdenar={handleOrdenarPorColuna}
                    />
                  </tr>
                </thead>
              </table>
              {/* Tabela de dados com scroll próprio */}
              <div className="request-table-wrapper">
                <table className="requests-table body-only">
                  <colgroup>
                    <col style={{ width: '15%' }} />
                    <col style={{ width: '20%' }} />
                    <col style={{ width: '30%' }} />
                    <col style={{ width: '15%' }} />
                  </colgroup>

                  <tbody>
                    {sortedPedidos.length === 0 ? (
                      <tr>
                        <td colSpan="5">Nenhuma solicitação encontrada.</td>
                      </tr>
                    ) : (
                      sortedPedidos.map(solicitacao => (
                        <tr key={solicitacao.id}>
                          <td>
                            {new Date(
                              solicitacao.criado_em
                            ).toLocaleDateString()}
                          </td>
                          <td>
                            {solicitacao.Categorium?.descricao ||
                              'Não disponível'}
                          </td>
                          <td>{solicitacao.descricao || 'Sem descrição'}</td>
                          <td>
                            <span
                              className={
                                solicitacao.status?.trim().toLowerCase() ===
                                'pendente'
                                  ? 'status-pendente'
                                  : 'status-entregue'
                              }
                            >
                              {solicitacao.status?.trim().toLowerCase() ===
                              'pendente'
                                ? 'pendente'
                                : `entregue em ${new Date(
                                    solicitacao.entregue_em
                                  ).toLocaleDateString('pt-BR')}`}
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
        </div>
    </AuthProvider>
  )
}

export default MeusPedidos
