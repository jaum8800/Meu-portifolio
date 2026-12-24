import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import Letras from './Letras.jsx';
import { ALTURA, LARGURA, cidade, estrelas, floresta, montanha } from './paisagem.js';

const morroMedio = x => 640 + Math.sin(x / 260) * 34 + Math.sin(x / 90) * 8;
const morroPerto = x => 735 + Math.sin(x / 330 + 2) * 40;
// O morro da frente sobe na direita, onde a pessoa está sentada
const morroFrente = x => 842 - 150 / (1 + Math.exp(-(x - 1230) / 60)) + Math.sin(x / 70) * 5;

const { predios, janelas } = cidade(5, 640);
const CAMADAS = {
  longe: montanha(12, 520, 250),
  meio: montanha(48, 580, 210),
  medio: floresta(31, morroMedio, 26, 34, 70),
  perto: floresta(77, morroPerto, 44, 80, 150),
  frente: floresta(19, morroFrente, 74, 150, 270, x => x > 1000 && x < 1590)
};

function Camada({ topo, vira, anda, children }) {
  const y = useTransform(topo, valor => valor * anda);
  const x = useTransform(vira, valor => valor * (1 - anda) * -34);
  return (
    <motion.svg className="camada" viewBox={`0 0 ${LARGURA} ${ALTURA}`} preserveAspectRatio="xMidYMax slice" style={{ x, y }} aria-hidden="true">
      {children}
    </motion.svg>
  );
}

export default function Abertura() {
  const area = useRef(null);
  const semMovimento = useReducedMotion();
  const { scrollY } = useScroll();
  const topo = useTransform(scrollY, valor => (semMovimento ? 0 : valor));
  const mouse = useMotionValue(0);
  const vira = useSpring(mouse, { stiffness: 60, damping: 18 });
  const vermelho = useTransform(scrollY, [0, 650], [0, 0.75]);
  const some = useTransform(scrollY, [0, 420], [1, 0]);
  const textoY = useTransform(topo, valor => valor * 0.55);

  useEffect(() => {
    if (semMovimento) return;
    const mover = evento => mouse.set(evento.clientX / innerWidth - 0.5);
    window.addEventListener('pointermove', mover);
    return () => window.removeEventListener('pointermove', mover);
  }, [semMovimento, mouse]);

  const camada = { topo, vira };
  return (
    <section className="abertura" id="inicio" ref={area}>
      <Camada {...camada} anda={0.85}>
        {estrelas.map((e, i) => (
          <circle key={i} cx={e.x} cy={e.y} r={e.raio} className={i % 3 ? undefined : 'pisca'} style={{ animationDelay: `${-e.fase * 5}s` }} />
        ))}
        <g className="cadente"><path d="M0 0L-130 -46" /></g>
      </Camada>
      <Camada {...camada} anda={0.78}>
        <g className="lua">
          <circle cx="1560" cy="165" r="150" fill="url(#brilho-lua)" />
          <circle cx="1560" cy="165" r="58" fill="#fde9e4" />
          <g fill="#eccbc8"><circle cx="1540" cy="149" r="12" /><circle cx="1577" cy="181" r="16" /><circle cx="1572" cy="136" r="7" /></g>
        </g>
        <defs>
          <radialGradient id="brilho-lua"><stop offset="0.35" stopColor="#ffd9d6" stopOpacity="0.35" /><stop offset="1" stopColor="#ffd9d6" stopOpacity="0" /></radialGradient>
        </defs>
      </Camada>
      <motion.div className="abertura-vermelho" style={{ opacity: vermelho }} />
      <Camada {...camada} anda={0.66}><path d={CAMADAS.longe} fill="#7c2f58" /></Camada>
      <Camada {...camada} anda={0.54}><path d={CAMADAS.meio} fill="#592450" /></Camada>

      <motion.div className="abertura-texto" style={{ y: textoY, opacity: some }}>
        <Letras linhas={['João Vitor']} />
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>
          Estudante de Engenharia de Software.<br />Back-end, Java e redes.
        </motion.p>
      </motion.div>

      <Camada {...camada} anda={0.42}>
        <path d={predios} fill="#3b1a45" />
        {janelas.map(([x, y, fase], i) => (
          <rect key={i} x={x} y={y} width="3" height="4" fill={fase > 0.5 ? '#ff6a6a' : '#ffd3d0'} className={i % 6 ? undefined : 'pisca'} style={{ animationDelay: `${-fase * 5}s` }} />
        ))}
      </Camada>
      <Camada {...camada} anda={0.32}><path d={CAMADAS.medio} fill="#2b1539" /></Camada>
      <Camada {...camada} anda={0.18}><path d={CAMADAS.perto} fill="#190d25" /></Camada>
      <Camada {...camada} anda={0}>
        <path d={CAMADAS.frente} fill="#0b0809" />
        {/* Pessoa sentada na beira do morro, com o notebook aberto */}
        <g transform="translate(1335 700)">
          <defs>
            <radialGradient id="brilho-tela"><stop stopColor="#ff9a96" stopOpacity="0.75" /><stop offset="1" stopColor="#ff4a50" stopOpacity="0" /></radialGradient>
          </defs>
          <ellipse cx="-22" cy="-26" rx="125" ry="100" fill="url(#brilho-tela)" />
          <path d="M-62 -34L-52 -4L-20 -4L-20 -8L-49 -8L-58 -35Z" fill="#ffc4c3" />
          <g fill="#0b0809">
            <circle cx="22" cy="-66" r="13" />
            <path d="M8 -70q2 -16 17 -14q14 1 12 17q-4 12 -10 10z" />
            <path d="M14 -52q18 -6 24 14l4 42h-40l4 -30z" />
            <path d="M16 -44l-26 24l-20 4l2 7l25 -4l26 -20z" />
            <path d="M40 -4q-30 -18 -48 0l-20 6v8h72z" />
          </g>
          <path d="M9 -72q-3 6 0 13M11 -48q-5 8 -6 14" stroke="#ff8b8b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      </Camada>
      <a className="abertura-seta" href="#apresentacao" aria-label="Descer para a apresentação">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7l7 -7" /></svg>
      </a>
    </section>
  );
}
