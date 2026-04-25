import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ModalBase from '../ModalBase'
import config from '../../data/config.json'

export default function Etapa7Data({
  aberto,
  dataAtual,
  voltandoDoResumo,
  onConfirmar,
  onVoltar,
}) {
  const [dia, setDia] = useState(dataAtual?.dia || '')
  const [mes, setMes] = useState(dataAtual?.mes || '')
  const [erro, setErro] = useState('')

  // Pré-popula ao abrir
  useEffect(() => {
    if (aberto) {
      setDia(dataAtual?.dia || '')
      setMes(dataAtual?.mes || '')
      setErro('')
    }
  }, [aberto])

  const handleConfirmar = () => {
    const diaNum = parseInt(dia)
    if (!dia || isNaN(diaNum) || diaNum < 1 || diaNum > 31) {
      setErro('Informe um dia válido (1–31)')
      return
    }
    if (!mes) {
      setErro('Selecione o mês de retirada')
      return
    }
    setErro('')
    onConfirmar({ dia, mes })
  }

  const podeProsseguir = !!dia && !!mes

  return (
    <ModalBase
      aberto={aberto}
      titulo="Data de retirada"
      subtitulo="Quando você vai retirar o bolo?"
      onVoltar={onVoltar}
      labelVoltar="← Topo"
      onProximo={handleConfirmar}
      podeProsseguir={podeProsseguir}
      voltandoDoResumo={voltandoDoResumo}
      labelProximo={voltandoDoResumo ? undefined : 'Ver Resumo →'}
    >
      <div className="flex flex-col gap-5">

        {/* Campo Dia */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <label className="font-inter text-base font-medium block mb-2"
                 style={{ color: '#E8B96A' }}>
            Dia
          </label>
          <input
            type="number"
            min="1"
            max="31"
            value={dia}
            onChange={e => { setDia(e.target.value); setErro('') }}
            placeholder="Ex: 15"
            className="w-full rounded-xl px-4 py-3 font-inter text-base outline-none"
            style={{
              background: 'rgba(92,42,24,0.5)',
              border: '1px solid rgba(212,148,58,0.3)',
              color: '#FDF6EC',
              fontSize: 18,
            }}
          />
        </motion.div>

        {/* Campo Mês */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.4 }}
        >
          <label className="font-inter text-base font-medium block mb-2"
                 style={{ color: '#E8B96A' }}>
            Mês
          </label>
          <select
            value={mes}
            onChange={e => { setMes(e.target.value); setErro('') }}
            className="w-full rounded-xl px-4 py-3 font-inter text-base outline-none appearance-none"
            style={{
              background: 'rgba(92,42,24,0.5)',
              border: '1px solid rgba(212,148,58,0.3)',
              color: mes ? '#FDF6EC' : 'rgba(245,236,215,0.4)',
              fontSize: 16,
            }}
          >
            <option value="" disabled>Selecione o mês</option>
            {config.meses.map(m => (
              <option key={m} value={m} style={{ background: '#3D1A10', color: '#FDF6EC' }}>
                {m}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Erro de validação */}
        {erro && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-inter text-sm text-center"
            style={{ color: '#E87A5A' }}
          >
            {erro}
          </motion.p>
        )}

        {/* Aviso de retirada */}
        <div className="p-3 rounded-xl flex items-start gap-2"
             style={{ background: 'rgba(212,148,58,0.07)', border: '1px solid rgba(212,148,58,0.15)' }}>
          <span style={{ flexShrink: 0 }}>📍</span>
          <div>
            <p className="font-inter text-sm font-medium" style={{ color: '#F5ECD7' }}>
              Não realizamos entrega!
            </p>
            <p className="font-inter text-sm opacity-60 mt-0.5" style={{ color: '#F5ECD7' }}>
              Retire com carinho em: Estrada das Agulhas Negras, Campo Grande - RJ
            </p>
          </div>
        </div>
      </div>
    </ModalBase>
  )
}
