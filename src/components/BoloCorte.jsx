import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePedido } from '../context/PedidoContext'
import PickerRecheio from './PickerRecheio'
import PickerMassa from './PickerMassa'
import ModalUpgradeEspecial from './ModalUpgradeEspecial'
import corteData from '../data/corte.json'
import config from '../data/config.json'

function formatarPreco(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function gerarMensagemCorte(tipoNome, massaNome, recheio1, recheio2, quantidade, precoPorFatia, total, entrada, saldo, data) {
  const linha = '〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️'
  const dataTexto = data.dia && data.mes ? `${data.dia} de ${data.mes}` : 'A confirmar'
  return `Olá, Amanda! 🍰 Gostaria de solicitar um orçamento

${linha}
🍰 Bolo de Corte em Marmitinha
🔢 ${quantidade} fatias
🎂 Massa: ${massaNome}
🎂 ${tipoNome} • ${formatarPreco(precoPorFatia)}/fatia
🍰 1ª camada: ${recheio1.nome}
🍰 2ª camada: ${recheio2.nome}
📅 Data: ${dataTexto}
${linha}

💰 Total: ${formatarPreco(total)}
✅ Entrada (50%): ${formatarPreco(entrada)}
✅ Saldo na retirada: ${formatarPreco(saldo)}

📍 Retirada no local`
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
})

// ── Chip de massa ─────────────────────────────────────────────────────────────
function ChipMassa({ massa, onTrocar }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 px-3 py-2 rounded-xl"
      style={{ background: 'rgba(212,148,58,0.12)', border: '1px solid rgba(212,148,58,0.3)' }}
    >
      <img
        src={massa.imagem}
        alt={massa.nome}
        style={{ width: 28, height: 28, objectFit: 'contain', mixBlendMode: 'lighten' }}
      />
      <span className="font-inter text-sm font-medium flex-1" style={{ color: '#E8B96A' }}>
        {massa.nome}
      </span>
      <button
        onClick={onTrocar}
        className="font-inter text-xs"
        style={{ color: '#D4943A', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        Trocar
      </button>
    </motion.div>
  )
}

// ── Chip de recheio ───────────────────────────────────────────────────────────
function ChipRecheio({ recheio, onTrocar }) {
  const isEspecial = recheio.categoria === 'especial'
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 px-3 py-2 rounded-xl"
      style={{ background: 'rgba(212,148,58,0.12)', border: '1px solid rgba(212,148,58,0.3)' }}
    >
      {/* Imagem do recheio */}
      <div className="relative flex-shrink-0" style={{ width: isEspecial ? 34 : 28, height: isEspecial ? 34 : 28 }}>
        {isEspecial ? (
          <div style={{
            width: '100%', height: '100%',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #D4943A, #F5D28E)',
            padding: 1.5,
            boxShadow: '0 0 8px rgba(212,148,58,0.5)',
          }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'rgba(253,246,236,0.95)', overflow: 'hidden' }}>
              <img src={recheio.imagem} alt={recheio.nome} style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', display: 'block', transform: 'scale(1.55)', transformOrigin: 'center 42%' }} />
            </div>
          </div>
        ) : (
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'rgba(253,246,236,0.92)', overflow: 'hidden' }}>
            <img src={recheio.imagem} alt={recheio.nome} style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', display: 'block', transform: 'scale(1.85)', transformOrigin: 'center 52%' }} />
          </div>
        )}
      </div>
      <span className="font-inter text-sm font-medium flex-1" style={{ color: '#E8B96A' }}>
        {recheio.nome}
      </span>
      {recheio.categoria === 'especial' && (
        <span
          className="font-inter text-xs px-1.5 py-0.5 rounded-full"
          style={{ background: 'rgba(232,185,106,0.15)', color: '#E8B96A', border: '1px solid rgba(232,185,106,0.3)' }}
        >
          ✨ Premium
        </span>
      )}
      <button
        onClick={onTrocar}
        className="font-inter text-xs"
        style={{ color: '#D4943A', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        Trocar
      </button>
    </motion.div>
  )
}

// ── Título de seção decorativo ────────────────────────────────────────────────
function TituloSecao({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, rgba(212,148,58,0.45))' }} />
      <p className="font-playfair font-semibold text-sm" style={{ color: '#E8B96A', letterSpacing: '0.02em' }}>
        {children}
      </p>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, rgba(212,148,58,0.45))' }} />
    </div>
  )
}

