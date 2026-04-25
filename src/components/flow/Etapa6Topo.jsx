import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModalBase from '../ModalBase'

const opcoes = [
  {
    id: true,
    emoji: '🌸',
    titulo: 'Sim, quero topo personalizado',
    descricao: 'Personalizamos com flores, personagens, frutas, docinhos e muito mais.',
    detalhe: 'Valor a combinar diretamente com a Amanda conforme sua inspiração.',
    destaque: true,
  },
  {
    id: false,
    emoji: '🎂',
    titulo: 'Não quero topo decorativo',
    descricao: 'O bolo ficará lindo com a cobertura caprichada.',
    detalhe: null,
    destaque: false,
  },
]

// ── Selo Dourado ──────────────────────────────────────────────────────────────
function SeloCheckmark() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center"
      style={{ background: '#D4943A', boxShadow: '0 0 10px rgba(212,148,58,0.5)' }}
    >
      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </motion.div>
  )
}

export default function Etapa6Topo({
  aberto,
  topoAtual,
  voltandoDoResumo,
  onSelecionar,
  onVoltar,
}) {
  // topoAtual pode ser null, true ou false — null = não selecionado ainda
  const [selecionado, setSelecionado] = useState(null)  // null = sem seleção

  useEffect(() => {
    if (aberto) {
      // topoAtual pode ser false (válido), então checamos undefined/null explicitamente
      setSelecionado(topoAtual !== undefined && topoAtual !== null ? topoAtual : null)
    }
  }, [aberto])

  // podeProsseguir: selecionado é boolean (true ou false), não null
  const podeProsseguir = selecionado !== null

  return (
    <ModalBase
      aberto={aberto}
      titulo="Topo decorativo?"
      subtitulo="Um toque especial para o seu bolo"
      onVoltar={onVoltar}
      labelVoltar="← 2ª camada"
      onProximo={() => onSelecionar(selecionado)}
      podeProsseguir={podeProsseguir}
      voltandoDoResumo={voltandoDoResumo}
    >
      <div className="flex flex-col gap-4">
        {opcoes.map((opcao, i) => {
          const isSelected = selecionado === opcao.id
          return (
            <motion.button
              key={String(opcao.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelecionado(opcao.id)}
              className={`selection-card w-full rounded-2xl p-6 text-center relative ${isSelected ? 'selected' : ''}`}
            >
              {isSelected && <SeloCheckmark />}

              <div className="flex flex-col items-center gap-3">
                <span className="text-4xl">{opcao.emoji}</span>
                <div>
                  <h3 className="font-playfair font-semibold text-lg text-mothe-cream-light mb-2">
                    {opcao.titulo}
                  </h3>
                  <p className="font-inter text-base opacity-70 text-mothe-cream leading-relaxed">
                    {opcao.descricao}
                  </p>
                  {opcao.detalhe && (
                    <p className="font-inter text-sm mt-3"
                       style={{ color: '#E8B96A', opacity: 0.85 }}>
                      {opcao.detalhe}
                    </p>
                  )}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </ModalBase>
  )
}
