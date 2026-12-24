import { useState } from 'react';
import foto from '../imagens/foto.jpg';

const CONTROLES = [['luz', 'Luz', 50, 170], ['contraste', 'Contraste', 50, 170], ['saturacao', 'Saturação', 0, 260], ['calor', 'Temperatura', -100, 100]];
const VISUAIS = {
  Original: { luz: 100, contraste: 100, saturacao: 100, calor: 0 },
  'Fim de tarde': { luz: 116, contraste: 112, saturacao: 150, calor: 75 },
  Noite: { luz: 88, contraste: 128, saturacao: 78, calor: -85 },
  'Preto e branco': { luz: 112, contraste: 145, saturacao: 0, calor: 0 }
};

export default function DaVinci() {
  const [cor, setCor] = useState(VISUAIS['Fim de tarde']);

  return (
    <div className="demo demo-davinci">
      <div className="cor-imagem">
        <img src={foto} alt="Retrato usado na correção de cor" draggable="false" style={{ filter: `brightness(${cor.luz}%) contrast(${cor.contraste}%) saturate(${cor.saturacao}%)` }} />
        <div style={{ background: cor.calor > 0 ? '#ff7a00' : '#0a5cff', opacity: Math.abs(cor.calor) / 160 }} />
      </div>
      <div className="cor-controles">
        {CONTROLES.map(([id, nome, min, max]) => (
          <label key={id}>
            {nome}
            <input type="range" min={min} max={max} value={cor[id]} onChange={evento => setCor({ ...cor, [id]: Number(evento.target.value) })} />
          </label>
        ))}
        <div className="cor-visuais">
          {Object.entries(VISUAIS).map(([nome, valores]) => (
            <button type="button" className="chave" key={nome} aria-pressed={valores === cor} onClick={() => setCor(valores)}>{nome}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
