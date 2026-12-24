import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { caminho } from './dados.js';

export default function Caminho() {
  const area = useRef(null);
  const { scrollYProgress } = useScroll({ target: area, offset: ['start 0.75', 'end 0.65'] });
  const linha = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="caminho" id="caminho">
      <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        Para onde estou indo
      </motion.h2>
      <ol ref={area}>
        <motion.span className="caminho-linha" style={{ scaleY: linha }} aria-hidden="true" />
        {caminho.map(([quando, cor, titulo, texto], i) => (
          <motion.li
            key={titulo} data-cor={cor}
            initial={{ opacity: 0, x: i % 2 ? 90 : -90, rotate: i % 2 ? 4 : -4 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            whileHover={{ scale: 1.03, rotate: i % 2 ? 1.5 : -1.5 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 170, damping: 18 }}
          >
            <span>{quando}</span>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
