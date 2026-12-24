import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';

// A rolagem da página vira o tempo de um vídeo de um minuto, a 24 quadros por segundo.
function paraTempo(progresso) {
  const quadros = Math.round(progresso * 60 * 24);
  const dois = n => String(n).padStart(2, '0');
  return `${dois(Math.floor(quadros / 1440))}:${dois(Math.floor(quadros / 24) % 60)}:${dois(quadros % 24)}`;
}

export default function Topo() {
  const { scrollYProgress } = useScroll();
  const [tempo, setTempo] = useState('00:00:00');
  useMotionValueEvent(scrollYProgress, 'change', valor => setTempo(paraTempo(valor)));

  return (
    <motion.nav
      className="topo"
      aria-label="Principal"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 160, damping: 20, delay: 0.3 }}
    >
      <a href="#inicio" className="topo-nome">João</a>
      <a href="#projetos">Projetos</a>
      <a href="#caminho">Estudos</a>
      <a href="#estudio">Estúdio</a>
      <a href="#contato">Contato</a>
      <span className="topo-tempo" aria-hidden="true">{tempo}</span>
      <motion.span className="topo-barra" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </motion.nav>
  );
}
