import { motion, AnimatePresence } from 'framer-motion'

/**
 * ModalBase — tela full-screen com botão "Próximo" fixo no rodapé.
 *
 * Novos props opcionais:
 *   onProximo       — callback do botão sticky (se omitido, botão não aparece)
 *   podeProsseguir  — habilita/desabilita o botão
 *   voltandoDoResumo — muda label para "Salvar e Voltar ✓"
 *   labelProximo    — label customizado (padrão "Próximo →")
 */
export default function ModalBase({
  aberto,
  titulo,
  subtitulo,
  onVoltar,
  labelVoltar,
  onProximo,
  podeProsseguir = false,
  voltandoDoResumo = false,
  labelProximo,
  children,
}) {
  const labelBtn = voltandoDoResumo
    ? 'Salvar e Voltar ✓'
    : (labelProximo || 'Próximo →')

  return (
    <AnimatePresence>
      {aberto && (
        <motion.div
          /* Flex-col: área de scroll acima, botão fixo abaixo */
          className="fixed inset-0 z-40 flex flex-col"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'linear-gradient(160deg, #3D1A10 0%, #2A0F08 60%, #2A0F08 100%)',
          }}
        >
          {/* ── Área de conteúdo rolável ──────────────────── */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-[480px] mx-auto px-5 pt-6 pb-6 min-h-full flex flex-col">

              {/* Botão Voltar — oculto em modo edição (voltandoDoResumo) */}
              {onVoltar && !voltandoDoResumo && (
                <button
                  onClick={onVoltar}
                  className="flex items-center gap-2 mb-5 font-inter text-sm self-start"
                  style={{
                    color: '#D4943A',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    minHeight: 44,
                  }}
                >
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24"
                       stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                  {labelVoltar || 'Voltar'}
                </button>
              )}

              {/* Título + Subtítulo */}
              <div className="mb-5 text-center">
                <h1 className="font-playfair font-semibold leading-tight"
                    style={{ color: '#FDF6EC', fontSize: 28 }}>
                  {titulo}
                </h1>
                {subtitulo && (
                  <p className="font-cormorant italic mt-2 opacity-75"
                     style={{ color: '#E8B96A', fontSize: 19 }}>
                    {subtitulo}
                  </p>
                )}
              </div>

              {/* Linha decorativa dourada */}
              <div className="gold-divider w-full mb-6" />

              {/* Conteúdo da etapa */}
              <div className="flex-1">
                {children}
              </div>
            </div>
          </div>

          {/* ── Botão Próximo fixo no rodapé ─────────────── */}
          {onProximo && (
            <div
              className="flex-shrink-0"
              style={{
                background: 'linear-gradient(to top, #2A0F08 65%, rgba(42,15,8,0))',
                paddingTop: 20,
                paddingBottom: 24,
              }}
            >
              <div className="max-w-[480px] mx-auto px-5">
                <motion.button
                  onClick={podeProsseguir ? onProximo : undefined}
                  disabled={!podeProsseguir}
                  whileTap={podeProsseguir ? { scale: 0.97 } : {}}
                  className="w-full py-4 rounded-2xl font-playfair font-semibold text-base transition-all duration-300"
                  style={
                    podeProsseguir
                      ? {
                          background: 'linear-gradient(135deg, #D4943A 0%, #E8B96A 50%, #D4943A 100%)',
                          backgroundSize: '200% auto',
                          color: '#2A0F08',
                          boxShadow: '0 0 28px rgba(212,148,58,0.5), 0 4px 16px rgba(0,0,0,0.3)',
                          border: 'none',
                          cursor: 'pointer',
                        }
                      : {
                          background: 'rgba(92,42,24,0.45)',
                          color: 'rgba(245,236,215,0.28)',
                          border: '1px solid rgba(212,148,58,0.12)',
                          cursor: 'not-allowed',
                          boxShadow: 'none',
                        }
                  }
                >
                  {labelBtn}
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
