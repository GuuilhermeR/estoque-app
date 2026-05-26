import { createContext, useContext, useReducer, useCallback } from 'react'

const EstoqueContext = createContext(null)

const CATEGORIAS = [
  'Eletrônicos',
  'Alimentos',
  'Limpeza',
  'Vestuário',
  'Ferramentas',
  'Papelaria',
  'Saúde',
  'Outros',
]

const MOCK_PRODUTOS = [
  { id: '1', sku: 'SKU-001', nome: 'Mouse Óptico USB', categoria: 'Eletrônicos', quantidade: 45, estoqueMinimo: 10, preco: 49.90, status: 'Ativo', fornecedor: 'TechDistri', descricao: 'Mouse com fio, 1600 DPI' },
  { id: '2', sku: 'SKU-002', nome: 'Teclado Mecânico RGB', categoria: 'Eletrônicos', quantidade: 12, estoqueMinimo: 5, preco: 189.90, status: 'Ativo', fornecedor: 'TechDistri', descricao: 'Switch blue, ABNT2' },
  { id: '3', sku: 'SKU-003', nome: 'Arroz Integral 5kg', categoria: 'Alimentos', quantidade: 3, estoqueMinimo: 10, preco: 24.50, status: 'Ativo', fornecedor: 'AlimPlus', descricao: 'Tipo 1, pacote 5kg' },
  { id: '4', sku: 'SKU-004', nome: 'Detergente Líquido 500ml', categoria: 'Limpeza', quantidade: 88, estoqueMinimo: 20, preco: 3.75, status: 'Ativo', fornecedor: 'CleanSupply', descricao: 'Neutro, 500ml' },
  { id: '5', sku: 'SKU-005', nome: 'Camiseta Algodão Preta M', categoria: 'Vestuário', quantidade: 2, estoqueMinimo: 15, preco: 59.90, status: 'Ativo', fornecedor: 'ModaBrasil', descricao: 'Manga curta, algodão 100%' },
  { id: '6', sku: 'SKU-006', nome: 'Furadeira Elétrica 750W', categoria: 'Ferramentas', quantidade: 7, estoqueMinimo: 3, preco: 349.90, status: 'Ativo', fornecedor: 'ToolMax', descricao: 'Mandril 13mm, 750W' },
  { id: '7', sku: 'SKU-007', nome: 'Caneta Esferográfica Azul cx50', categoria: 'Papelaria', quantidade: 200, estoqueMinimo: 30, preco: 45.00, status: 'Ativo', fornecedor: 'PapelTudo', descricao: 'Ponta 1.0mm, caixa com 50' },
  { id: '8', sku: 'SKU-008', nome: 'Monitor 24" IPS Full HD', categoria: 'Eletrônicos', quantidade: 0, estoqueMinimo: 5, preco: 899.90, status: 'Descontinuado', fornecedor: 'TechDistri', descricao: 'Monitor 24 polegadas, HDMI/VGA' },
  { id: '9', sku: 'SKU-009', nome: 'Álcool Gel 70% 1L', categoria: 'Saúde', quantidade: 15, estoqueMinimo: 10, preco: 12.90, status: 'Ativo', fornecedor: 'SaudeBem', descricao: 'Álcool gel 70% 1 litro' },
  { id: '10', sku: 'SKU-010', nome: 'Cadeira Escritório Ergonômica', categoria: 'Outros', quantidade: 4, estoqueMinimo: 2, preco: 1299.90, status: 'Ativo', fornecedor: 'OfficePro', descricao: 'Com encosto lombar, braços ajustáveis' },
]

const MOCK_MOVIMENTACOES = [
  { id: 'm1', produtoId: '1', produtoNome: 'Mouse Óptico USB', tipo: 'Entrada', quantidade: 20, saldoAnterior: 25, saldoPos: 45, data: new Date('2026-05-20T10:00:00'), observacao: 'Reposição de estoque' },
  { id: 'm2', produtoId: '3', produtoNome: 'Arroz Integral 5kg', tipo: 'Saida', quantidade: 5, saldoAnterior: 8, saldoPos: 3, data: new Date('2026-05-21T14:30:00'), observacao: 'Venda cliente A' },
  { id: 'm3', produtoId: '10', produtoNome: 'Cadeira Escritório Ergonômica', tipo: 'Entrada', quantidade: 4, saldoAnterior: 0, saldoPos: 4, data: new Date('2026-05-22T09:00:00'), observacao: 'Compra de lote' },
  { id: 'm4', produtoId: '5', produtoNome: 'Camiseta Algodão Preta M', tipo: 'Saida', quantidade: 3, saldoAnterior: 5, saldoPos: 2, data: new Date('2026-05-23T11:15:00'), observacao: 'Venda online' },
  { id: 'm5', produtoId: '2', produtoNome: 'Teclado Mecânico RGB', tipo: 'Entrada', quantidade: 12, saldoAnterior: 0, saldoPos: 12, data: new Date('2026-05-24T16:45:00'), observacao: 'Nota fiscal 4582' },
]

