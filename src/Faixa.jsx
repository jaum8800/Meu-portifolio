import { useRef } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

const TEMAS = ['Java', 'Back-end', 'JavaScript', 'Redes', 'Python', 'SQL', 'After Effects', 'Blender'];

// Anda sozinha e acelera quando a pessoa rola a página
export default function Faixa() {
  const area = useRef(null);
  const visivel = useInView(area);
  const parado = useReducedMotion();
  const posicao = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocidade = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const inclina = useTransform(velocidade, [-2500, 2500], [6, -6]);
  const x = useTransform(posicao, valor => `${valor}%`);

  useAnimationFrame((_, delta) => {
    if (!visivel || parado) return;
    const passo = (1.1 + Math.abs(velocidade.get()) / 350) * (delta / 1000);
    posicao.set((posicao.get() - passo) % 50);
  });

  return (
    <div className="faixa" ref={area} aria-hidden="true">
      <motion.div className="faixa-texto" style={{ x, skewX: inclina }}>
        {[...TEMAS, ...TEMAS].map((nome, i) => <span key={i}>{nome}</span>)}
      </motion.div>
    </div>
  );
}
