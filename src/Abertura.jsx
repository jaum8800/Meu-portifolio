import { lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Letras from './Letras.jsx';

const Cena = lazy(() => import('./Cena.jsx'));

export default function Abertura() {
  const { scrollY } = useScroll();
  const descer = useTransform(scrollY, [0, 800], [0, 160]);

  return (
    <section className="abertura" id="inicio">
      <motion.div className="abertura-cena" style={{ y: descer }}>
        <Suspense fallback={null}><Cena /></Suspense>
      </motion.div>
      <div className="abertura-texto">
        <Letras linhas={['Eu editava vídeo.', 'Agora edito código.']} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <p>
            Sou o João Vitor, de São Paulo. Estudo Engenharia de Software com foco em back-end, Java e redes.
            Trago seis anos de edição de vídeo na bagagem e busco minha primeira vaga em TI.
          </p>
          <div className="acoes">
            <a href="#projetos" className="botao">Ver projetos</a>
            <a href="#api" className="botao botao-vazado">Consultar minha API</a>
          </div>
        </motion.div>
      </div>
      <p className="abertura-dica" aria-hidden="true">Arraste os objetos. Clique neles.</p>
    </section>
  );
}
