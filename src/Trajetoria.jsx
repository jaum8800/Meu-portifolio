import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { mundos } from './dados.js';

export default function Trajetoria() {
  const [escolhido, setEscolhido] = useState(0);
  const { nome, niveis, situacao, texto, cargos } = mundos[escolhido];

  return (
    <section className="trajetoria" id="trajetoria">
      <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        A TI, do nível 1 ao 100
      </motion.h2>
      <div className="escada" role="group" aria-label="Fases da carreira">
        {mundos.map((mundo, i) => (
          <motion.button
            type="button" key={mundo.nome} aria-pressed={i === escolhido} onClick={() => setEscolhido(i)}
            style={{ '--degrau': i }}
            initial={{ opacity: 0, y: 140 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
            transition={{ type: 'spring', stiffness: 140, damping: 17, delay: i * 0.08 }}
          >
            <b>{mundo.niveis}</b>
            <span>{mundo.nome}</span>
            {i === 0 && <em>Estou aqui</em>}
          </motion.button>
        ))}
      </div>
      <div className="fase" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={nome} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.2 }}>
            <div>
              <h3>{nome}</h3>
              <p className="fase-situacao">Níveis {niveis}. {situacao}</p>
              <p>{texto}</p>
            </div>
            <ul>
              {cargos.map(([cargo, meta]) => <li key={cargo} className={meta ? 'meta' : undefined}>{cargo}{meta && <small>minha meta</small>}</li>)}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
