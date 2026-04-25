import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModalBase from '../ModalBase'
import { usePedido } from '../../context/PedidoContext'
import config from '../../data/config.json'

const tipos = [
  {
    id: 'tradicional',
    titulo: 'Tradicionais',
    descricao: 'Recheios clássicos da confeitaria artesanal',
    emoji: null,
    cor: '#D4943A',
    exemplos: 'Brigadeiro, Beijinho, Doce de Leite, Amendoim…',
  },
  {
    id: 'especial',
    titulo: 'Especiais',
    descricao: 'Combinações premium com ingredientes selecionados',
    emoji: '✨',
    cor: '#E8B96A',
    exemplos: 'Nutella, Oreo, Ninho c/ Morango, Abacaxi c/ Coco…',
    destaque: true,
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

export default function Etapa3TipoRecheio({
  aberto,
  tamanho,
  tipoAtual,
  voltandoDoResumo,
  onSelecionar,
  onVoltar,
}) {
  const { state } = usePedido()
  const desconto = state.tipoCobertura === 'acetato' ? config.descontoAcetato : 0
  const aj = (preco) => preco - desconto

  const [selecionado, setSelecionado] = useState(null)

  useEffect(() => {
    if (aberto) setSelecionado(tipoAtual ?? null)
  }, [aberto])

  return (
    <ModalBase
      aberto={aberto}
      titulo="Tipo de recheio"
      subtitulo="Qual estilo combina com você?"
      onVoltar={onVoltar}
      labelVoltar="← Tamanho"
      onProximo={() => onSelecionar(selecionado)}
      podeProsseguir={!!selecionado}
      voltandoDoResumo={voltandoDoResumo}
    >
      <div className="flex flex-col gap-4">
        {tipos.map((tipo, i) => {
          const isSelected = selecionado === tipo.id
          return (
            <motion.button
              key={tipo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelecionado(tipo.id)}
              className={`selection-card w-full rounded-2xl p-6 text-center relative overflow-hidden ${isSelected ? 'selected' : ''}`}
            >
              {/* Badge Premium (só quando NÃO selecionado) */}
              {tipo.destaque && !isSelected && (
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-xs font-inter font-semibold"
                     style={{ background: 'rgba(212,148,58,0.2)', color: '#E8B96A', border: '1px solid rgba(212,148,58,0.4)' }}>
                  Premium
                </div>
              )}

              {/* Selo dourado quando selecionado */}
              {isSelected && <SeloCheckmark />}

              <div className="flex items-center justify-center gap-4 mb-4">
                {tipo.emoji && <span className="text-3xl">{tipo.emoji}</span>}
                <h3 className="font-playfair font-semibold text-2xl"
                    style={{ color: tipo.cor }}>
                  {tipo.titulo}
                </h3>
              </div>

              <p className="font-inter text-base text-mothe-cream opacity-80 mb-2">
                {tipo.descricao}
              </p>

              <p className="font-inter text-base opacity-50" style={{ color: '#F5ECD7' }}>
                {tipo.exemplos}
              </p>

              {tamanho && (
                <div className="mt-3 pt-3 flex flex-col items-center gap-0.5"
                     style={{ borderTop: '1px solid rgba(212,148,58,0.15)' }}>
                  <span className="font-inter text-xs opacity-50" style={{ color: '#F5ECD7' }}>
                    {tipo.id === 'tradicional' ? 'Recheios Tradicionais' : 'Recheios Especiais'}
                  </span>
                  <span
                    className="font-inter font-bold"
                    style={{
                      fontSize: tipo.id === 'tradicional' ? 22 : 18,
                      color: tipo.id === 'tradicional' ? '#D4AF37' : '#F5ECD7',
                      opacity: tipo.id === 'especial' ? 0.85 : 1,
                    }}
                  >
                    {aj(tamanho.precos[tipo.id]).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="mt-5 p-3 rounded-xl"
           style={{ background: 'rgba(212,148,58,0.07)', border: '1px solid rgba(212,148,58,0.15)' }}>
        <p className="font-inter text-sm opacity-70 text-center" style={{ color: '#F5ECD7' }}>
          💡 Você pode combinar os dois tipos nas 2 camadas
        </p>
      </div>
    </ModalBase>
  )
}
