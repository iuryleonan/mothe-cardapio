import { AnimatePresence, motion } from 'framer-motion'
import { PedidoProvider, usePedido } from './context/PedidoContext'
import Hero from './components/Hero'
import FluxoBolo from './components/FluxoBolo'
import BolosAndar from './components/BolosAndar'
import BoloCorte from './components/BoloCorte'

// ─── Roteador de telas ────────────────────────────────────────────────────────
function Router() {
  const { state } = usePedido()

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {state.tela === 'hero' && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            <Hero />
          </motion.div>
        )}

        {state.tela === 'fluxo' && (
          <motion.div
            key="fluxo"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35 }}
          >
            <FluxoBolo />
          </motion.div>
        )}

        {state.tela === 'andar' && (
          <motion.div
            key="andar"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35 }}
          >
            <BolosAndar />
          </motion.div>
        )}

        {state.tela === 'corte' && (
          <motion.div
            key="corte"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.35 }}
          >
            <BoloCorte />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Botões flutuantes de redes sociais ──────────────────────────────────────
function BotoesSociais() {
  return (
    <div
      className="fixed top-4 right-4 flex flex-row gap-2 z-50"
      style={{ pointerEvents: 'auto' }}
    >
      {/* Instagram */}
      <a
        href="https://www.instagram.com/motheconfeitaria?igsh=MXFzNzh6MGl6c21rNQ=="
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram da Mothé Confeitaria"
        className="flex items-center justify-center rounded-full"
        style={{
          width: 36, height: 36,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}
      >
        {/* Ícone Instagram */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.65)">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
        </svg>
      </a>

      {/* Google Maps */}
      <a
        href="https://maps.app.goo.gl/NYHpErkh5DPAcWzQ9"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Localização da Mothé Confeitaria no Google Maps"
        className="flex items-center justify-center rounded-full"
        style={{
          width: 36, height: 36,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}
      >
        {/* Ícone Google Maps (pin) */}
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="rgba(255,255,255,0.65)"/>
        </svg>
      </a>
    </div>
  )
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <PedidoProvider>
      <BotoesSociais />
      <Router />
    </PedidoProvider>
  )
}
