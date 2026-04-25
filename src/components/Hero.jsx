import { motion } from 'framer-motion'
import { usePedido } from '../context/PedidoContext'

// ─── Variantes de animação ────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

const fadeScale = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1, scale: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
}

const scaleX = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1, opacity: 1,
    transition: { duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
}

// ─── Dados dos 4 Cards ────────────────────────────────────────────────────────
const cards = [
  {
    id: 'chantininho',
    imagem: '/bolo-chantininho.png',
    titulo: 'Bolo de Chantininho',
    descricao: 'Cobertura completa em chantininho nas laterais e topo',
    badge: null,
    acao: 'iniciar-fluxo',
    tipoCobertura: 'chantininho',
  },
  {
    id: 'acetato',
    imagem: '/bolo-acetato.png',
    titulo: 'Bolo de Acetato',
    descricao: 'Cobertura apenas no topo • lateral limpa elegante',
    badge: null,
    acao: 'iniciar-fluxo',
    tipoCobertura: 'acetato',
  },
  {
    id: 'andar',
    imagem: '/bolo-andar.png',
    titulo: 'Bolo de Andar',
    descricao: 'Múltiplas camadas para grandes celebrações',
    badge: null,
    acao: 'ir-andar',
    tipoCobertura: null,
  },
  {
    id: 'corte',
    imagem: '/bolo-corte.png',
    titulo: 'Bolo de Corte',
    descricao: 'Fatias individuais em marmitinhas para eventos',
    badge: 'Min. 50 fatias',
    acao: 'ir-corte',
    tipoCobertura: null,
  },
]

// ─── Paleta metálica intercalada ─────────────────────────────────────────────
const METALICO = [
  // Par 0 e 2 — marrom metálico brilhoso
  {
    bg:     'linear-gradient(108deg, #2E1008 0%, #5C2A18 18%, #96431F 36%, #B05525 44%, #8B3E1A 54%, #4A1C0A 72%, #2E1008 100%)',
    border: '1.5px solid rgba(185,105,45,0.65)',
    shadow: '0 4px 18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(210,130,60,0.35)',
    emojiBg: 'rgba(185,105,45,0.18)',
    emojiBorder: '1px solid rgba(185,105,45,0.4)',
  },
  // Par 1 e 3 — terracota metálico brilhoso
  {
    bg:     'linear-gradient(108deg, #4A1005 0%, #8B2E12 18%, #C4513A 36%, #D96242 44%, #B84030 54%, #7A2210 72%, #4A1005 100%)',
    border: '1.5px solid rgba(220,110,70,0.65)',
    shadow: '0 4px 18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(235,140,90,0.35)',
    emojiBg: 'rgba(220,110,70,0.18)',
    emojiBorder: '1px solid rgba(220,110,70,0.4)',
  },
]

// ─── Card Individual ──────────────────────────────────────────────────────────
function CardNavegacao({ card, index, onClicar }) {
  const tema = METALICO[index % 2]

  return (
    <motion.button
      custom={index}
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: (i) => ({
          opacity: 1, y: 0,
          transition: { duration: 0.7, delay: 1.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
        }),
      }}
      initial="hidden"
      animate="visible"
      whileTap={{ scale: 0.97 }}
      onClick={() => onClicar(card)}
      className="w-full rounded-xl p-4 text-left flex items-center gap-4 group relative overflow-hidden"
      style={{
        background: tema.bg,
        border: tema.border,
        boxShadow: tema.shadow,
        cursor: 'pointer',
        transition: 'transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s',
      }}
    >
      {/* Reflexo sutil no topo — realça o efeito metálico */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)' }}
      />

      {/* Imagem do bolo */}
      <div
        className="flex-shrink-0 rounded-xl overflow-hidden"
        style={{ width: 56, height: 56, background: tema.emojiBg, border: tema.emojiBorder }}
      >
        <img
          src={card.imagem}
          alt={card.titulo}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            mixBlendMode: 'lighten',
          }}
        />
      </div>

      {/* Texto */}
      <div className="flex-1 min-w-0">
        <h3 className="font-playfair font-semibold text-mothe-cream-light text-base leading-tight mb-1">
          {card.titulo}
        </h3>
        <p className="font-inter text-mothe-cream opacity-70 leading-snug" style={{ fontSize: 13 }}>
          {card.descricao}
        </p>
        {card.badge && (
          <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full font-inter font-medium"
                style={{ fontSize: 11, background: 'rgba(255,255,255,0.1)', color: '#F5D28E', border: '1px solid rgba(245,210,142,0.35)' }}>
            {card.badge}
          </span>
        )}
      </div>

      {/* Seta */}
      <svg className="w-5 h-5 flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
           style={{ color: '#F5D28E' }}
           fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </motion.button>
  )
}

// ─── Ornamentos decorativos ───────────────────────────────────────────────────
function OrnamentLine() {
  return (
    <motion.div
      variants={scaleX}
      initial="hidden"
      animate="visible"
      className="gold-divider w-48 mx-auto"
      style={{ originX: 0.5 }}
    />
  )
}

