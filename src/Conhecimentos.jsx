import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { conhecimentos, grupos } from './dados.js';

const CORES = ['vermelho', 'claro', 'vinho', 'cinza'];

export default function Conhecimentos() {
  const [grupo, setGrupo] = useState(null);
  const caixa = useRef(null);

  return (
    <section className="conhecimentos" id="conhecimentos">
      <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        Minha caixa de ferramentas
      </motion.h2>
      <div className="filtros" role="group" aria-label="Filtrar conhecimentos">
        {grupos.map((nome, i) => (
          <button type="button" key={nome} data-cor={CORES[i]} aria-pressed={grupo === i} onClick={() => setGrupo(grupo === i ? null : i)}>{nome}</button>
        ))}
      </div>
      <ul className="pecas" ref={caixa}>
        {conhecimentos.map(([nome, g], i) => (
          <motion.li
            key={nome}
            drag dragConstraints={caixa} dragElastic={0.25} dragTransition={{ bounceStiffness: 300, bounceDamping: 14 }}
            whileDrag={{ scale: 1.15, rotate: 6, zIndex: 2 }}
            whileHover={{ y: -6, rotate: i % 2 ? 3 : -3 }}
            initial={{ opacity: 0, scale: 0, rotate: i % 2 ? 30 : -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 17, delay: (i % 10) * 0.03 }}
          >
            <span data-cor={CORES[g]} className={grupo !== null && grupo !== g ? 'apagada' : ''}>{nome}</span>
          </motion.li>
        ))}
      </ul>
      <p className="conhecimentos-dica">Pegue uma peça e jogue. Elas não quebram.</p>
    </section>
  );
}
