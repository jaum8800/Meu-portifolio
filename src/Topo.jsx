import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';

// Quanto mais a pessoa desce a página, maior o nível

export default function Topo() {
  const { scrollYProgress } = useScroll();
  const [nivel, setNivel] = useState(1);
  useMotionValueEvent(scrollYProgress, 'change', valor => setNivel(Math.max(1, Math.round(valor * 100))));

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
      <a href="#trajetoria">Trajetória</a>
      <a href="#jogo">Jogo</a>
      <a href="#contato">Contato</a>
      <span className="topo-nivel" aria-hidden="true">LVL {String(nivel).padStart(2, '0')}</span>
      <motion.span className="topo-barra" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </motion.nav>
  );
}