// ─── Hero Principal ───────────────────────────────────────────────────────────
export default function Hero() {
  const { dispatch } = usePedido()

  const handleCard = (card) => {
    if (card.acao === 'iniciar-fluxo') {
      dispatch({ type: 'INICIAR_FLUXO', tipoCobertura: card.tipoCobertura })
    } else if (card.acao === 'ir-andar') {
      dispatch({ type: 'IR_PARA_TELA', tela: 'andar' })
    } else if (card.acao === 'ir-corte') {
      dispatch({ type: 'IR_PARA_TELA', tela: 'corte' })
    }
  }

  return (
    <div
      className="w-full min-h-dvh flex flex-col items-center justify-between px-5 pt-5 pb-4"
      style={{ background: 'radial-gradient(ellipse at center top, #5C2A18 0%, #3D1A10 40%, #2A0F08 100%)' }}
    >

      {/* ── Ornamentos laterais flutuantes ── */}
      <div className="fixed left-0 top-1/3 opacity-10 ornament-float pointer-events-none select-none"
           style={{ fontSize: 64, color: '#D4943A' }}>❋</div>
      <div className="fixed right-0 top-2/3 opacity-10 pointer-events-none select-none"
           style={{ fontSize: 64, color: '#D4943A', animation: 'float 6s ease-in-out infinite', animationDelay: '3s' }}>❋</div>

      {/* ══ BLOCO SUPERIOR: Logo + Assinatura + Frase ══ */}
      <div className="flex flex-col items-center w-full">

        {/* ── Logo com Halo ── */}
        {/*
          PNG é 500×500 px (ratio 1:1).
          Renderizado a 78vw a arte ocupa ~80% do canvas — os ~20% inferiores
          são transparência. O crop div corta essa área invisível.
          marginBottom negativo no wrapper elimina o restante do gap.
        */}
        <div
          className="relative flex flex-col items-center"
          style={{ marginBottom: '-20px' }}
        >
          {/* Halo dourado pulsante — posicionado relativo ao wrapper externo */}
          <div className="logo-halo absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

          {/* Crop: limita a altura a 80% do width (ratio 1:1) e oculta transparência inferior */}
          <div
            className="relative z-10"
            style={{
              width: '78vw',
              maxWidth: 300,
              height: '62vw',   /* 78vw × 0.795 ≈ mostra 80% do PNG quadrado */
              maxHeight: 236,   /* 300px × 0.787                              */
              overflow: 'hidden',
              lineHeight: 0,    /* elimina gap inline-block do <img>          */
            }}
          >
            <motion.img
              variants={fadeScale}
              initial="hidden"
              animate="visible"
              src="/Logo.png"
              alt="Mothé Confeitaria"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.4))',
              }}
            />
          </div>
        </div>

        {/* ── Assinatura "por Amanda Mothé" ── */}
        <motion.div
          variants={fadeUp}
          custom={0.6}
          initial="hidden"
          animate="visible"
          className="mb-3"
        >
          <span className="assinatura" style={{ fontSize: 26 }}>por Amanda Mothé</span>
        </motion.div>

        {/* ── Linha decorativa ── */}
        <OrnamentLine />

        {/* ── Frase principal ── */}
        <motion.p
          variants={fadeUp}
          custom={0.9}
          initial="hidden"
          animate="visible"
          className="mt-3 mb-2 text-center font-cormorant italic"
          style={{ color: '#F5D28E', fontSize: 15, lineHeight: 1.5, maxWidth: 300, opacity: 0.9 }}
        >
          "Onde cada receita nasce do amor e cada bolo conta uma história"
        </motion.p>

        {/* ── Divisor com diamantes ── */}
        <motion.div
          variants={fadeUp}
          custom={1.0}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-2 mb-1 opacity-50"
        >
          <div className="gold-divider w-16" />
          <span style={{ color: '#D4943A', fontSize: 8 }}>◆</span>
          <div className="gold-divider w-16" />
        </motion.div>

      </div>

      {/* ══ BLOCO INFERIOR: 4 Cards ══ */}
      <div className="w-full flex flex-col gap-3 flex-1">
        {cards.map((card, i) => (
          <CardNavegacao
            key={card.id}
            card={card}
            index={i}
            onClicar={handleCard}
          />
        ))}
      </div>

      {/* ── Rodapé da marca ── */}
      <motion.div
        variants={fadeUp}
        custom={1.9}
        initial="hidden"
        animate="visible"
        className="mt-3 text-center opacity-40"
      >
        <p className="font-cormorant italic text-mothe-cream" style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 280 }}>
          "Consagra ao Senhor tudo o que fazes, e os teus planos serão bem-sucedidos."
        </p>
        <p className="font-inter text-mothe-cream mt-1" style={{ fontSize: 10, letterSpacing: '0.12em', opacity: 0.6 }}>
          Provérbios 16:3
        </p>
      </motion.div>
    </div>
  )
}
