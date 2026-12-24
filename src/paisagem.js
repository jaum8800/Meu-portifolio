// Desenha as camadas da abertura. Tudo é gerado por código, sem imagens.
export const LARGURA = 1800;
export const ALTURA = 900;

// Sorteio com semente: a paisagem sai igual em toda visita
function sorteio(semente) {
  let s = semente;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Divide a linha ao meio várias vezes, deslocando cada ponto: vira montanha
export function montanha(semente, base, relevo, detalhes = 7) {
  const r = sorteio(semente);
  let pontos = [base + (r() - 0.5) * relevo, base + (r() - 0.5) * relevo];
  let forca = relevo;
  for (let n = 0; n < detalhes; n++) {
    pontos = pontos.flatMap((y, i) => (
      i === pontos.length - 1 ? [y] : [y, (y + pontos[i + 1]) / 2 + (r() - 0.5) * forca]
    ));
    forca *= 0.54;
  }
  const passo = LARGURA / (pontos.length - 1);
  return `M0 ${ALTURA}${pontos.map((y, i) => `L${(i * passo).toFixed(1)} ${y.toFixed(1)}`).join('')}L${LARGURA} ${ALTURA}Z`;
}

function pinheiro(x, y, h) {
  let desenho = `M${x - h * 0.03} ${y}V${y - h * 0.2}`;
  const andares = 5;
  for (let i = 0; i < andares; i++) {
    const meia = h * 0.23 * (1 - i / (andares + 0.6));
    const baixo = y - h * (0.12 + i * 0.165);
    desenho += `M${(x - meia).toFixed(1)} ${baixo.toFixed(1)}L${x.toFixed(1)} ${(baixo - h * 0.34).toFixed(1)}L${(x + meia).toFixed(1)} ${baixo.toFixed(1)}Z`;
  }
  return desenho;
}

// Morro com pinheiros. "chao" diz a altura do terreno em cada x.
export function floresta(semente, chao, espaco, menor, maior, pular = () => false) {
  const r = sorteio(semente);
  let morro = `M0 ${ALTURA}`;
  for (let x = 0; x <= LARGURA; x += 30) morro += `L${x} ${chao(x).toFixed(1)}`;
  let arvores = '';
  for (let x = -20; x < LARGURA + 20; x += espaco * (0.45 + r())) {
    if (!pular(x)) arvores += pinheiro(x, chao(x) + 8, menor + r() * (maior - menor));
  }
  return `${morro}L${LARGURA} ${ALTURA}Z${arvores}`;
}

export function cidade(semente, base) {
  const r = sorteio(semente);
  let predios = '';
  const janelas = [];
  for (let x = 560; x < 1330;) {
    const centro = 1 - Math.abs(x - 945) / 385;
    const l = 18 + r() * 26;
    const h = 26 + centro * 120 * (0.45 + r() * 0.75);
    predios += `M${x.toFixed(0)} ${base}v${-h.toFixed(0)}h${l.toFixed(0)}v${h.toFixed(0)}z`;
    if (r() > 0.72) predios += `M${(x + l / 2).toFixed(0)} ${(base - h).toFixed(0)}v-22h2v22z`;
    for (let jy = base - h + 7; jy < base - 6; jy += 9) {
      for (let jx = x + 4; jx < x + l - 5; jx += 7) if (r() > 0.62) janelas.push([jx, jy, r()]);
    }
    x += l + r() * 7;
  }
  return { predios, janelas };
}

export const estrelas = (r => Array.from({ length: 170 }, () => ({
  x: r() * LARGURA, y: r() * 560, raio: 0.6 + r() ** 3 * 2, fase: r()
})))(sorteio(91));
