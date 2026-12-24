import { useRef, useState } from 'react';
import { motion } from 'motion/react';

const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor));

export default function AfterEffects() {
  const [curva, setCurva] = useState([0.8, 0, 0.15, 1]);
  const grafico = useRef(null);
  const [x1, y1, x2, y2] = curva;
  const px = x => 30 + x * 180;
  const py = y => 200 - y * 160;

  function mudar(ponto, x, y) {
    const nova = [...curva];
    nova[ponto * 2] = limitar(x, 0, 1);
    nova[ponto * 2 + 1] = limitar(y, -0.15, 1.2);
    setCurva(nova);
  }
  function arrastar(evento, ponto) {
    if (!evento.currentTarget.hasPointerCapture(evento.pointerId)) return;
    const c = grafico.current.getBoundingClientRect();
    mudar(ponto, (((evento.clientX - c.x) / c.width) * 240 - 30) / 180, (200 - ((evento.clientY - c.y) / c.height) * 230) / 160);
  }
  function teclar(evento, ponto) {
    const passo = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] }[evento.key];
    if (!passo) return;
    evento.preventDefault();
    mudar(ponto, curva[ponto * 2] + passo[0], curva[ponto * 2 + 1] + passo[1]);
  }

  return (
    <div className="demo demo-after">
      <svg ref={grafico} viewBox="0 0 240 230" className="curva">
        <path d="M30 40H210M30 80H210M30 120H210M30 160H210M30 200H210" className="curva-grade" />
        <path d={`M${px(0)} ${py(0)}L${px(x1)} ${py(y1)}M${px(1)} ${py(1)}L${px(x2)} ${py(y2)}`} className="curva-haste" />
        <path d={`M${px(0)} ${py(0)}C${px(x1)} ${py(y1)} ${px(x2)} ${py(y2)} ${px(1)} ${py(1)}`} className="curva-linha" />
        {[0, 1].map(ponto => (
          <circle
            key={ponto} r="11" cx={px(curva[ponto * 2])} cy={py(curva[ponto * 2 + 1])}
            tabIndex="0" role="slider" aria-label={`Ponto ${ponto + 1} da curva`}
            aria-valuenow={Math.round(curva[ponto * 2 + 1] * 100)} aria-valuemin="-15" aria-valuemax="120"
            onPointerDown={evento => evento.currentTarget.setPointerCapture(evento.pointerId)}
            onPointerMove={evento => arrastar(evento, ponto)}
            onKeyDown={evento => teclar(evento, ponto)}
          />
        ))}
      </svg>
      <div className="after-pista">
        <motion.div
          key={curva.map(n => n.toFixed(2)).join()}
          className="after-objeto"
          animate={{ left: ['0%', '100%'], rotate: [0, 180], borderRadius: ['24%', '50%'] }}
          transition={{ duration: 1.3, ease: curva, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.25 }}
        />
      </div>
    </div>
  );
}
