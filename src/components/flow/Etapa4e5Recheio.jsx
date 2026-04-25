import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ModalBase from '../ModalBase'
import recheiosData from '../../data/recheios.json'

// ── Selo Dourado (idêntico ao modelo BolosAndar) ──────────────────────────────
function SeloCheckmark() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
      style={{ background: '#D4943A', boxShadow: '0 0 8px rgba(212,148,58,0.6)' }}
    >
      <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </motion.div>
  )
}

// ── Imagem do recheio com fundo branco removido ───────────────────────────────
function ImagemRecheio({ recheio, size = 52 }) {
  const isEspecial = recheio.categoria === 'especial'

  if (isEspecial) {
    return (
      <div className="relative flex-shrink-0" style={{ width: size + 6, height: size + 6 }}>
        <div style={{
          width: '100%', height: '100%',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #D4943A 0%, #F5D28E 50%, #D4943A 100%)',
          padding: 2,
          boxShadow: '0 0 12px rgba(212,148,58,0.6)',
        }}>
          <div style={{
            width: '100%', height: '100%',
            borderRadius: '50%',
            background: 'rgba(253,246,236,0.95)',
            overflow: 'hidden',
          }}>
            <img
              src={recheio.imagem}
              alt={recheio.nome}
              style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', display: 'block', transform: 'scale(1.55)', transformOrigin: 'center 42%' }}
            />
          </div>
        </div>
        <span style={{
          position: 'absolute', bottom: -2, right: -2,
          fontSize: 12, lineHeight: 1,
          background: 'linear-gradient(135deg, #D4943A, #F5D28E)',
          borderRadius: '50%',
          width: 18, height: 18,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>✨</span>
      </div>
    )
  }

  return (
    <div className="flex-shrink-0" style={{
      width: size, height: size,
      borderRadius: '50%',
      background: 'rgba(253,246,236,0.92)',
      overflow: 'hidden',
    }}>
      <img
        src={recheio.imagem}
        alt={recheio.nome}
        style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', display: 'block', transform: 'scale(1.85)', transformOrigin: 'center 52%' }}
      />
    </div>
  )
}

// ── Grid de recheios ──────────────────────────────────────────────────────────
function GrupoRecheios({ recheios, selecionadoId, onClicar, isEspecial }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {recheios.map((recheio, i) => {
        const isSelected = selecionadoId === recheio.id
        return (
          <motion.button
            key={recheio.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onClicar(recheio)}
            className={`selection-card rounded-xl px-2 py-4 flex flex-col items-center gap-2 text-center relative ${isSelected ? 'selected' : ''}`}
          >
            {/* Selo dourado no card selecionado */}
            {isSelected && <SeloCheckmark />}

            <ImagemRecheio recheio={recheio} size={52} />

            <span className="font-inter text-sm font-medium leading-tight text-mothe-cream-light">
              {recheio.nome}
            </span>

            {!isSelected && isEspecial && (
              <span className="font-inter text-xs font-medium" style={{ color: '#E8B96A', opacity: 0.75 }}>
                Premium
              </span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function Etapa4e5Recheio({
  aberto,
  camada,              // 1 ou 2
  recheioJaEscolhido,  // recheio da 1ª camada (para etapa 5)
  selecionadoAtual,    // pré-popula no modo edição
  voltandoDoResumo,
  onSelecionar,
  onVoltar,
}) {
  const [selecionado, setSelecionado]     = useState(null)
  const [confirmandoId, setConfirmandoId] = useState(null)
  const timeoutRef = useRef(null)

  // Pré-popula e reseta ao abrir/fechar
  useEffect(() => {
    if (aberto) {
      setSelecionado(selecionadoAtual ?? null)
      setConfirmandoId(null)
    } else {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      setConfirmandoId(null)
    }
  }, [aberto])

  const titulo      = camada === 1 ? '1ª camada de recheio' : '2ª camada de recheio'
  const subtitulo   = camada === 1 ? 'Escolha o primeiro sabor' : 'Escolha o segundo sabor'
  const labelVoltar = camada === 1 ? '← Tipo de recheio' : '← 1ª camada'

  const handleClicar = (recheio) => {
    // Camada 2 + mesmo sabor → flash de confirmação breve, depois seleciona
    if (camada === 2 && recheioJaEscolhido?.id === recheio.id && confirmandoId !== recheio.id) {
      setConfirmandoId(recheio.id)
      timeoutRef.current = setTimeout(() => {
        setConfirmandoId(null)
        setSelecionado(recheio)
      }, 700)
      return
    }
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setSelecionado(recheio)
  }

  const tradicionais = recheiosData.tradicionais.map(r => ({ ...r, categoria: 'tradicional' }))
  const especiais    = recheiosData.especiais.map(r => ({ ...r, categoria: 'especial' }))

  return (
    <ModalBase
      aberto={aberto}
      titulo={titulo}
      subtitulo={subtitulo}
      onVoltar={onVoltar}
      labelVoltar={labelVoltar}
      onProximo={() => onSelecionar(selecionado)}
      podeProsseguir={!!selecionado}
      voltandoDoResumo={voltandoDoResumo}
    >
      {/* Dica exclusiva para 2ª camada */}
      <AnimatePresence>
        {camada === 2 && recheioJaEscolhido && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-5 px-4 py-3 rounded-xl flex items-start gap-2"
            style={{ background: 'rgba(212,148,58,0.09)', border: '1px solid rgba(212,148,58,0.2)' }}
          >
            <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>💡</span>
            <p className="font-inter leading-relaxed" style={{ fontSize: 14, color: 'rgba(245,236,215,0.72)' }}>
              Deseja o mesmo sabor em ambas as camadas? Basta selecioná-lo novamente.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flash "mesmo sabor" */}
      <AnimatePresence>
        {confirmandoId && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 py-2 px-4 rounded-xl text-center"
            style={{ background: 'rgba(212,148,58,0.15)', border: '1px solid rgba(212,148,58,0.35)' }}
          >
            <span className="font-inter font-bold text-xs" style={{ color: '#D4943A' }}>
              ✓✓ Mesmo sabor nas duas camadas
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tradicionais */}
      <GrupoRecheios
        recheios={tradicionais}
        selecionadoId={selecionado?.id}
        onClicar={handleClicar}
        isEspecial={false}
      />

      {/* Divisor */}
      <div className="my-4 flex items-center gap-2">
        <div className="gold-divider flex-1" />
        <span className="font-cormorant italic text-sm opacity-60" style={{ color: '#E8B96A' }}>
          especiais
        </span>
        <div className="gold-divider flex-1" />
      </div>

      {/* Especiais */}
      <GrupoRecheios
        recheios={especiais}
        selecionadoId={selecionado?.id}
        onClicar={handleClicar}
        isEspecial={true}
      />

      {/* Aviso upgrade */}
      <div className="mt-4 p-3 rounded-xl"
           style={{ background: 'rgba(212,148,58,0.07)', border: '1px solid rgba(212,148,58,0.15)' }}>
        <p className="font-inter text-sm opacity-70 text-center" style={{ color: '#F5ECD7' }}>
          ✨ Escolher um recheio especial atualiza automaticamente o valor do bolo
        </p>
      </div>
    </ModalBase>
  )
}
