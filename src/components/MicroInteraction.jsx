import { motion, AnimatePresence } from 'framer-motion'

/**
 * Toast de elogio — canto superior direito.
 * Desliza da direita, fica 5 s (barra de progresso visual) e sai.
 * Props:
 *   mensagem  — texto a exibir
 *   visivel   — controla show/hide
 */
export default function MicroInteraction({ mensagem, visivel }) {
  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          key={mensagem}          // força re-mount a cada nova mensagem
          initial={{ opacity: 0, x: 60, scale: 0.88 }}
          animate={{ opacity: 1, x: 0,  scale: 1    }}
          exit={{   opacity: 0, x: 60, scale: 0.88  }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            top: 20,
            right: 16,
            zIndex: 300,
            maxWidth: 270,
            width: 'calc(100vw - 32px)',
            borderRadius: 18,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(92,42,24,0.92) 0%, rgba(42,15,8,0.96) 100%)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid rgba(212,148,58,0.55)',
            boxShadow: [
              '0 0 0 1px rgba(212,148,58,0.12)',
              '0 8px 32px rgba(0,0,0,0.45)',
              '0 0 40px rgba(212,148,58,0.18)',
            ].join(', '),
          }}
        >
          {/* Conteúdo */}
          <div style={{ padding: '14px 16px 10px' }}>

            {/* Linha de ícone + texto */}
            <div className="flex items-start gap-2">
              {/* Ícone pulsante */}
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeInOut' }}
                style={{ fontSize: 20, lineHeight: 1, flexShrink: 0, marginTop: 1 }}
              >
                ✨
              </motion.span>

              <p
                className="font-cormorant italic leading-snug"
                style={{ fontSize: 16, color: '#F5D28E', flex: 1 }}
              >
                {mensagem}
              </p>
            </div>

            {/* Assinatura discreta */}
            <p
              className="font-inter text-right"
              style={{ fontSize: 10, color: 'rgba(212,148,58,0.5)', marginTop: 6, letterSpacing: '0.08em' }}
            >
              Mothé Confeitaria
            </p>
          </div>

          {/* Barra de progresso — drena em 5 s */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 5, ease: 'linear' }}
            style={{
              height: 3,
              background: 'linear-gradient(90deg, #D4943A, #E8B96A)',
              transformOrigin: 'left center',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
