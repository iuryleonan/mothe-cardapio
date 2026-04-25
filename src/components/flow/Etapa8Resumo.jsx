import { motion } from 'framer-motion'
import { usePedido } from '../../context/PedidoContext'
import config from '../../data/config.json'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function gerarMensagemWhatsApp(state, total, entrada, saldo) {
  const cobertura = state.tipoCobertura === 'chantininho' ? 'Chantininho' : 'Acetato'
  const topoTexto = state.topo ? 'Personalizado (valor a combinar)' : 'Sem topo decorativo'
  const dataTexto = `${state.dataRetirada.dia} de ${state.dataRetirada.mes}`

  const linha = '〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️'

  const msg = `Olá, Amanda! 🍰 Gostaria de solicitar um orçamento

${linha}
🎂 Bolo ${state.tamanho.fatias} Fatias • ${state.tamanho.diametro}
✨ Cobertura: ${cobertura}
🌾 Massa: ${state.massa.nome}
🍫 1ª Camada: ${state.recheio1.nome}
🍫 2ª Camada: ${state.recheio2.nome}
🌸 Topo: ${topoTexto}
📅 Data: ${dataTexto}
${linha}

💰 Total: ${formatarPreco(total)}
✅ Entrada (50%): ${formatarPreco(entrada)}
✅ Saldo na retirada: ${formatarPreco(saldo)}

📍 Retirada no local`

  return msg
}

// ─── Linha de item do resumo ──────────────────────────────────────────────────
// onEditar é opcional — sem ele, a linha é só leitura (sem botão Editar)
function LinhaResumo({ label, valor, onEditar, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center justify-between py-3"
      style={{ borderBottom: '1px solid rgba(212,148,58,0.1)' }}
    >
      <div className="flex-1 min-w-0">
        <p className="font-inter text-sm opacity-50 mb-0.5" style={{ color: '#F5ECD7' }}>
          {label}
        </p>
        <p className="font-inter text-base font-medium text-mothe-cream-light truncate">
          {valor}
        </p>
      </div>
      {onEditar && (
        <button
          onClick={onEditar}
          className="ml-3 flex-shrink-0 px-3 py-1.5 rounded-lg font-inter text-sm font-medium"
          style={{
            background: 'rgba(212,148,58,0.12)',
            border: '1px solid rgba(212,148,58,0.25)',
            color: '#E8B96A',
            minHeight: 40,
          }}
        >
          Editar
        </button>
      )}
    </motion.div>
  )
}

