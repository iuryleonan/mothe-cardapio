import { motion, AnimatePresence } from 'framer-motion'

/**
 * ModalUpgradeEspecial
 * Exibido somente quando o cliente forma uma combinação mista:
 * 1 recheio Tradicional + 1 recheio Especial.
 * Não aparece quando ambos são Tradicionais nem quando ambos são Especiais.
 */
export default function ModalUpgradeEspecial({ aberto, onConfirmar, onTrocar }) {
  return (
    <AnimatePresence>
      {aberto && (
        <>
          {/* ── Overlay escuro ── */}
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            style={{ background: 'rgba(8,3,1,0.78)' }}
          />

          {/* ── Card (slide-up) ── */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 px-5 pt-7 pb-10 max-w-[480px] mx-auto"
            initial={{ opacity: 0, y: 72 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 56 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'linear-gradient(160deg, #4A1E0E 0%, #2A0F08 100%)',
              borderTop: '1px solid rgba(212,148,58,0.45)',
              borderRadius: '28px 28px 0 0',
              boxShadow: '0 -12px 48px rgba(0,0,0,0.55)',
            }}
          >
            {/* Alça decorativa */}
            <div className="w-10 h-1 rounded-full mx-auto mb-6"
                 style={{ background: 'rgba(212,148,58,0.35)' }} />

            {/* Ícone */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.18, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-4"
              style={{ fontSize: 44, lineHeight: 1 }}
            >
              ✨
            </motion.div>

            {/* Título */}
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.4 }}
              className="font-playfair font-semibold text-2xl text-center mb-3"
              style={{ color: '#FDF6EC' }}
            >
              Ótima escolha!
            </motion.h2>

            {/* Texto informativo */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.4 }}
              className="font-inter text-base text-center leading-relaxed mb-7"
              style={{ color: 'rgba(245,236,215,0.75)' }}
            >
              Essa combinação vai ficar deliciosa.{' '}
              <span style={{ color: '#E8B96A' }}>Apenas um lembrete:</span>{' '}
              como você selecionou um Recheio Especial, o valor do bolo será
              atualizado para a tabela Especial — mesmo que a outra camada
              seja Tradicional.{' '}
              <span style={{ color: 'rgba(245,236,215,0.55)' }}>
                Deseja prosseguir?
              </span>
            </motion.p>

            {/* Linha decorativa */}
            <div className="gold-divider w-full mb-6" />

            {/* Botões */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.4 }}
              className="flex flex-col gap-3"
            >
              <button
                onClick={onConfirmar}
                className="w-full py-4 rounded-2xl font-inter font-semibold text-base"
                style={{
                  background: 'linear-gradient(135deg, #D4943A, #E8B96A)',
                  color: '#1A0804',
                  boxShadow: '0 4px 16px rgba(212,148,58,0.3)',
                }}
              >
                Confirmar e Continuar
              </button>

              <button
                onClick={onTrocar}
                className="w-full py-4 rounded-2xl font-inter font-medium text-base"
                style={{
                  background: 'rgba(245,236,215,0.06)',
                  border: '1px solid rgba(212,148,58,0.3)',
                  color: 'rgba(245,236,215,0.65)',
                }}
              >
                Trocar Recheios
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
