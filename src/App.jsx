import { MotionConfig } from 'motion/react';
import Topo from './Topo.jsx';
import Abertura from './Abertura.jsx';
import Faixa from './Faixa.jsx';
import Api from './Api.jsx';
import Caminho from './Caminho.jsx';
import Estudio from './Estudio.jsx';
import Projetos from './Projetos.jsx';
import Conhecimentos from './Conhecimentos.jsx';
import Sobre from './Sobre.jsx';
import Contato from './Contato.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Topo />
      <main>
        <Abertura />
        <Faixa />
        <Projetos />
        <Api />
        <Caminho />
        <Conhecimentos />
        <Estudio />
        <Sobre />
      </main>
      <Contato />
    </MotionConfig>
  );
}