function gerarSku(produtos) {
  const max = produtos.reduce((m, p) => {
    const n = parseInt(p.sku.replace('SKU-', ''), 10)
    return n > m ? n : m
  }, 0)
  return `SKU-${String(max + 1).padStart(3, '0')}`
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_PRODUTO': {
      const novo = {
        ...action.payload,
        id: crypto.randomUUID(),
        sku: gerarSku(state.produtos),
      }
      return { ...state, produtos: [...state.produtos, novo] }
    }
    case 'UPDATE_PRODUTO':
      return {
        ...state,
        produtos: state.produtos.map((p) =>
          p.id === action.payload.id ? { ...p, ...action.payload } : p
        ),
      }
    case 'DELETE_PRODUTO':
      return {
        ...state,
        produtos: state.produtos.filter((p) => p.id !== action.payload),
      }
    case 'ADD_MOVIMENTACAO': {
      const { produtoId, tipo, quantidade, observacao } = action.payload
      const produto = state.produtos.find((p) => p.id === produtoId)
      if (!produto) return state
      const saldoAnterior = produto.quantidade
      const saldoPos =
        tipo === 'Entrada'
          ? saldoAnterior + quantidade
          : saldoAnterior - quantidade
      if (tipo === 'Saida' && saldoPos < 0) return state
      const mov = {
        id: crypto.randomUUID(),
        produtoId,
        produtoNome: produto.nome,
        tipo,
        quantidade,
        saldoAnterior,
        saldoPos,
        data: new Date(),
        observacao: observacao || '',
      }
      return {
        ...state,
        movimentacoes: [mov, ...state.movimentacoes],
        produtos: state.produtos.map((p) =>
          p.id === produtoId ? { ...p, quantidade: saldoPos } : p
        ),
      }
    }
    default:
      return state
  }
}

export function EstoqueProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    produtos: MOCK_PRODUTOS,
    movimentacoes: MOCK_MOVIMENTACOES,
  })

  const addProduto = useCallback((produto) => {
    dispatch({ type: 'ADD_PRODUTO', payload: produto })
  }, [])

  const updateProduto = useCallback((produto) => {
    dispatch({ type: 'UPDATE_PRODUTO', payload: produto })
  }, [])

  const deleteProduto = useCallback((id) => {
    dispatch({ type: 'DELETE_PRODUTO', payload: id })
  }, [])

  const addMovimentacao = useCallback((mov) => {
    dispatch({ type: 'ADD_MOVIMENTACAO', payload: mov })
  }, [])

  const getProdutoById = useCallback(
    (id) => state.produtos.find((p) => p.id === id),
    [state.produtos]
  )

  const produtosEstoqueBaixo = state.produtos.filter(
    (p) => p.status === 'Ativo' && p.quantidade <= p.estoqueMinimo
  )

  const movimentacoesMes = state.movimentacoes.filter((m) => {
    const now = new Date()
    const mes = m.data.getMonth()
    const ano = m.data.getFullYear()
    return mes === now.getMonth() && ano === now.getFullYear()
  })

  return (
    <EstoqueContext.Provider
      value={{
        produtos: state.produtos,
        movimentacoes: state.movimentacoes,
        movimentacoesMes,
        produtosEstoqueBaixo,
        addProduto,
        updateProduto,
        deleteProduto,
        addMovimentacao,
        getProdutoById,
        categorias: CATEGORIAS,
      }}
    >
      {children}
    </EstoqueContext.Provider>
  )
}

export function useEstoque() {
  const ctx = useContext(EstoqueContext)
  if (!ctx) throw new Error('useEstoque must be inside EstoqueProvider')
  return ctx
}