// ── Botões de categoria por camada ────────────────────────────────────────────
function BotoesCamada({ onEscolherTradicional, onEscolherEspecial }) {
  return (
    <div className="flex rounded-xl overflow-hidden"
         style={{ border: '1px solid rgba(212,148,58,0.3)' }}>
      <button
        onClick={onEscolherTradicional}
        className="flex-1 py-2.5 font-inter text-sm font-medium transition-all duration-200"
        style={{ background: 'rgba(245,236,215,0.07)', color: 'rgba(245,236,215,0.75)' }}
      >
        Tradicional
      </button>
      <button
        onClick={onEscolherEspecial}
        className="flex-1 py-2.5 font-inter text-sm font-medium transition-all duration-200"
        style={{ background: 'rgba(245,236,215,0.07)', color: 'rgba(245,236,215,0.75)', borderLeft: '1px solid rgba(212,148,58,0.3)' }}
      >
        ✨ Especial
      </button>
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function BoloCorte() {
  const { dispatch } = usePedido()

  // Tipo de fatia — escolha explícita do cliente, ponto de partida do preço
  const [tipoSelecionado, setTipoSelecionado] = useState(null) // 'tradicional' | 'especial'

  // Massa
  const [massa, setMassa]                           = useState(null)
  const [telaPickerMassa, setTelaPickerMassa]       = useState(false)

  // 2 camadas de recheio obrigatórias
  const [recheio1, setRecheio1]       = useState(null)
  const [recheio2, setRecheio2]       = useState(null)
  const [telaRecheio, setTelaRecheio] = useState(null) // { camada: 1|2, categoria } | null
  const [upgradePopup, setUpgradePopup] = useState(false)

  const [quantidade, setQuantidade] = useState(corteData.minimoFatias)
  const [dia, setDia] = useState('')
  const [mes, setMes] = useState('')

  // Preços derivados do tipo explícito
  const tipoAtual     = corteData.tipos.find(t => t.id === tipoSelecionado)
  const precoPorFatia = tipoAtual?.precoPorFatia ?? 0
  const total   = quantidade * precoPorFatia
  const entrada = Math.round(total / 2)
  const saldo   = total - entrada

  // Camada 2 permanece visível enquanto qualquer camada estiver preenchida
  const mostrarCamada2 = recheio1 !== null || recheio2 !== null

  const podeFinalizar = !!tipoSelecionado && !!massa && !!recheio1 && !!recheio2

  const incrementar = () => setQuantidade(q => q + corteData.incremento)
  const decrementar = () => setQuantidade(q => Math.max(corteData.minimoFatias, q - corteData.incremento))

  // ── Seleção de recheio + detecção de upgrade ──────────────────────────────
  const handleSelecionarRecheio = (recheio) => {
    const camada = telaRecheio?.camada
    if (camada === 1) setRecheio1(recheio)
    else if (camada === 2) setRecheio2(recheio)
    setTelaRecheio(null)

    // Recheio especial selecionado com tipo tradicional → popup de upgrade
    if (recheio.categoria === 'especial' && tipoSelecionado === 'tradicional') {
      setUpgradePopup(true)
    }
  }

  // Confirmar upgrade: muda o seletor de tipo para Especial (calculadora atualiza instantaneamente)
  const handleUpgradeConfirmar = () => {
    setTipoSelecionado('especial')
    setUpgradePopup(false)
  }

  // Trocar recheios: limpa ambas as camadas para o cliente recomeçar
  const handleUpgradeTrocar = () => {
    setUpgradePopup(false)
    setRecheio1(null)
    setRecheio2(null)
  }

  const handleWhatsApp = () => {
    if (!podeFinalizar) return
    const msg = gerarMensagemCorte(
      tipoAtual.nome,
      massa.nome,
      recheio1,
      recheio2,
      quantidade, precoPorFatia, total, entrada, saldo,
      { dia, mes }
    )
    const url = `https://wa.me/${config.whatsapp.numero}?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
  }

  return (
    <>
      <div className="min-h-screen px-5 pt-6 pb-12"
           style={{ background: 'radial-gradient(ellipse at top, #5C2A18 0%, #2A0F08 100%)' }}>

        {/* ── Header ── */}
        <motion.div {...fadeUp(0)} className="mb-6">
          <button
            onClick={() => dispatch({ type: 'IR_PARA_TELA', tela: 'hero' })}
            className="flex items-center gap-2 mb-5 font-inter text-sm"
            style={{ color: '#D4943A', background: 'none', border: 'none', padding: 0, cursor: 'pointer', minHeight: 44 }}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
                 stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Voltar ao início
          </button>

          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-3xl">🍰</span>
            <h1 className="font-playfair font-semibold text-2xl text-mothe-cream-light">
              Bolo de Corte
            </h1>
          </div>

          <p className="font-cormorant italic text-base opacity-80 text-center"
             style={{ color: '#E8B96A' }}>
            Fatias individuais, embaladas com carinho em marmitinhas elegantes
          </p>
        </motion.div>

        <div className="gold-divider w-full mb-6" />

        {/* ── Info — 3 colunas ── */}
        <motion.div {...fadeUp(0.06)} className="mb-6">
          <div
            className="grid grid-cols-3 rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #7A3418 0%, #5C2410 100%)',
              border: '1.5px solid rgba(212,148,58,0.5)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(212,148,58,0.1)',
            }}
          >
            {[
              { principal: 'Marmitinha', secundario: 'inclusa' },
              { principal: 'Embalado',   secundario: 'individualmente' },
              { principal: 'Mínimo',     secundario: '50 fatias' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center py-5 px-2 gap-1"
                style={{
                  borderRight: i < 2 ? '1px solid rgba(212,148,58,0.25)' : 'none',
                }}
              >
                <p
                  className="font-inter font-bold text-center leading-none"
                  style={{ fontSize: 14, color: '#F5D28E', letterSpacing: '-0.01em' }}
                >
                  {item.principal}
                </p>
                <p
                  className="font-inter font-medium text-center leading-none"
                  style={{ fontSize: 12, color: 'rgba(245,210,142,0.6)' }}
                >
                  {item.secundario}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Tipo de Fatia ── */}
        <motion.div {...fadeUp(0.1)} className="mb-6">
          <TituloSecao>Tipo de fatia</TituloSecao>

          <div className="flex flex-col gap-3">
            {corteData.tipos.map((tipo, i) => {
              const ativo = tipoSelecionado === tipo.id
              return (
                <motion.button
                  key={tipo.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.13 + i * 0.08, duration: 0.4 }}
                  onClick={() => setTipoSelecionado(tipo.id)}
                  className={`selection-card rounded-2xl p-4 flex items-center gap-4 text-left ${ativo ? 'selected' : ''}`}
                >
                  {tipo.id === 'especial' && (
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: 'rgba(212,148,58,0.1)', border: '1px solid rgba(212,148,58,0.2)' }}
                    >
                      ✨
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-playfair font-semibold text-base text-mothe-cream-light">
                        {tipo.nome}
                      </h3>
                      <span className="preco-destaque text-lg">
                        {formatarPreco(tipo.precoPorFatia)}
                        <span className="text-xs opacity-60 font-inter">/fatia</span>
                      </span>
                    </div>
                    <p className="font-inter text-xs opacity-60 mt-0.5" style={{ color: '#F5ECD7' }}>
                      {tipo.descricao}
                    </p>
                    <p className="font-inter text-xs mt-1 opacity-40" style={{ color: '#F5ECD7' }}>
                      50 fatias = {formatarPreco(50 * tipo.precoPorFatia)}
                    </p>
                  </div>

                  {ativo && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: '#D4943A' }}
                    >
                      <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* ══ CALCULADORA DE FATIAS — protagonista ══════════════════════════════ */}
        <AnimatePresence>
          {tipoSelecionado && (
            <motion.div
              key="calculadora"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <TituloSecao>Quantidade de fatias</TituloSecao>

              {/* Card principal — tom mais claro para destacar do fundo */}
              <div
                className="rounded-2xl px-6 pt-6 pb-5"
                style={{
                  background: 'linear-gradient(160deg, #6B2E14 0%, #562212 60%, #4A1C0E 100%)',
                  border: '2px solid rgba(212,148,58,0.45)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(212,148,58,0.1)',
                }}
              >
                {/* Controles + / número / − */}
                <div className="flex items-center justify-center gap-5 mb-4">

                  {/* Botão − */}
                  <motion.button
                    whileTap={{ scale: 0.88 }}
                    onClick={decrementar}
                    disabled={quantidade <= corteData.minimoFatias}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold transition-all disabled:opacity-25"
                    style={{
                      background: 'rgba(212,148,58,0.18)',
                      border: '1.5px solid rgba(212,148,58,0.45)',
                      color: '#D4943A',
                    }}
                  >
                    −
                  </motion.button>

                  {/* Número central — destaque dourado */}
                  <div className="text-center" style={{ minWidth: 110 }}>
                    <motion.span
                      key={quantidade}
                      initial={{ scale: 1.25, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="font-playfair font-bold block"
                      style={{ fontSize: 72, lineHeight: 1, color: '#D4943A' }}
                    >
                      {quantidade}
                    </motion.span>
                    <p className="font-inter text-sm font-medium mt-1 opacity-70"
                       style={{ color: '#F5ECD7', letterSpacing: '0.08em' }}>
                      fatias
                    </p>
                  </div>

                  {/* Botão + */}
                  <motion.button
                    whileTap={{ scale: 0.88 }}
                    onClick={incrementar}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold"
                    style={{
                      background: 'rgba(212,148,58,0.18)',
                      border: '1.5px solid rgba(212,148,58,0.45)',
                      color: '#D4943A',
                    }}
                  >
                    +
                  </motion.button>
                </div>

                {/* Preço por fatia + incremento */}
                <div className="flex items-center justify-center gap-3 mb-4">
                  <motion.span
                    key={`ppf-${tipoSelecionado}`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-inter text-sm font-semibold"
                    style={{ color: '#E8B96A' }}
                  >
                    {formatarPreco(precoPorFatia)} / fatia
                  </motion.span>
                  <span style={{ color: 'rgba(245,236,215,0.25)', fontSize: 12 }}>•</span>
                  <span className="font-inter text-xs opacity-40" style={{ color: '#F5ECD7' }}>
                    +{corteData.incremento} por toque
                  </span>
                </div>

                {/* Divisor dourado */}
                <div className="gold-divider w-full mb-4" />

                {/* Total em tempo real */}
                <div className="text-center mb-3">
                  <p className="font-inter text-xs uppercase tracking-widest opacity-40 mb-1"
                     style={{ color: '#F5ECD7' }}>Total</p>
                  <motion.p
                    key={total}
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="font-playfair font-bold"
                    style={{ fontSize: 34, color: '#F5ECD7' }}
                  >
                    {formatarPreco(total)}
                  </motion.p>
                </div>

                {/* Entrada / Saldo */}
                <div className="flex justify-around pt-3"
                     style={{ borderTop: '1px solid rgba(212,148,58,0.2)' }}>
                  <div className="text-center">
                    <p className="font-inter text-xs opacity-45 mb-0.5" style={{ color: '#F5ECD7' }}>
                      Entrada (50%)
                    </p>
                    <p className="font-playfair font-semibold text-base text-mothe-cream-light">
                      {formatarPreco(entrada)}
                    </p>
                  </div>
                  <div className="w-px" style={{ background: 'rgba(212,148,58,0.2)' }} />
                  <div className="text-center">
                    <p className="font-inter text-xs opacity-45 mb-0.5" style={{ color: '#F5ECD7' }}>
                      Saldo na retirada
                    </p>
                    <p className="font-playfair font-semibold text-base text-mothe-cream-light">
                      {formatarPreco(saldo)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Escolha da massa ── */}
        <motion.div {...fadeUp(0.22)} className="mb-6">
          <TituloSecao>Escolha a massa</TituloSecao>

          {massa ? (
            <ChipMassa massa={massa} onTrocar={() => setTelaPickerMassa(true)} />
          ) : (
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setTelaPickerMassa(true)}
              className="selection-card w-full rounded-xl py-3 px-4 flex items-center justify-between"
            >
              <span className="font-inter text-sm" style={{ color: 'rgba(245,236,215,0.5)' }}>
                Toque para escolher a massa
              </span>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" strokeWidth={2} style={{ color: '#D4943A', opacity: 0.6 }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          )}
        </motion.div>

        {/* ── Recheios — 2 camadas obrigatórias ── */}
        <motion.div {...fadeUp(0.28)} className="mb-6">
          <p className="font-inter text-xs mb-3 leading-relaxed text-center"
             style={{ color: 'rgba(245,236,215,0.55)' }}>
            Selecione duas camadas de recheio. Se uma delas for Especial com tipo Tradicional, o valor será atualizado automaticamente.
          </p>

          <TituloSecao>Recheios</TituloSecao>
          {tipoSelecionado && (
            <div className="flex justify-end mb-3 -mt-1">
              <motion.span
                key={tipoSelecionado}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-inter text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{
                  background: tipoSelecionado === 'especial'
                    ? 'linear-gradient(135deg, #D4943A, #E8B96A)'
                    : 'rgba(212,148,58,0.2)',
                  color: tipoSelecionado === 'especial' ? '#2A0F08' : '#E8B96A',
                }}
              >
                {tipoSelecionado === 'especial' ? '✨ Especial' : 'Tradicional'}
              </motion.span>
            </div>
          )}

          {/* Camada 1 */}
          <div className="mb-1">
            <p className="font-inter text-xs opacity-40 mb-2 text-center" style={{ color: '#F5ECD7' }}>
              1ª camada
            </p>
            {recheio1 ? (
              <ChipRecheio recheio={recheio1} onTrocar={() => setRecheio1(null)} />
            ) : (
              <BotoesCamada
                onEscolherTradicional={() => setTelaRecheio({ camada: 1, categoria: 'tradicional' })}
                onEscolherEspecial={() => setTelaRecheio({ camada: 1, categoria: 'especial' })}
              />
            )}
          </div>

          {/* Camada 2 — aparece após qualquer camada estar preenchida */}
          <AnimatePresence>
            {mostrarCamada2 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4">
                  <p className="font-inter text-xs opacity-40 mb-2 text-center" style={{ color: '#F5ECD7' }}>
                    2ª camada
                  </p>
                  {recheio2 ? (
                    <ChipRecheio recheio={recheio2} onTrocar={() => setRecheio2(null)} />
                  ) : (
                    <BotoesCamada
                      onEscolherTradicional={() => setTelaRecheio({ camada: 2, categoria: 'tradicional' })}
                      onEscolherEspecial={() => setTelaRecheio({ camada: 2, categoria: 'especial' })}
                    />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Data de retirada ── */}
        <motion.div {...fadeUp(0.38)} className="mb-6">
          <TituloSecao>Data de retirada</TituloSecao>
          <div className="flex gap-3">
            <input
              type="number" min="1" max="31" value={dia}
              onChange={e => setDia(e.target.value)}
              placeholder="Dia"
              className="flex-1 rounded-xl px-4 py-3 font-inter text-base outline-none"
              style={{ background: 'rgba(92,42,24,0.5)', border: '1px solid rgba(212,148,58,0.3)', color: '#FDF6EC' }}
            />
            <select
              value={mes} onChange={e => setMes(e.target.value)}
              className="flex-2 rounded-xl px-4 py-3 font-inter text-sm outline-none appearance-none"
              style={{ background: 'rgba(92,42,24,0.5)', border: '1px solid rgba(212,148,58,0.3)', color: mes ? '#FDF6EC' : 'rgba(245,236,215,0.4)', flex: 2 }}
            >
              <option value="" disabled>Mês</option>
              {config.meses.map(m => (
                <option key={m} value={m} style={{ background: '#3D1A10', color: '#FDF6EC' }}>{m}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* ── Aviso de retirada ── */}
        <motion.div {...fadeUp(0.44)}
          className="p-4 rounded-xl text-center mb-6"
          style={{ background: '#D4943A' }}
        >
          <p className="font-inter text-base font-bold" style={{ color: '#1A0804' }}>
            📍 Não realizamos entrega!
          </p>
          <p className="font-inter text-sm mt-1" style={{ color: '#2A0F08' }}>
            Retire com carinho em: Estrada das Agulhas Negras, Campo Grande - RJ
          </p>
        </motion.div>

        {/* ── Botão WhatsApp — 4 estados progressivos ── */}
        <motion.button
          {...fadeUp(0.5)}
          whileTap={{ scale: 0.97 }}
          onClick={handleWhatsApp}
          disabled={!podeFinalizar}
          className="btn-whatsapp w-full py-5 rounded-2xl text-base font-semibold flex items-center justify-center gap-3 disabled:opacity-40"
          style={{ cursor: podeFinalizar ? 'pointer' : 'not-allowed' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.522 5.845L.057 23.885a.5.5 0 0 0 .606.63l6.102-1.6A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.65-.5-5.18-1.375l-.37-.22-3.84 1.006 1.022-3.728-.24-.383A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
          </svg>
          {podeFinalizar
            ? 'Solicitar Orçamento no WhatsApp'
            : !tipoSelecionado
              ? 'Escolha o tipo de fatia'
              : !massa
                ? 'Escolha a massa'
                : !recheio1
                  ? 'Escolha o recheio da 1ª camada'
                  : 'Escolha o recheio da 2ª camada'}
        </motion.button>
      </div>

      {/* ── Picker de massa (full-screen overlay) ── */}
      <PickerMassa
        aberto={telaPickerMassa}
        onSelecionar={(m) => { setMassa(m); setTelaPickerMassa(false) }}
        onVoltar={() => setTelaPickerMassa(false)}
      />

      {/* ── Picker de recheio (full-screen overlay) ── */}
      <PickerRecheio
        aberto={telaRecheio !== null}
        categoria={telaRecheio?.categoria ?? null}
        onSelecionar={handleSelecionarRecheio}
        onVoltar={() => setTelaRecheio(null)}
      />

      {/* ── Popup de upgrade (recheio especial com tipo tradicional) ── */}
      <ModalUpgradeEspecial
        aberto={upgradePopup}
        onConfirmar={handleUpgradeConfirmar}
        onTrocar={handleUpgradeTrocar}
      />
    </>
  )
}
