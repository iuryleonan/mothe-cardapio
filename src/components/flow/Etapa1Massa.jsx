import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModalBase from '../ModalBase'
import massas from '../../data/massas.json'

// ── Selo Dourado (idêntico ao modelo de BolosAndar) ───────────────────────────
function SeloCheckmark() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: '#D4943A', boxShadow: '0 0 10px rgba(212,148,58,0.5)' }}
    >
      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </motion.div>
  )
}

export default function Etapa1Massa({
  aberto,
  massaAtual,
  voltandoDoResumo,
  onSelecionar,
  onVoltar,
}) {
  const [selecionado, setSelecionado] = useState(null)

  // Pré-popula ao abrir (modo edição do resumo)
  useEffect(() => {
    if (aberto) setSelecionado(massaAtual ?? null)
  }, [aberto])

  return (
    <ModalBase
      aberto={aberto}
      titulo="Qual será a massa?"
      subtitulo="Escolha a base do seu bolo"
      onVoltar={onVoltar}
      labelVoltar="Voltar ao início"
      onProximo={() => onSelecionar(selecionado)}
      podeProsseguir={!!selecionado}
      voltandoDoResumo={voltandoDoResumo}
    >
      <div className="flex flex-col gap-4">
        {massas.map((massa, i) => {
          const isSelected = selecionado?.id === massa.id
          return (
            <motion.button
              key={massa.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelecionado(massa)}
              className={`selection-card w-full rounded-2xl p-4 flex items-center gap-4 ${isSelected ? 'selected' : ''}`}
            >
              {/* Foto da massa — fundo preto some via mix-blend-mode */}
              <div
                className="flex-shrink-0"
                style={{ width: 80, height: 80 }}
              >
                <img
                  src={massa.imagem}
                  alt={massa.nome}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                    mixBlendMode: 'lighten',
                  }}
                />
              </div>

              {/* Texto */}
              <div className="flex-1 min-w-0">
                <h3 className="font-playfair font-semibold text-base text-mothe-cream-light leading-tight">
                  {massa.nome}
                </h3>
                <p className="font-inter text-sm text-mothe-cream opacity-70 mt-1 leading-relaxed">
                  {massa.descricao}
                </p>
              </div>

              {/* Selo dourado ou seta */}
              {isSelected
                ? <SeloCheckmark />
                : (
                  <svg className="w-5 h-5 opacity-40 flex-shrink-0" style={{ color: '#D4943A' }}
                       fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                )
              }
            </motion.button>
          )
        })}
      </div>
    </ModalBase>
  )
}
