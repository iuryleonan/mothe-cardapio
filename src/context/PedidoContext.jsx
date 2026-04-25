import { createContext, useContext, useReducer, useCallback } from 'react'

// ─── Estado Inicial ────────────────────────────────────────────────────────────
const estadoInicial = {
  // Navegação
  tela: 'hero',           // 'hero' | 'fluxo' | 'andar' | 'corte'
  etapa: null,            // 1-8 para o fluxo de bolo
  voltandoDoResumo: false,

  // Pedido atual
  tipoCobertura: null,    // 'chantininho' | 'acetato'
  massa: null,
  tamanho: null,
  tipoRecheio: null,      // 'tradicional' | 'especial'
  recheio1: null,
  recheio2: null,
  topo: null,             // true | false
  dataRetirada: { dia: '', mes: '' },
}

// ─── Reducer ───────────────────────────────────────────────────────────────────
function pedidoReducer(state, action) {
  switch (action.type) {

    case 'IR_PARA_TELA':
      return { ...estadoInicial, tela: action.tela }

    case 'INICIAR_FLUXO':
      return {
        ...estadoInicial,
        tela: 'fluxo',
        tipoCobertura: action.tipoCobertura,
        etapa: 1,
      }

    case 'SET_ETAPA':
      return { ...state, etapa: action.etapa }

    case 'SET_MASSA':
      return { ...state, massa: action.massa }

    case 'SET_TAMANHO':
      return { ...state, tamanho: action.tamanho }

    case 'SET_TIPO_RECHEIO':
      return {
        ...state,
        tipoRecheio: action.tipoRecheio,
        // Em modo edição preserva os recheios já escolhidos;
        // no fluxo normal (não voltandoDoResumo) limpa para reiniciar a escolha
        ...(state.voltandoDoResumo ? {} : { recheio1: null, recheio2: null }),
      }

    case 'SET_RECHEIO_1': {
      // Auto-upgrade se recheio especial
      const isEspecial = action.recheio.categoria === 'especial'
      const novoTipo = isEspecial ? 'especial' : state.tipoRecheio
      return { ...state, recheio1: action.recheio, tipoRecheio: novoTipo }
    }

    case 'SET_RECHEIO_2': {
      // Auto-upgrade se recheio especial
      const isEspecial = action.recheio.categoria === 'especial'
      const novoTipo = isEspecial ? 'especial'
        : (state.recheio1?.categoria === 'especial' ? 'especial' : 'tradicional')
      return { ...state, recheio2: action.recheio, tipoRecheio: novoTipo }
    }

    case 'SET_TOPO':
      return { ...state, topo: action.topo }

    case 'SET_DATA':
      return { ...state, dataRetirada: action.data }

    case 'EDITAR_ETAPA':
      return { ...state, etapa: action.etapa, voltandoDoResumo: true }

    case 'VOLTAR_RESUMO':
      return { ...state, etapa: 8, voltandoDoResumo: false }

    case 'LIMPAR_RECHEIOS':
      return { ...state, recheio1: null, recheio2: null }

    case 'RESETAR':
      return estadoInicial

    default:
      return state
  }
}

// ─── Contexto ─────────────────────────────────────────────────────────────────
const PedidoContext = createContext(null)

export function PedidoProvider({ children }) {
  const [state, dispatch] = useReducer(pedidoReducer, estadoInicial)

  // ── Helpers calculados ────────────────────────────────────────────────────
  const calcularPreco = useCallback(() => {
    if (!state.tamanho || !state.tipoRecheio) return 0
    const tipo  = state.tipoRecheio === 'especial' ? 'especial' : 'tradicional'
    const base  = state.tamanho.precos?.[tipo] ?? 0
    const desconto = state.tipoCobertura === 'acetato' ? 10 : 0
    return base - desconto
  }, [state.tamanho, state.tipoRecheio, state.tipoCobertura])

  const calcularEntrada = useCallback(() => {
    return Math.round(calcularPreco() / 2)
  }, [calcularPreco])

  const calcularSaldo = useCallback(() => {
    const total = calcularPreco()
    return total - calcularEntrada()
  }, [calcularPreco, calcularEntrada])

  const isUpgradeParaEspecial = useCallback(() => {
    return (
      state.tipoRecheio === 'especial' &&
      (state.recheio1?.categoria === 'especial' || state.recheio2?.categoria === 'especial')
    )
  }, [state.tipoRecheio, state.recheio1, state.recheio2])

  return (
    <PedidoContext.Provider value={{
      state,
      dispatch,
      calcularPreco,
      calcularEntrada,
      calcularSaldo,
      isUpgradeParaEspecial,
    }}>
      {children}
    </PedidoContext.Provider>
  )
}

export function usePedido() {
  const ctx = useContext(PedidoContext)
  if (!ctx) throw new Error('usePedido deve estar dentro de PedidoProvider')
  return ctx
}
