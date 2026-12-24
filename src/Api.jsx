import { Fragment, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { respostas } from './dados.js';

const ROTAS = Object.keys(respostas);
const NAO_ACHOU = { erro: 'Rota não encontrada', tente: ROTAS };

// Pinta o JSON sem usar innerHTML
function pintar(json) {
  return json.split(/("[^"]*"(?:\s*:)?|\b(?:true|false)\b)/).map((parte, i) => {
    if (/^".*:$/.test(parte)) return <span key={i} className="json-chave">{parte}</span>;
    if (/^("|true|false)/.test(parte)) return <span key={i} className="json-valor">{parte}</span>;
    return <Fragment key={i}>{parte}</Fragment>;
  });
}

export default function Api() {
  const [rota, setRota] = useState('/sobre');
  const [texto, setTexto] = useState('/sobre');
  const [letras, setLetras] = useState(0);
  const area = useRef(null);
  const visivel = useInView(area, { once: true, amount: 0.4 });
  const semMovimento = useReducedMotion();

  const achou = Object.hasOwn(respostas, rota);
  const json = JSON.stringify(achou ? respostas[rota] : NAO_ACHOU, null, 2);

  useEffect(() => {
    if (!visivel) return;
    if (semMovimento) {
      setLetras(json.length);
      return;
    }
    setLetras(0);
    const relogio = setInterval(() => {
      setLetras(n => {
        if (n >= json.length) clearInterval(relogio);
        return n + 7;
      });
    }, 16);
    return () => clearInterval(relogio);
  }, [json, visivel, semMovimento]);

  function pedir(nova) {
    const limpa = `/${nova.trim().toLowerCase().replace(/^\/+|\/+$/g, '')}`;
    setRota(limpa);
    setTexto(limpa);
  }

  return (
    <section className="api" id="api" ref={area}>
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <h2>Pergunte para a minha API</h2>
        <p>Escolha uma rota ou digite outra. É uma simulação que roda no seu navegador, sem servidor.</p>
        <div className="api-rotas">
          {ROTAS.map(r => (
            <button type="button" key={r} aria-pressed={r === rota} onClick={() => pedir(r)}><b>GET</b> {r}</button>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="api-janela"
        initial={{ opacity: 0, y: 70, rotate: 3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 130, damping: 17 }}
      >
        <form onSubmit={evento => { evento.preventDefault(); pedir(texto); }}>
          <b>GET</b>
          <input value={texto} onChange={evento => setTexto(evento.target.value)} aria-label="Rota" autoCapitalize="off" autoComplete="off" spellCheck="false" maxLength="40" />
          <button type="submit" className="botao">Enviar</button>
        </form>
        <p className={achou ? 'api-status' : 'api-status api-erro'} role="status">{achou ? '200 OK' : '404 Not Found'}</p>
        <pre tabIndex="0" aria-label="Resposta">{pintar(json.slice(0, letras))}</pre>
      </motion.div>
    </section>
  );
}