// ─── Etapa 8 – Resumo ─────────────────────────────────────────────────────────
export default function Etapa8Resumo({ visivel, onEditarEtapa, onVoltar }) {
  const { state, calcularPreco, calcularEntrada, calcularSaldo } = usePedido()

  if (!visivel) return null

  const total   = calcularPreco()
  const entrada = calcularEntrada()
  const saldo   = calcularSaldo()

  const handleWhatsApp = () => {
    const msg = gerarMensagemWhatsApp(state, total, entrada, saldo)
    const url = `https://wa.me/${config.whatsapp.numero}?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
  }

  const cobertura = state.tipoCobertura === 'chantininho' ? 'Chantininho' : 'Acetato'

  // Nota explicativa de precificação especial
  const r1Esp = state.recheio1?.categoria === 'especial'
  const r2Esp = state.recheio2?.categoria === 'especial'
  const notaEspecial = (() => {
    if (r1Esp && r2Esp)
      return 'Ambas as camadas possuem recheios especiais ✨'
    if (r1Esp)
      return `1ª camada "${state.recheio1?.nome}" é um recheio especial ✨`
    if (r2Esp)
      return `2ª camada "${state.recheio2?.nome}" é um recheio especial ✨`
    return null
  })()

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen flex flex-col px-5 pt-6 pb-10"
    >
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onVoltar}
          className="flex items-center gap-2 mb-4 font-inter text-sm"
          style={{ color: '#D4943A', background: 'none', border: 'none', padding: 0, cursor: 'pointer', minHeight: 44 }}
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
               stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </button>

        <h1 className="font-playfair font-semibold text-2xl text-mothe-cream-light mb-1 text-center">
          Resumo do Pedido
        </h1>
        <p className="font-cormorant italic text-base opacity-70 text-center"
           style={{ color: '#E8B96A' }}>
          Confira e edite antes de enviar
        </p>
      </div>

      {/* Linha dourada */}
      <div className="gold-divider w-full mb-6" />

      {/* Itens */}
      <div className="rounded-2xl p-1 mb-6"
           style={{ background: 'rgba(92,42,24,0.3)', border: '1px solid rgba(212,148,58,0.15)' }}>
        <div className="px-4">
          <LinhaResumo label="Cobertura" valor={cobertura}
            onEditar={() => onEditarEtapa(0)} delay={0.05} />
          <LinhaResumo label="Tamanho" valor={`${state.tamanho?.diametro} • ${state.tamanho?.fatias} fatias`}
            onEditar={() => onEditarEtapa(2)} delay={0.1} />
          <LinhaResumo label="Massa" valor={state.massa?.nome}
            onEditar={() => onEditarEtapa(1)} delay={0.15} />
          {/* Tipo de recheio — somente leitura, sem botão Editar */}
          <LinhaResumo
            label="Tipo de Recheio"
            valor={state.tipoRecheio === 'especial' ? '✨ Especial' : 'Tradicional'}
            delay={0.18}
          />
          <LinhaResumo
            label={`1ª Camada${state.recheio1?.categoria === 'especial' ? ' ✨' : ''}`}
            valor={state.recheio1?.nome ?? '—'}
            onEditar={() => onEditarEtapa(4)} delay={0.2} />
          <LinhaResumo
            label={`2ª Camada${state.recheio2?.categoria === 'especial' ? ' ✨' : ''}`}
            valor={state.recheio2?.nome ?? '—'}
            onEditar={() => onEditarEtapa(5)} delay={0.25} />
          <LinhaResumo label="Topo Decorativo"
            valor={state.topo ? '🌸 Personalizado (a combinar)' : 'Sem topo'}
            onEditar={() => onEditarEtapa(6)} delay={0.3} />
          <LinhaResumo label="Data de Retirada"
            valor={`${state.dataRetirada.dia} de ${state.dataRetirada.mes}`}
            onEditar={() => onEditarEtapa(7)} delay={0.35} />
        </div>
      </div>

      {/* Totais */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="rounded-2xl p-5 mb-6"
        style={{
          background: 'linear-gradient(135deg, rgba(212,148,58,0.12) 0%, rgba(92,42,24,0.5) 100%)',
          border: '1px solid rgba(212,148,58,0.3)',
        }}
      >
        <div className="flex justify-between items-center mb-2">
          <span className="font-inter text-sm opacity-70" style={{ color: '#F5ECD7' }}>Total</span>
          <span className="preco-destaque text-2xl">{formatarPreco(total)}</span>
        </div>

        {/* Nota explicativa quando há recheio especial */}
        {notaEspecial && (
          <p className="font-inter text-sm mb-3 leading-relaxed"
             style={{ color: '#E8B96A', opacity: 0.8 }}>
            {notaEspecial}
          </p>
        )}

        <div className="gold-divider w-full mb-3" />
        <div className="flex justify-between items-center mb-2">
          <span className="font-inter text-sm opacity-70" style={{ color: '#F5ECD7' }}>✅ Entrada (50%)</span>
          <span className="font-playfair font-semibold text-base text-mothe-cream-light">
            {formatarPreco(entrada)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-inter text-sm opacity-70" style={{ color: '#F5ECD7' }}>✅ Saldo na retirada</span>
          <span className="font-playfair font-semibold text-base text-mothe-cream-light">
            {formatarPreco(saldo)}
          </span>
        </div>

        <div className="mt-3 pt-3"
             style={{ borderTop: '1px solid rgba(212,148,58,0.15)' }}>
          <p className="font-inter text-sm opacity-50 text-center" style={{ color: '#F5ECD7' }}>
            💡 Pagamento via PIX • Pedido confirmado após entrada
          </p>
        </div>
      </motion.div>

      {/* Aviso topo */}
      {state.topo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl p-3 mb-5 flex items-center gap-2"
          style={{ background: 'rgba(212,148,58,0.08)', border: '1px solid rgba(212,148,58,0.2)' }}
        >
          <span>🌸</span>
          <p className="font-inter text-sm opacity-75" style={{ color: '#F5ECD7' }}>
            Valor do topo decorativo a combinar conforme sua inspiração
          </p>
        </motion.div>
      )}

      {/* Botão WhatsApp */}
      <motion.button
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        whileTap={{ scale: 0.97 }}
        onClick={handleWhatsApp}
        className="btn-whatsapp w-full py-5 rounded-2xl text-base font-semibold flex items-center justify-center gap-3"
      >
        {/* WhatsApp SVG */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.522 5.845L.057 23.885a.5.5 0 0 0 .606.63l6.102-1.6A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.65-.5-5.18-1.375l-.37-.22-3.84 1.006 1.022-3.728-.24-.383A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
        Solicitar Orçamento no WhatsApp
      </motion.button>

      {/* Aviso ingredientes premium */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-4 text-center font-inter text-xs opacity-40"
        style={{ color: '#F5ECD7' }}
      >
        Usamos Nutella® original, chocolate nobre e ingredientes selecionados
      </motion.p>
    </motion.div>
  )
}
