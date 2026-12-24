import { useState } from 'react';
import { motion } from 'motion/react';
import { EMAIL, GITHUB, LINKEDIN } from './dados.js';

export default function Contato() {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <footer className="contato" id="contato">
      <motion.div
        className="contato-caixa"
        initial={{ y: 90, scale: 0.92 }}
        whileInView={{ y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      >
        <h2>Bora trabalhar junto?</h2>
        <p>Desenvolvimento júnior, suporte ou service desk. Me chama por e-mail.</p>
        <a className="contato-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="acoes">
          <motion.button type="button" className="botao botao-claro" onClick={copiar} whileTap={{ scale: 0.92 }} aria-live="polite">
            {copiado ? 'Copiado!' : 'Copiar e-mail'}
          </motion.button>
          <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
          <a href="curriculo.html">Currículo</a>
        </div>
      </motion.div>
    </footer>
  );
}
