import { useState } from 'react';
import { motion } from 'motion/react';
import foto from '../imagens/foto.jpg';

const TOTAL = 100;

export default function Premiere() {
  // Cada número é um ponto de corte, em porcentagem do clipe
  const [cortes, setCortes] = useState([38]);
  const pontos = [0, ...cortes, TOTAL];
  const pedacos = pontos.slice(1).map((fim, i) => [pontos[i], fim]);

  function cortar(evento, [inicio, fim]) {
    const caixa = evento.currentTarget.getBoundingClientRect();
    const pelaTecla = evento.detail === 0;
    const parte = pelaTecla ? 0.5 : (evento.clientX - caixa.x) / caixa.width;
    const ponto = inicio + (fim - inicio) * parte;
    if (ponto - inicio < 4 || fim - ponto < 4 || cortes.length > 9) return;
    setCortes([...cortes, ponto].sort((a, b) => a - b));
  }

  return (
    <div className="demo demo-premiere">
      <div className="corte-fita">
        {pedacos.map(pedaco => (
          <motion.button
            layout
            type="button"
            key={pedaco[0]}
            className="corte-pedaco"
            aria-label="Cortar este trecho"
            onClick={evento => cortar(evento, pedaco)}
            style={{ flexGrow: pedaco[1] - pedaco[0], '--tom': `${190 + pedaco[0] * 2.6}deg`, '--foto': `url(${foto})` }}
            initial={{ y: -26, rotate: -3 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 16 }}
          />
        ))}
      </div>
      <div className="demo-linha">
        <span>{cortes.length} {cortes.length === 1 ? 'corte' : 'cortes'}</span>
        <button type="button" className="chave" onClick={() => setCortes(cortes.slice(0, -1))} disabled={!cortes.length}>Desfazer</button>
      </div>
    </div>
  );
}
