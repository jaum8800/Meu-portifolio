import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import Premiere from './demos/Premiere.jsx';
import AfterEffects from './demos/AfterEffects.jsx';
import Photoshop from './demos/Photoshop.jsx';
import DaVinci from './demos/DaVinci.jsx';
import Blender from './demos/Blender.jsx';
import FLStudio from './demos/FLStudio.jsx';

const CLIPES = [
  { nome: 'Premiere Pro', trilha: 2, cor: 'azul', Demo: Premiere, dica: 'Clique no clipe para cortar. É daqui que sai o ritmo do vídeo.' },
  { nome: 'After Effects', trilha: 0, cor: 'roxo', Demo: AfterEffects, dica: 'Puxe os dois pontos da curva. Ela muda o jeito como o objeto se move.' },
  { nome: 'Photoshop', trilha: 1, cor: 'azul', Demo: Photoshop, dica: 'Ligue e desligue as camadas da arte.' },
  { nome: 'DaVinci', trilha: 2, cor: 'laranja', Demo: DaVinci, dica: 'Mexa nos controles e mude o clima da cena.' },
  { nome: 'Blender', trilha: 0, cor: 'laranja', Demo: Blender, dica: 'Arraste o cubo e troque entre sólido e aramado.' },
  { nome: 'FL Studio', trilha: 3, cor: 'verde', Demo: FLStudio, dica: 'Monte uma batida e aperte tocar. O som é gerado na hora.' }
];
const TRILHAS = ['Motion e 3D', 'Imagem', 'Vídeo', 'Áudio'];
const SEGUNDOS = 30;
const parte = 100 / CLIPES.length;

export default function Estudio() {
  const [posicao, setPosicao] = useState(parte * 1.4);
  const [tocando, setTocando] = useState(false);
  const area = useRef(null);
  const visivel = useInView(area, { amount: 0.4 });
  const semMovimento = useReducedMotion();
  const comecou = useRef(false);
  const atual = Math.min(CLIPES.length - 1, Math.floor(posicao / parte));
  const { nome, dica, cor, Demo } = CLIPES[atual];

  useEffect(() => {
    if (visivel && !comecou.current && !semMovimento) {
      comecou.current = true;
      setTocando(true);
    }
  }, [visivel, semMovimento]);

  useEffect(() => {
    if (!tocando || !visivel) return;
    let quadro;
    let anterior = performance.now();
    function andar(agora) {
      const passo = ((agora - anterior) / 1000) * (100 / SEGUNDOS);
      anterior = agora;
      setPosicao(valor => (valor + passo) % 100);
      quadro = requestAnimationFrame(andar);
    }
    quadro = requestAnimationFrame(andar);
    return () => cancelAnimationFrame(quadro);
  }, [tocando, visivel]);

  function escolher(indice) {
    setTocando(false);
    setPosicao(parte * (indice + 0.5));
  }

  return (
    <section className="estudio" id="estudio" ref={area}>
      <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        Antes do código, seis anos disso. <span>Pode mexer.</span>
      </motion.h2>

      <div className="ilha">
        <div className="ilha-monitor" data-cor={cor} onPointerDown={() => setTocando(false)} onFocus={() => setTocando(false)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={nome}
              className="ilha-demo"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.22 }}
            >
              <div className="ilha-legenda">
                <h3>{nome}</h3>
                <p>{dica}</p>
              </div>
              <Demo />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="ilha-timeline">
          <button type="button" className="ilha-play" onClick={() => setTocando(!tocando)} aria-label={tocando ? 'Pausar a timeline' : 'Tocar a timeline'}>
            {tocando
              ? <svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5" /><rect x="14" y="5" width="4" height="14" rx="1.5" /></svg>
              : <svg viewBox="0 0 24 24"><path d="M8 5.8v12.4c0 .9 1 1.4 1.7.9l8.8-6.2c.6-.4.6-1.4 0-1.8L9.7 4.9C9 4.4 8 4.9 8 5.8z" /></svg>}
          </button>
          <div className="trilhas-nomes" aria-hidden="true">
            {TRILHAS.map(trilha => <span key={trilha}>{trilha}</span>)}
          </div>
          <div className="trilhas">
            <input
              type="range" min="0" max="99.9" step="0.1" value={posicao}
              onChange={evento => { setTocando(false); setPosicao(Number(evento.target.value)); }}
              aria-label="Posição na timeline" aria-valuetext={nome}
            />
            <div className="trilhas-grade">
              {CLIPES.map((clipe, i) => (
                <button
                  type="button" key={clipe.nome} className="clipe" data-cor={clipe.cor}
                  aria-pressed={i === atual} onClick={() => escolher(i)}
                  style={{ gridColumn: i + 1, gridRow: clipe.trilha + 1 }}
                >
                  {clipe.nome}
                </button>
              ))}
            </div>
            <span className="agulha" style={{ left: `calc(${posicao}% + ${11 - posicao * 0.22}px)` }} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
