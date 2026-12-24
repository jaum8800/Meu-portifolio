import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { trajetoria } from './dados.js';
import foto from './imagens/foto.jpg';

export default function Sobre() {
  const [aberto, setAberto] = useState(0);

  return (
    <section className="sobre" id="sobre">
      <motion.div
        className="sobre-foto"
        initial={{ opacity: 0, rotate: -14, scale: 0.8 }}
        whileInView={{ opacity: 1, rotate: -4, scale: 1 }}
        whileHover={{ rotate: 3, scale: 1.03 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 150, damping: 14 }}
      >
        <img src={foto} alt="Foto de João Vitor" width="720" height="720" />
      </motion.div>
      <div>
        <h2>Quem edita aprende a cuidar do detalhe</h2>
        <p className="sobre-texto">
          Um quadro a mais estraga um corte. Um segundo de atraso estraga um som. Levei essa atenção para o código
          e para o suporte: gosto de achar o que está errado e deixar funcionando bem.
        </p>
        <ul className="trajetoria">
          {trajetoria.map(([titulo, quando, texto], i) => (
            <li key={titulo} className={aberto === i ? 'aberto' : ''}>
              <button type="button" aria-expanded={aberto === i} onClick={() => setAberto(aberto === i ? -1 : i)}>
                <strong>{titulo}</strong>
                <span>{quando}</span>
              </button>
              <AnimatePresence initial={false}>
                {aberto === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p>{texto}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
        <a href="curriculo.html" className="botao botao-vazado">Ver currículo</a>
      </div>
    </section>
  );
}
