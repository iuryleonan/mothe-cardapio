import { motion } from 'framer-motion'
import ModalBase from './ModalBase'
import recheiosData from '../data/recheios.json'

const mapeado = {
  tradicional: recheiosData.tradicionais.map(r => ({ ...r, categoria: 'tradicional' })),
  especial:    recheiosData.especiais.map(r => ({ ...r, categoria: 'especial' })),
}

// ── Imagem do recheio com fundo branco removido ───────────────────────────────
function ImagemRecheio({ recheio, size = 48 }) {
  const isEspecial = recheio.categoria === 'especial'

  if (isEspecial) {
    return (
      <div className="relative flex-shrink-0" style={{ width: size + 6, height: size + 6 }}>
        {/* Anel dourado */}
        <div style={{
          width: '100%', height: '100%',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #D4943A 0%, #F5D28E 50%, #D4943A 100%)',
          padding: 2,
          boxShadow: '0 0 10px rgba(212,148,58,0.55)',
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
        {/* Badge ✨ */}
        <span style={{
          position: 'absolute', bottom: -2, right: -2,
          fontSize: 11, lineHeight: 1,
          background: 'linear-gradient(135deg, #D4943A, #F5D28E)',
          borderRadius: '50%',
          width: 16, height: 16,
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

export default function PickerRecheio({ aberto, categoria, onSelecionar, onVoltar }) {
  const isEspecial = categoria === 'especial'
  const lista = mapeado[categoria] ?? []

  return (
    <ModalBase
      aberto={aberto}
      titulo={isEspecial ? 'Recheios Especiais' : 'Recheios Tradicionais'}
      subtitulo={
        isEspecial
          ? 'Combinações premium com ingredientes selecionados'
          : 'Recheios clássicos da confeitaria artesanal'
      }
      onVoltar={onVoltar}
      labelVoltar="← Tipo de recheio"
    >
      <div className="grid grid-cols-2 gap-2">
        {lista.map((recheio, i) => (
          <motion.button
            key={recheio.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelecionar(recheio)}
            className="selection-card rounded-xl p-3 text-left flex flex-col items-center gap-2"
          >
            <ImagemRecheio recheio={recheio} size={48} />
            <span className="font-inter text-xs font-medium leading-tight text-mothe-cream-light text-center">
              {recheio.nome}
            </span>
            {isEspecial && (
              <span className="font-inter text-xs" style={{ color: '#E8B96A', opacity: 0.7 }}>
                Premium
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {/* Aviso */}
      <div className="mt-5 p-3 rounded-xl"
           style={{ background: 'rgba(212,148,58,0.07)', border: '1px solid rgba(212,148,58,0.15)' }}>
        <p className="font-inter text-xs opacity-70 text-center" style={{ color: '#F5ECD7' }}>
          {isEspecial
            ? '✨ Recheios premium com ingredientes de alta qualidade'
            : 'Sabores clássicos que agradam a todos os paladares'}
        </p>
      </div>
    </ModalBase>
  )
}
