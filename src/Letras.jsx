import { useEffect, useRef } from 'react';

// Cada letra engorda conforme o mouse chega perto. Usa o eixo de peso da fonte variável.
export default function Letras({ linhas }) {
  const titulo = useRef(null);

  useEffect(() => {
    const letras = [...titulo.current.querySelectorAll('.letra')];
    const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (parado || !matchMedia('(hover: hover)').matches) return;

    let quadro = 0;
    function mover(evento) {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        const caixas = letras.map(letra => letra.getBoundingClientRect());
        letras.forEach((letra, i) => {
          const c = caixas[i];
          const distancia = Math.hypot(evento.clientX - c.x - c.width / 2, evento.clientY - c.y - c.height / 2);
          const forca = Math.max(0, 1 - distancia / 260);
          letra.style.setProperty('--peso', Math.round(760 - forca * 560));
          letra.style.setProperty('--sobe', `${(-forca * 0.09).toFixed(3)}em`);
        });
      });
    }
    window.addEventListener('pointermove', mover);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('pointermove', mover);
    };
  }, []);

  let ordem = 0;
  return (
    <h1 ref={titulo} aria-label={linhas.join(' ')}>
      {linhas.map(linha => (
        <span className="linha" key={linha} aria-hidden="true">
          {linha.split(' ').map((palavra, p) => (
            <span className="palavra" key={p}>
              {[...palavra].map((letra, i) => (
                <span className="letra" key={i} style={{ '--i': ordem++ }}>{letra}</span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
