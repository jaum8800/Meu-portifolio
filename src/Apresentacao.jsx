import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';

const Computador = lazy(() => import('./Computador.jsx'));

export default function Apresentacao() {
  return (
    <section className="apresentacao" id="apresentacao">
      <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
        <h2>Do suporte ao código, <span>subindo de nível.</span></h2>
        <p>
          Sou de São Paulo e conserto computadores por conta própria. Estudo Java, back-end e redes,
          e quero chegar a full stack e à cibersegurança. Agora busco minha primeira vaga em TI.
        </p>
        <div className="acoes">
          <a href="#projetos" className="botao">Ver projetos</a>
          <a href="#jogo" className="botao botao-vazado">Jogar</a>
        </div>
      </motion.div>
      <div className="apresentacao-3d">
        <Suspense fallback={null}><Computador /></Suspense>
        <p aria-hidden="true">Pegue o computador e jogue. Ele aguenta.</p>
      </div>
    </section>
  );
}
