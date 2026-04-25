import { motion } from 'framer-motion'
import ModalBase from './ModalBase'
import massas from '../data/massas.json'

export default function PickerMassa({ aberto, onSelecionar, onVoltar }) {
  return (
    <ModalBase
      aberto={aberto}
      titulo="Qual será a massa?"
      subtitulo="Escolha a base do seu bolo"
      onVoltar={onVoltar}
      labelVoltar="← Voltar"
    >
      <div className="flex flex-col gap-4">
        {massas.map((massa, i) => (
          <motion.button
            key={massa.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelecionar(massa)}
            className="selection-card w-full rounded-2xl p-6 flex items-center gap-5 text-left"
          >
            {/* Foto da massa */}
            <div className="flex-shrink-0" style={{ width: 80, height: 80 }}>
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

            <div className="flex-1">
              <h3 className="font-playfair font-semibold text-lg text-mothe-cream-light">
                {massa.nome}
              </h3>
              <p className="font-inter text-sm text-mothe-cream opacity-70 mt-1 leading-relaxed">
                {massa.descricao}
              </p>
            </div>

            <svg className="w-5 h-5 opacity-40 flex-shrink-0" style={{ color: '#D4943A' }}
                 fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        ))}
      </div>
    </ModalBase>
  )
}
