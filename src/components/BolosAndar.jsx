import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePedido } from '../context/PedidoContext'
import PickerRecheio from './PickerRecheio'
import PickerMassa from './PickerMassa'
import ModalUpgradeEspecial from './ModalUpgradeEspecial'
import andarData from '../data/andar.json'
import config from '../data/config.json'

// Verifica combinação mista (1 tradicional + 1 especial)
function eMisto(r1, r2) {
  if (!r1 || !r2) return false
  return r1.categoria !== r2.categoria
}

function formatarPreco(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function gerarMensagemAndar(fatias, tipoFinal, massa, recheio1, recheio2, total, entrada, saldo, data) {
  const linha = '〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️'
  const tipoLabel = tipoFinal === 'especial' ? 'Especial' : 'Tradicional'
  const dataTexto = data.dia && data.mes ? `${data.dia} de ${data.mes}` : 'A confirmar'
  const camada2Linha = recheio2 ? `🍰 2ª camada: ${recheio2.nome}\n` : ''
  return `Olá, Amanda! 👑 Gostaria de solicitar um orçamento para Bolo de Andar

${linha}
👑 Bolo de Andar • ${fatias} fatias
🎂 Massa: ${massa.nome}
🎂 Tipo: ${tipoLabel}
🍰 1ª camada: ${recheio1.nome}
${camada2Linha}📅 Data: ${dataTexto}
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

// ── Chip de recheio selecionado ────────────────────────────────────────────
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
        <span className="font-inter text-xs px-1.5 py-0.5 rounded-full"
              style={{ background: 'rgba(232,185,106,0.15)', color: '#E8B96A', border: '1px solid rgba(232,185,106,0.3)' }}>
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

// ── Título de seção decorativo ────────────────────────────────────────────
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

// ── Botão de seleção de camada ─────────────────────────────────────────────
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

// ── Chip de massa selecionada ──────────────────────────────────────────────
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
        style={{ width: 28, height: 28, objectFit: 'contain', mixBlendMode: 'lighten', display: 'block' }}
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

// ─── Componente principal ──────────────────────────────────────────────────
export default function BolosAndar() {
  const { dispatch } = usePedido()

  // ── Massa ──
  const [massa, setMassa]               = useState(null)
  const [telaPickerMassa, setTelaPickerMassa] = useState(false)

  // ── 2 camadas de recheio ──
  const [recheio1, setRecheio1] = useState(null)
  const [recheio2, setRecheio2] = useState(null)
  // telaRecheio: { camada: 1|2, categoria: 'tradicional'|'especial' } | null
  const [telaRecheio, setTelaRecheio] = useState(null)
  const [upgradePopup, setUpgradePopup] = useState(false)

  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null)
  const [dia, setDia] = useState('')
  const [mes, setMes] = useState('')

  // ── Regra de negócio: 1 especial em qualquer camada → preço especial ──
  const tipoFinal = (recheio1?.categoria === 'especial' || recheio2?.categoria === 'especial')
    ? 'especial'
    : 'tradicional'

  // Preço que aparece nos cards (preview enquanto não há seleção = tradicional)
  const tipoPreview = recheio1 ? tipoFinal : 'tradicional'

  const total   = opcaoSelecionada && recheio1 && recheio2 ? opcaoSelecionada.precos[tipoFinal] : 0
  const entrada = Math.round(total / 2)
  const saldo   = total - entrada

  const podeFinalizar = !!massa && !!recheio1 && !!recheio2 && !!opcaoSelecionada

  // Camada 2 permanece visível enquanto qualquer camada estiver preenchida
  // (evita que a 2ª desapareça ao trocar a 1ª)
  const mostrarCamada2 = recheio1 !== null || recheio2 !== null

  // ── Seleção no picker ──
  const handleSelecionarRecheio = (recheio) => {
    const camada = telaRecheio?.camada
    const novoR1 = camada === 1 ? recheio : recheio1
    const novoR2 = camada === 2 ? recheio : recheio2

    if (camada === 1) setRecheio1(recheio)
    else if (camada === 2) setRecheio2(recheio)
    setTelaRecheio(null)

    // Exibe popup apenas para combinação mista
    if (eMisto(novoR1, novoR2)) {
      setUpgradePopup(true)
    }
  }

  const handleWhatsApp = () => {
    if (!podeFinalizar) return
    const msg = gerarMensagemAndar(
      opcaoSelecionada.fatias,
      tipoFinal,
      massa,
      recheio1,
      recheio2,
      total, entrada, saldo,
      { dia, mes }
    )
    window.open(`https://wa.me/${config.whatsapp.numero}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  // ── Popup upgrade: confirmar — mantém seleções, continua normalmente ──
  const handleUpgradeConfirmar = () => setUpgradePopup(false)

  // ── Popup upgrade: trocar — limpa ambas as camadas ──
  const handleUpgradeTrocar = () => {
    setUpgradePopup(false)
    setRecheio1(null)
    setRecheio2(null)
  }

  // ── Indicador do tipo ativo no topo ──
  const tipoAtivo = recheio1 ? tipoFinal : null

  return (
    <>
      <div className="min-h-screen px-5 pt-6 pb-12"
           style={{ background: 'radial-gradient(ellipse at top, #5C2A18 0%, #2A0F08 100%)' }}>

        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-6">
          <button
            onClick={() => dispatch({ type: 'IR_PARA_TELA', tela: 'hero' })}
            className="flex items-center gap-2 mb-5 font-inter text-sm"
            style={{ color: '#D4943A', background: 'none', border: 'none', padding: 0, cursor: 'pointer', minHeight: 44 }}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Voltar ao início
          </button>

          <div className="flex items-center justify-center gap-3 mb-2">
            <img
              src="/bolo-andar.png"
              alt="Bolo de Andar"
              style={{ width: 36, height: 36, objectFit: 'contain', mixBlendMode: 'lighten', display: 'block' }}
            />
            <h1 className="font-playfair font-semibold text-2xl text-mothe-cream-light">Bolo de Andar</h1>
          </div>
          <p className="font-cormorant italic text-lg opacity-80 text-center" style={{ color: '#E8B96A' }}>
            "Porque celebrar a vida merece o melhor"
          </p>
        </motion.div>

        <div className="gold-divider w-full mb-6" />

        {/* ── Escolha da Massa ── */}
        <motion.div {...fadeUp(0.08)} className="mb-6">
          <TituloSecao>Escolha a massa</TituloSecao>

          {massa ? (
            <ChipMassa massa={massa} onTrocar={() => setTelaPickerMassa(true)} />
          ) : (
            <button
              onClick={() => setTelaPickerMassa(true)}
              className="selection-card w-full rounded-xl py-3 px-4 flex items-center justify-between"
            >
              <span className="font-inter text-sm" style={{ color: 'rgba(245,236,215,0.5)' }}>
                Toque para escolher a massa
              </span>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" strokeWidth={2} style={{ color: '#D4943A', opacity: 0.5 }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </motion.div>

        {/* ── Tipo de Recheio — indicador + seleção de camadas ── */}
        <motion.div {...fadeUp(0.1)} className="mb-6">
          {/* Instrução */}
          <p className="font-inter text-xs mb-3 leading-relaxed text-center"
             style={{ color: 'rgba(245,236,215,0.55)' }}>
            Selecione duas camadas de recheio abaixo. Caso uma delas seja Especial, o valor do bolo será atualizado automaticamente.
          </p>

          <TituloSecao>Tipo de recheio</TituloSecao>
          {/* Pill de tipo ativo — só aparece após recheio1 escolhido */}
          {tipoAtivo && (
            <div className="flex justify-end mb-3 -mt-1">
              <motion.span
                key={tipoAtivo}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-inter text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{
                  background: tipoAtivo === 'especial'
                    ? 'linear-gradient(135deg, #D4943A, #E8B96A)'
                    : 'rgba(212,148,58,0.2)',
                  color: tipoAtivo === 'especial' ? '#2A0F08' : '#E8B96A',
                }}
              >
                {tipoAtivo === 'especial' ? '✨ Especial' : 'Tradicional'}
              </motion.span>
            </div>
          )}

          {/* ── Camada 1 ── */}
          <div className="mb-1">
            <p className="font-inter text-xs opacity-40 mb-2 text-center" style={{ color: '#F5ECD7' }}>
              1ª camada
            </p>
            {recheio1 ? (
              <ChipRecheio
                recheio={recheio1}
                onTrocar={() => setRecheio1(null)}
              />
            ) : (
              <BotoesCamada
                onEscolherTradicional={() => setTelaRecheio({ camada: 1, categoria: 'tradicional' })}
                onEscolherEspecial={() => setTelaRecheio({ camada: 1, categoria: 'especial' })}
              />
            )}
          </div>

          {/* ── Camada 2 — aparece após qualquer camada ter sido escolhida ── */}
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
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-inter text-xs opacity-40 text-center" style={{ color: '#F5ECD7' }}>
                      2ª camada
                    </p>
                  </div>

                  {recheio2 ? (
                    <ChipRecheio
                      recheio={recheio2}
                      onTrocar={() => setRecheio2(null)}
                    />
                  ) : (
                    <BotoesCamada
                      onEscolherTradicional={() => setTelaRecheio({ camada: 2, categoria: 'tradicional' })}
                      onEscolherEspecial={() => setTelaRecheio({ camada: 2, categoria: 'especial' })}
                    />
                  )}

                  {/* Aviso auto-upgrade */}
                  {recheio2?.categoria === 'especial' && recheio1?.categoria !== 'especial' && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-inter text-xs mt-2 text-center"
                      style={{ color: '#E8B96A', opacity: 0.8 }}
                    >
                      ✨ Preço atualizado para Especial pela 2ª camada
                    </motion.p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Tabela de tamanhos ── */}
        <motion.div {...fadeUp(0.18)} className="mb-6">
          <TituloSecao>Escolha o tamanho</TituloSecao>

          <div className="flex flex-col gap-3">
            {andarData.map((opcao, i) => (
              <motion.button
                key={opcao.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.22 + i * 0.07, duration: 0.4 }}
                onClick={() => setOpcaoSelecionada(opcao)}
                className={`selection-card rounded-2xl p-4 flex items-center gap-4 text-left ${opcaoSelecionada?.id === opcao.id ? 'selected' : ''}`}
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                     style={{ background: 'rgba(212,148,58,0.1)', border: '1px solid rgba(212,148,58,0.25)' }}>
                  <img
                    src="/bolo-andar.png"
                    alt="Bolo de Andar"
                    style={{ width: 44, height: 44, objectFit: 'contain', mixBlendMode: 'lighten', display: 'block' }}
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-playfair font-semibold text-base text-mothe-cream-light">
                      {opcao.fatias} fatias
                    </h3>
                    {/* Preço reativo: muda instantaneamente com tipoPreview */}
                    <motion.span
                      key={`${opcao.id}-${tipoPreview}`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="preco-destaque text-xl"
                    >
                      {formatarPreco(opcao.precos[tipoPreview])}
                    </motion.span>
                  </div>
                  <p className="font-inter text-xs opacity-60 mt-0.5" style={{ color: '#F5ECD7' }}>
                    {opcao.descricao}
                  </p>
                  {/* Preço alternativo como referência */}
                  <p className="font-inter text-xs mt-1" style={{ color: 'rgba(245,236,215,0.38)' }}>
                    {tipoPreview === 'tradicional'
                      ? `✨ Especial: ${formatarPreco(opcao.precos.especial)}`
                      : `Tradicional: ${formatarPreco(opcao.precos.tradicional)}`}
                  </p>
                </div>

                {opcaoSelecionada?.id === opcao.id && (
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
            ))}
          </div>
        </motion.div>

        {/* ── Data de retirada ── */}
        <motion.div {...fadeUp(0.4)} className="mb-6">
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

        {/* ── Total ── */}
        {podeFinalizar && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl p-5 mb-6"
            style={{ background: 'linear-gradient(135deg, rgba(212,148,58,0.12), rgba(92,42,24,0.5))', border: '1px solid rgba(212,148,58,0.3)' }}
          >
            <div className="flex justify-between items-center mb-3">
              <span className="font-inter text-sm opacity-70" style={{ color: '#F5ECD7' }}>Total</span>
              <span className="preco-destaque text-2xl">{formatarPreco(total)}</span>
            </div>
            <div className="gold-divider w-full mb-3" />
            <div className="flex justify-between mb-2">
              <span className="font-inter text-sm opacity-60" style={{ color: '#F5ECD7' }}>✅ Entrada (50%)</span>
              <span className="font-playfair font-semibold text-mothe-cream-light">{formatarPreco(entrada)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-inter text-sm opacity-60" style={{ color: '#F5ECD7' }}>✅ Saldo na retirada</span>
              <span className="font-playfair font-semibold text-mothe-cream-light">{formatarPreco(saldo)}</span>
            </div>
          </motion.div>
        )}

        {/* ── Aviso de retirada ── */}
        <motion.div {...fadeUp(0.5)}
          className="p-4 rounded-xl text-center mb-6"
          style={{ background: '#D4943A' }}
        >
          <p className="font-inter text-sm font-bold" style={{ color: '#1A0804' }}>
            📍 Retirada no local — sem entrega
          </p>
          <p className="font-inter text-xs mt-1" style={{ color: '#2A0F08' }}>
            Detalhes do bolo de andar combinados via WhatsApp
          </p>
        </motion.div>

        {/* ── Botão WhatsApp ── */}
        <motion.button
          {...fadeUp(0.55)}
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
            ? 'Solicitar via WhatsApp'
            : !massa
              ? 'Escolha a massa'
              : !recheio1
                ? 'Escolha o recheio da 1ª camada'
                : !recheio2
                  ? 'Escolha o recheio da 2ª camada'
                  : 'Selecione um tamanho'}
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

      {/* ── Popup de upgrade (misto: 1 trad + 1 especial) ── */}
      <ModalUpgradeEspecial
        aberto={upgradePopup}
        onConfirmar={handleUpgradeConfirmar}
        onTrocar={handleUpgradeTrocar}
      />
    </>
  )
}
