import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

function formaPlay() {
  const forma = new THREE.Shape();
  const pontos = [[-0.75, -1], [1.05, 0], [-0.75, 1]].map(([x, y]) => new THREE.Vector2(x, y));
  const raio = 0.38;
  // Triângulo com os cantos arredondados
  pontos.forEach((ponto, i) => {
    const antes = pontos[(i + 2) % 3];
    const depois = pontos[(i + 1) % 3];
    const entra = ponto.clone().add(antes.clone().sub(ponto).setLength(raio));
    const sai = ponto.clone().add(depois.clone().sub(ponto).setLength(raio));
    if (i === 0) forma.moveTo(entra.x, entra.y);
    else forma.lineTo(entra.x, entra.y);
    forma.quadraticCurveTo(ponto.x, ponto.y, sai.x, sai.y);
  });
  forma.closePath();
  const geometria = new THREE.ExtrudeGeometry(forma, {
    depth: 0.35, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 10, curveSegments: 20
  });
  return geometria.center();
}

const CORES = ['#ff4a36', '#c9f24e', '#b79bff', '#ffb12b', '#6fd2ff', '#ff8fc0'];

// [geometria, cor, posição, tamanho]
function objetos() {
  return [
    [formaPlay(), 0, [0, 0, 0.3], 1.25],
    [new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.2), 1, [-1.9, 1.55, -0.6], 0.85],
    [new THREE.TorusGeometry(0.62, 0.27, 28, 64), 2, [1.95, 1.35, -0.5], 1],
    [new THREE.SphereGeometry(0.62, 48, 32), 3, [1.75, -1.5, 0], 0.95],
    [new THREE.CapsuleGeometry(0.34, 0.85, 12, 32), 4, [-1.85, -1.45, -0.2], 1]
  ];
}

export default function Cena() {
  const area = useRef(null);

  useEffect(() => {
    const caixa = area.current;
    let render;
    try {
      render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // sem placa de vídeo a página segue normal, só sem o 3D
    }
    render.setPixelRatio(Math.min(devicePixelRatio, 2));
    caixa.append(render.domElement);

    const cena = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(render);
    cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    cena.environmentIntensity = 0.42;
    const luz = new THREE.DirectionalLight('#ffffff', 1.9);
    luz.position.set(3, 5, 4);
    cena.add(luz);

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    const grupo = new THREE.Group();
    cena.add(grupo);

    const pecas = objetos().map(([geometria, cor, posicao, tamanho], i) => {
      const material = new THREE.MeshPhysicalMaterial({
        color: CORES[cor], roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15
      });
      const peca = new THREE.Mesh(geometria, material);
      peca.position.set(...posicao);
      peca.scale.setScalar(0);
      Object.assign(peca.userData, { base: posicao, tamanho, cor, fase: i * 1.7, pulo: 0, velocidade: 0 });
      if (i) peca.rotation.set(i, i * 0.6, 0);
      grupo.add(peca);
      return peca;
    });

    function ajustar() {
      const { width, height } = caixa.getBoundingClientRect();
      render.setSize(width, height);
      camera.aspect = width / height;
      // Afasta a câmera o bastante para caber tudo, na altura e na largura
      camera.position.z = Math.max(8.6, 9.6 / camera.aspect);
      camera.updateProjectionMatrix();
    }
    const observador = new ResizeObserver(ajustar);
    observador.observe(caixa);
    ajustar();

    const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0, y: 0 };
    const giro = { x: 0, y: 0, vx: 0, vy: 0 };
    let arrasto = null;

    function apontar(evento) {
      mouse.x = (evento.clientX / innerWidth) * 2 - 1;
      mouse.y = (evento.clientY / innerHeight) * 2 - 1;
      if (!arrasto) return;
      giro.vy = (evento.clientX - arrasto.x) * 0.006;
      giro.vx = (evento.clientY - arrasto.y) * 0.006;
      arrasto.andou += Math.abs(evento.clientX - arrasto.x) + Math.abs(evento.clientY - arrasto.y);
      arrasto.x = evento.clientX;
      arrasto.y = evento.clientY;
    }
    function pegar(evento) {
      arrasto = { x: evento.clientX, y: evento.clientY, andou: 0 };
    }
    function soltar(evento) {
      if (!arrasto) return;
      const clicou = arrasto.andou < 6 && evento.type === 'pointerup';
      arrasto = null;
      if (!clicou) return;
      const c = render.domElement.getBoundingClientRect();
      const ponto = new THREE.Vector2(
        ((evento.clientX - c.x) / c.width) * 2 - 1,
        -((evento.clientY - c.y) / c.height) * 2 + 1
      );
      const raio = new THREE.Raycaster();
      raio.setFromCamera(ponto, camera);
      const alvo = raio.intersectObjects(pecas)[0]?.object;
      if (!alvo) return;
      alvo.userData.velocidade = 9;
      alvo.userData.cor = (alvo.userData.cor + 1) % CORES.length;
      alvo.material.color.set(CORES[alvo.userData.cor]);
    }
    render.domElement.addEventListener('pointerdown', pegar);
    window.addEventListener('pointermove', apontar);
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);

    const inicio = performance.now();
    let anterior = inicio;
    function desenhar(agora) {
      const tempo = (agora - inicio) / 1000;
      const passo = Math.min((agora - anterior) / 1000, 0.05);
      anterior = agora;

      giro.x += giro.vx;
      giro.y += giro.vy;
      giro.vx *= 0.94;
      giro.vy *= 0.94;
      if (!arrasto) giro.x *= 0.985;
      grupo.rotation.x = giro.x + mouse.y * 0.18;
      grupo.rotation.y = giro.y + mouse.x * 0.3 - 0.2;

      pecas.forEach((peca, i) => {
        const d = peca.userData;
        // Mola simples: o clique dá velocidade e a peça volta sozinha
        d.velocidade += (-d.pulo * 130 - d.velocidade * 9) * passo;
        d.pulo += d.velocidade * passo;
        const entrada = parado ? 1 : THREE.MathUtils.clamp((tempo - 0.25 - i * 0.12) / 0.7, 0, 1);
        const cresce = 1 - (1 - entrada) ** 3;
        peca.scale.setScalar(d.tamanho * cresce * (1 + d.pulo * 0.5));
        if (parado) return;
        peca.position.y = d.base[1] + Math.sin(tempo * 0.9 + d.fase) * 0.14;
        if (i) {
          peca.rotation.x += passo * (0.25 + d.pulo * 6);
          peca.rotation.y += passo * 0.35;
        } else {
          peca.rotation.y = Math.sin(tempo * 0.6) * 0.25 + d.pulo * 3;
        }
      });
      render.render(cena, camera);
    }

    // Só desenha enquanto está na tela
    const vista = new IntersectionObserver(([item]) => {
      anterior = performance.now();
      render.setAnimationLoop(item.isIntersecting ? desenhar : null);
    });
    vista.observe(caixa);

    return () => {
      render.setAnimationLoop(null);
      vista.disconnect();
      observador.disconnect();
      window.removeEventListener('pointermove', apontar);
      window.removeEventListener('pointerup', soltar);
      window.removeEventListener('pointercancel', soltar);
      pecas.forEach(peca => {
        peca.geometry.dispose();
        peca.material.dispose();
      });
      pmrem.dispose();
      render.dispose();
      render.domElement.remove();
    };
  }, []);

  return <div className="cena" ref={area} />;
}
