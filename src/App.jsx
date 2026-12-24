import { MotionConfig } from 'motion/react';
import Topo from './Topo.jsx';
import Abertura from './Abertura.jsx';
import Apresentacao from './Apresentacao.jsx';
import Faixa from './Faixa.jsx';
import Projetos from './Projetos.jsx';
import Api from './Api.jsx';
import Trajetoria from './Trajetoria.jsx';
import Conhecimentos from './Conhecimentos.jsx';
import Sobre from './Sobre.jsx';
import Jogo from './Jogo.jsx';
import Contato from './Contato.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Topo />
      <main>
        <Abertura />
        <Apresentacao />
        <Faixa />
        <Projetos />
        <Api />
        <Trajetoria />
        <Conhecimentos />
        <Sobre />
        <Jogo />
      </main>
      <Contato />
    </MotionConfig>
  );
}
