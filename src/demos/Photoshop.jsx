import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import foto from '../imagens/foto.jpg';

const CAMADAS = [['texto', 'Título'], ['foto', 'Retrato'], ['raios', 'Raios'], ['fundo', 'Cor de fundo']];
const mola = { type: 'spring', stiffness: 260, damping: 18 };

export default function Photoshop() {
  const [ligadas, setLigadas] = useState({ texto: true, foto: true, raios: true, fundo: true });

  return (
    <div className="demo demo-photoshop">
      <div className="arte">
        <AnimatePresence>
          {ligadas.fundo && <motion.div key="fundo" className="arte-fundo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}
          {ligadas.raios && <motion.div key="raios" className="arte-raios" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={mola} />}
          {ligadas.foto && <motion.img key="foto" className="arte-foto" src={foto} alt="Retrato de João Vitor" draggable="false" initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 200, opacity: 0 }} transition={mola} />}
          {ligadas.texto && <motion.strong key="texto" className="arte-texto" initial={{ scale: 1.8, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -7 }} exit={{ scale: 1.8, opacity: 0 }} transition={mola}>João Vitor</motion.strong>}
        </AnimatePresence>
      </div>
      <div className="camadas">
        {CAMADAS.map(([id, nome]) => (
          <label key={id}>
            <input type="checkbox" checked={ligadas[id]} onChange={() => setLigadas({ ...ligadas, [id]: !ligadas[id] })} />
            {nome}
          </label>
        ))}
      </div>
    </div>
  );
}
