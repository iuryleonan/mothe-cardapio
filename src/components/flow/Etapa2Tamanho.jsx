import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModalBase from '../ModalBase'
import { usePedido } from '../../context/PedidoContext'
import tamanhos from '../../data/tamanhos.json'
import config from '../../data/config.json'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

// ── Selo Dourado ──────────────────────────────────────────────────────────────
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

export default function Etapa2Tamanho({
  aberto,
  tipoRecheio,
  tamanhoAtual,
  voltandoDoResumo,
  onSelecionar,
  onVoltar,
}) {
  const { state } = usePedido()
  const desconto = state.tipoCobertura === 'acetato' ? config.descontoAcetato : 0
  const aj = (preco) => preco - desconto

  const [selecionado, setSelecionado] = useState(null)

  useEffect(() => {
    if (aberto) setSelecionado(tamanhoAtual ?? null)
  }, [aberto])

  return (
    <ModalBase
      aberto={aberto}
      titulo="Qual o tamanho?"
      subtitulo="Escolha o tamanho ideal para a sua festa"
      onVoltar={onVoltar}
      labelVoltar="← Massa"
      onProximo={() => onSelecionar(selecionado)}
      podeProsseguir={!!selecionado}
      voltandoDoResumo={voltandoDoResumo}
    >
      {/* Imagem de referência dos tamanhos */}
      <div className="rounded-2xl overflow-hidden mb-5"
           style={{ border: '1px solid rgba(212,148,58,0.2)' }}>
        <img
          src="/tamanhos-referencia.png"
          alt="Referência visual dos tamanhos de bolo 15cm, 20cm e 25cm"
          className="w-full block"
        />
      </div>

      <div className="flex flex-col gap-3">
        {tamanhos.map((tam, i) => {
          const isSelected = selecionado?.id === tam.id
          return (
            <motion.button
              key={tam.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelecionado(tam)}
              className={`selection-card w-full rounded-2xl py-4 px-4 flex items-center gap-3 text-left ${isSelected ? 'selected' : ''}`}
            >
              {/* Círculo representando o tamanho */}
              <div
                className="flex-shrink-0 rounded-full flex flex-col items-center justify-center"
                style={{
                  width: 56 + i * 8,
                  height: 56 + i * 8,
                  background: isSelected ? 'rgba(212,148,58,0.18)' : 'rgba(212,148,58,0.1)',
                  border: `2px solid ${isSelected ? '#D4943A' : 'rgba(212,148,58,0.35)'}`,
                  minWidth: 56,
                  transition: 'all 0.25s',
                }}
              >
                <span className="font-playfair font-bold text-mothe-gold-light"
                      style={{ fontSize: 12 - i }}>
                  {tam.diametro}
                </span>
              </div>

              {/* Texto */}
              <div className="flex flex-col justify-center min-w-0 flex-1">
                <h3 className="font-playfair font-semibold text-lg text-mothe-cream-light leading-tight">
                  {tam.fatias} fatias
                </h3>
                <p className="font-inter mt-0.5 leading-snug"
                   style={{ color: '#A9A9A9', fontSize: 13 }}>
                  {tam.descricao}
                </p>
              </div>

              {/* Preços */}
              <div className="flex flex-col items-end gap-2.5 flex-shrink-0">

                {/* Recheios Tradicionais — dominante */}
                <div className="flex flex-col items-end">
                  <span className="font-inter leading-none mb-0.5"
                        style={{ color: 'rgba(245,236,215,0.6)', fontSize: 10, fontWeight: 400 }}>
                    Recheios Tradicionais
                  </span>
                  <span className="font-inter font-bold leading-tight"
                        style={{ color: '#FDF6EC', fontSize: 18 }}>
                    {formatarPreco(aj(tam.precos.tradicional))}
                  </span>
                </div>

                {/* Divisor */}
                <div style={{ width: 48, height: 1, background: 'rgba(212,148,58,0.25)' }} />

                {/* Recheios Especiais — destaque premium */}
                <div className="flex flex-col items-end">
                  <span className="font-inter font-medium leading-none mb-1"
                        style={{ color: '#E8B96A', fontSize: 10 }}>
                    ✨ Recheios Especiais
                  </span>
                  <span
                    className="font-inter font-semibold leading-tight px-2 py-0.5 rounded-lg"
                    style={{
                      fontSize: 15,
                      color: '#2A0F08',
                      background: 'linear-gradient(135deg, #D4943A, #F5D28E)',
                      boxShadow: '0 0 10px rgba(212,148,58,0.45)',
                    }}>
                    {formatarPreco(aj(tam.precos.especial))}
                  </span>
                </div>

              </div>

              {/* Selo dourado */}
              {isSelected && <SeloCheckmark />}
            </motion.button>
          )
        })}
      </div>

      {/* Aviso de retirada */}
      <div className="mt-5 p-4 rounded-xl text-center"
           style={{ background: '#D4943A' }}>
        <p className="font-inter text-base font-bold" style={{ color: '#1A0804' }}>
          📍 Não realizamos entrega!
        </p>
        <p className="font-inter text-sm mt-1" style={{ color: '#2A0F08' }}>
          Retire com carinho em: Estrada das Agulhas Negras, Campo Grande - RJ
        </p>
      </div>
    </ModalBase>
  )
}
