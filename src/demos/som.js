// Os sons são criados pelo navegador, sem nenhum arquivo de áudio.
let audio;

function volume(inicio, valor, duracao) {
  const ganho = audio.createGain();
  ganho.gain.setValueAtTime(valor, inicio);
  ganho.gain.exponentialRampToValueAtTime(0.001, inicio + duracao);
  ganho.connect(audio.destination);
  return ganho;
}

function nota(tipo, de, ate, valor, duracao) {
  const agora = audio.currentTime;
  const oscilador = audio.createOscillator();
  oscilador.type = tipo;
  oscilador.frequency.setValueAtTime(de, agora);
  oscilador.frequency.exponentialRampToValueAtTime(ate, agora + duracao * 0.5);
  oscilador.connect(volume(agora, valor, duracao));
  oscilador.start(agora);
  oscilador.stop(agora + duracao);
}

function chiado(corte, valor, duracao) {
  const agora = audio.currentTime;
  const pedaco = audio.createBuffer(1, audio.sampleRate * duracao, audio.sampleRate);
  const amostras = pedaco.getChannelData(0);
  for (let i = 0; i < amostras.length; i++) amostras[i] = Math.random() * 2 - 1;
  const fonte = audio.createBufferSource();
  fonte.buffer = pedaco;
  const filtro = audio.createBiquadFilter();
  filtro.type = 'highpass';
  filtro.frequency.value = corte;
  fonte.connect(filtro).connect(volume(agora, valor, duracao));
  fonte.start(agora);
}

const NOTAS_BAIXO = [55, 55, 65.4, 65.4, 49, 73.4, 49, 55];

export function tocarSom(canal, passo) {
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  if (canal === 'bumbo') nota('sine', 150, 42, 0.7, 0.32);
  if (canal === 'caixa') {
    chiado(1200, 0.28, 0.18);
    nota('triangle', 210, 120, 0.25, 0.12);
  }
  if (canal === 'chimbal') chiado(8000, 0.1, 0.05);
  if (canal === 'baixo') nota('sawtooth', NOTAS_BAIXO[passo], NOTAS_BAIXO[passo], 0.16, 0.28);
}
