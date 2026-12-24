import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { projetos } from './dados.js';

export default function Projetos() {
  return (
    <section className="projetos" id="projetos">
      <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        Projetos
      </motion.h2>
      {projetos.map(projeto => <Projeto key={projeto.nome} {...projeto} />)}
    </section>
  );
}

function Projeto({ nome, cor, resumo, texto, detalhe, tecnologias, link, telas }) {
  const [tela, setTela] = useState(0);
  const cartao = useRef(null);
  const semMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: cartao, offset: ['start end', 'start 0.15'] });
  const scale = useTransform(scrollYProgress, [0, 1], semMovimento ? [1, 1] : [0.86, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], semMovimento ? [0, 0] : [cor === 'vermelho' ? -4 : 4, 0]);

  // A janela inclina na direção do mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 16 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 16 });

  function inclinar(evento) {
    if (semMovimento || evento.pointerType !== 'mouse') return;
    const c = evento.currentTarget.getBoundingClientRect();
    mouseX.set((evento.clientX - c.x) / c.width - 0.5);
    mouseY.set((evento.clientY - c.y) / c.height - 0.5);
  }
  function voltar() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.article ref={cartao} className="projeto" data-cor={cor} style={{ scale, rotate }} onPointerMove={inclinar} onPointerLeave={voltar}>
      <div className="projeto-texto">
        <h3>{nome}</h3>
        <p className="projeto-resumo">{resumo}</p>
        <p>{texto}</p>
        <p>{detalhe}</p>
        <ul className="projeto-tecnologias" aria-label="Tecnologias">
          {tecnologias.map(t => <li key={t}>{t}</li>)}
        </ul>
        <a href={link} target="_blank" rel="noopener" className="botao botao-claro" aria-label={`Ver ${nome} no GitHub`}>Ver no GitHub</a>
      </div>

      <div className="projeto-visual">
        <motion.div className="projeto-janela" style={{ rotateX, rotateY }}>
          <AnimatePresence initial={false}>
            <motion.img
              key={tela} src={telas[tela][1]} alt={`${nome}, tela ${telas[tela][0]}`} width="1280" height="800" draggable="false"
              initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 0.99 }}
              transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
            />
          </AnimatePresence>
        </motion.div>
        <div className="projeto-telas" role="group" aria-label={`Telas do ${nome}`}>
          {telas.map(([titulo], i) => (
            <button type="button" key={titulo} aria-pressed={i === tela} onClick={() => setTela(i)}>
              {i === tela && <motion.span layoutId={`marca-${nome}`} className="marca" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <b>{titulo}</b>
            </button>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
