import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const LADOS = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'];

export default function Blender() {
  const [aramado, setAramado] = useState(false);
  const x = useMotionValue(-24);
  const y = useMotionValue(38);
  const rotateX = useSpring(x, { stiffness: 120, damping: 14 });
  const rotateY = useSpring(y, { stiffness: 120, damping: 14 });

  function teclar(evento) {
    const passo = { ArrowLeft: [0, -30], ArrowRight: [0, 30], ArrowUp: [30, 0], ArrowDown: [-30, 0] }[evento.key];
    if (!passo) return;
    evento.preventDefault();
    x.set(x.get() + passo[0]);
    y.set(y.get() + passo[1]);
  }

  return (
    <div className="demo demo-blender">
      <motion.div
        className="palco" tabIndex="0" role="img" aria-label="Cubo 3D. Use as setas para girar."
        onKeyDown={teclar}
        onPan={(_, info) => {
          y.set(y.get() + info.delta.x * 0.9);
          x.set(x.get() - info.delta.y * 0.9);
        }}
      >
        <div className="palco-chao" />
        <motion.div className={aramado ? 'cubo aramado' : 'cubo'} style={{ rotateX, rotateY }}>
          {LADOS.map((lado, i) => <span key={i} data-lado={i} style={{ transform: `${lado} translateZ(var(--meio))` }} />)}
        </motion.div>
      </motion.div>
      <div className="demo-linha">
        <button type="button" className="chave" aria-pressed={!aramado} onClick={() => setAramado(false)}>Sólido</button>
        <button type="button" className="chave" aria-pressed={aramado} onClick={() => setAramado(true)}>Aramado</button>
      </div>
    </div>
  );
}
