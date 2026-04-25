import { useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePedido } from '../context/PedidoContext'
import MicroInteraction from './MicroInteraction'
import ModalUpgradeEspecial from './ModalUpgradeEspecial'
import Etapa1Massa from './flow/Etapa1Massa'
import Etapa2Tamanho from './flow/Etapa2Tamanho'
import Etapa3TipoRecheio from './flow/Etapa3TipoRecheio'
import Etapa4e5Recheio from './flow/Etapa4e5Recheio'
import Etapa6Topo from './flow/Etapa6Topo'
import Etapa7Data from './flow/Etapa7Data'
import Etapa8Resumo from './flow/Etapa8Resumo'
import config from '../data/config.json'

function sortearMensagem() {
  const msgs = config.microinteracoes
  return msgs[Math.floor(Math.random() * msgs.length)]
}

// Verifica combinação mista (1 tradicional + 1 especial)
function eMisto(r1, r2) {
  if (!r1 || !r2) return false
  return r1.categoria !== r2.categoria
}

// ─── Fluxo Principal ──────────────────────────────────────────────────────────
export default function FluxoBolo() {
  const { state, dispatch } = usePedido()

  const [upgradePopup, setUpgradePopup] = useState(false)
  const pendingVoltandoResumo = useRef(false)

  // ── Toast de elogio ────────────────────────────────────────────────────────
  const [microMsg,    setMicroMsg]    = useState('')
  const [microVisivel, setMicroVisivel] = useState(false)
  const microTimerRef = useRef(null)

  const showMicro = useCallback(() => {
    // Cancela timer anterior se o usuário clicou rápido
    if (microTimerRef.current) clearTimeout(microTimerRef.current)
    setMicroMsg(sortearMensagem())
    setMicroVisivel(true)
    microTimerRef.current = setTimeout(() => setMicroVisivel(false), 5000)
  }, [])

  // Atalho para navegação: quando em modo edição, volta direto ao resumo
  // e limpa a flag voltandoDoResumo via VOLTAR_RESUMO
  const avancar = (proximaEtapa) => {
    if (state.voltandoDoResumo) {
      dispatch({ type: 'VOLTAR_RESUMO' })   // etapa=8 + voltandoDoResumo=false
    } else {
      dispatch({ type: 'SET_ETAPA', etapa: proximaEtapa })
    }
  }

  // ── Handlers — chamados pelo botão "Próximo" de cada etapa ─────────────────
  const handleMassa = (massa) => {
    dispatch({ type: 'SET_MASSA', massa })
    avancar(2)
  }

  const handleTamanho = (tamanho) => {
    dispatch({ type: 'SET_TAMANHO', tamanho })
    avancar(3)
  }

  const handleTipoRecheio = (tipo) => {
    dispatch({ type: 'SET_TIPO_RECHEIO', tipoRecheio: tipo })
    avancar(4)
  }

  const handleRecheio1 = (recheio) => {
    dispatch({ type: 'SET_RECHEIO_1', recheio })
    showMicro()
    if (state.voltandoDoResumo) {
      if (eMisto(recheio, state.recheio2)) {
        pendingVoltandoResumo.current = true
        setUpgradePopup(true)
        return
      }
      dispatch({ type: 'VOLTAR_RESUMO' })
    } else {
      dispatch({ type: 'SET_ETAPA', etapa: 5 })
    }
  }

  const handleRecheio2 = (recheio) => {
    dispatch({ type: 'SET_RECHEIO_2', recheio })
    showMicro()

    // Misto → intercepta o avanço e exibe popup de confirmação
    if (eMisto(state.recheio1, recheio)) {
      pendingVoltandoResumo.current = state.voltandoDoResumo
      setUpgradePopup(true)
      return
    }

    avancar(6)
  }

  // ── Popup upgrade: confirmar ───────────────────────────────────────────────
  const handleUpgradeConfirmar = () => {
    setUpgradePopup(false)
    if (pendingVoltandoResumo.current) {
      dispatch({ type: 'VOLTAR_RESUMO' })  // limpa a flag e vai para o resumo
    } else {
      dispatch({ type: 'SET_ETAPA', etapa: 6 })
    }
  }

  // ── Popup upgrade: trocar — limpa ambos os recheios, volta à etapa 4 ───────
  const handleUpgradeTrocar = () => {
    setUpgradePopup(false)
    dispatch({ type: 'LIMPAR_RECHEIOS' })
    dispatch({ type: 'SET_ETAPA', etapa: 4 })
  }

  const handleTopo = (topo) => {
    dispatch({ type: 'SET_TOPO', topo })
    avancar(7)
  }

  const handleData = (data) => {
    dispatch({ type: 'SET_DATA', data })
    dispatch({ type: 'VOLTAR_RESUMO' })
  }

  const handleVoltar = (etapaAnterior) => {
    if (etapaAnterior === 0) {
      dispatch({ type: 'IR_PARA_TELA', tela: 'hero' })
    } else {
      dispatch({ type: 'SET_ETAPA', etapa: etapaAnterior })
    }
  }

  const handleEditarEtapa = (etapa) => dispatch({ type: 'EDITAR_ETAPA', etapa })

  const e  = state.etapa
  const vr = state.voltandoDoResumo   // alias curto

  return (
    <>
      {/* ── Etapas 1–7 via ModalBase ── */}
      <Etapa1Massa
        aberto={e === 1}
        massaAtual={state.massa}
        voltandoDoResumo={vr}
        onSelecionar={handleMassa}
        onVoltar={() => handleVoltar(0)}
      />
      <Etapa2Tamanho
        aberto={e === 2}
        tipoRecheio={state.tipoRecheio}
        tamanhoAtual={state.tamanho}
        voltandoDoResumo={vr}
        onSelecionar={handleTamanho}
        onVoltar={() => handleVoltar(1)}
      />
      <Etapa3TipoRecheio
        aberto={e === 3}
        tamanho={state.tamanho}
        tipoAtual={state.tipoRecheio}
        voltandoDoResumo={vr}
        onSelecionar={handleTipoRecheio}
        onVoltar={() => handleVoltar(2)}
      />
      <Etapa4e5Recheio
        aberto={e === 4}
        camada={1}
        recheioJaEscolhido={null}
        selecionadoAtual={state.recheio1}
        voltandoDoResumo={vr}
        onSelecionar={handleRecheio1}
        onVoltar={() => handleVoltar(3)}
      />
      <Etapa4e5Recheio
        aberto={e === 5}
        camada={2}
        recheioJaEscolhido={state.recheio1}
        selecionadoAtual={state.recheio2}
        voltandoDoResumo={vr}
        onSelecionar={handleRecheio2}
        onVoltar={() => handleVoltar(4)}
      />
      <Etapa6Topo
        aberto={e === 6}
        topoAtual={state.topo}
        voltandoDoResumo={vr}
        onSelecionar={handleTopo}
        onVoltar={() => handleVoltar(5)}
      />
      <Etapa7Data
        aberto={e === 7}
        dataAtual={state.dataRetirada}
        voltandoDoResumo={vr}
        onConfirmar={handleData}
        onVoltar={() => handleVoltar(6)}
      />

      {/* ── Etapa 8: Resumo ── */}
      <AnimatePresence>
        {e === 8 && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: 'linear-gradient(180deg, #3D1A10 0%, #2A0F08 100%)' }}
          >
            <div className="max-w-[480px] mx-auto">
              <Etapa8Resumo
                visivel
                onEditarEtapa={handleEditarEtapa}
                onVoltar={() => handleVoltar(7)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Overlay: popup de upgrade misto ── */}
      <ModalUpgradeEspecial
        aberto={upgradePopup}
        onConfirmar={handleUpgradeConfirmar}
        onTrocar={handleUpgradeTrocar}
      />

      {/* ── Toast de elogio — canto superior direito ── */}
      <MicroInteraction mensagem={microMsg} visivel={microVisivel} />
    </>
  )
}
