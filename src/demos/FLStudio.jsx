import { useEffect, useRef, useState } from 'react';
import { tocarSom } from './som.js';

const CANAIS = [['bumbo', 'Bumbo'], ['caixa', 'Caixa'], ['chimbal', 'Chimbal'], ['baixo', 'Baixo']];
const PASSOS = 8;
const INICIAL = {
  bumbo: [1, 0, 0, 0, 1, 0, 0, 1],
  caixa: [0, 0, 1, 0, 0, 0, 1, 0],
  chimbal: [1, 1, 1, 1, 1, 1, 1, 1],
  baixo: [1, 0, 0, 1, 0, 1, 0, 0]
};

export default function FLStudio() {
  const [batida, setBatida] = useState(INICIAL);
  const [ritmo, setRitmo] = useState(110);
  const [passo, setPasso] = useState(-1);
  const [tocando, setTocando] = useState(false);
  const atual = useRef(batida);
  atual.current = batida;

  useEffect(() => {
    if (!tocando) return;
    let n = 0;
    function bater() {
      for (const [canal] of CANAIS) {
        if (atual.current[canal][n]) tocarSom(canal, n);
      }
      setPasso(n);
      n = (n + 1) % PASSOS;
    }
    bater();
    const relogio = setInterval(bater, 30000 / ritmo);
    return () => {
      clearInterval(relogio);
      setPasso(-1);
    };
  }, [tocando, ritmo]);

  function alternar(canal, i) {
    const linha = batida[canal].map((valor, p) => (p === i ? 1 - valor : valor));
    setBatida({ ...batida, [canal]: linha });
    if (linha[i] && !tocando) tocarSom(canal, i);
  }

  return (
    <div className="demo demo-fl">
      <div className="sequencia">
        {CANAIS.map(([canal, nome]) => (
          <div className="sequencia-linha" key={canal}>
            <span>{nome}</span>
            {batida[canal].map((ligado, i) => (
              <button
                type="button" key={i} aria-pressed={Boolean(ligado)} aria-label={`${nome}, tempo ${i + 1}`}
                className={i === passo ? 'passo agora' : 'passo'} data-bloco={Math.floor(i / 4)}
                onClick={() => alternar(canal, i)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="demo-linha">
        <button type="button" className="chave chave-forte" onClick={() => setTocando(!tocando)}>{tocando ? 'Parar' : 'Tocar'}</button>
        <label className="ritmo">
          {ritmo} BPM
          <input type="range" min="70" max="170" value={ritmo} onChange={evento => setRitmo(Number(evento.target.value))} />
        </label>
      </div>
    </div>
  );
}
