import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// A tela do computador é um canvas com um rosto que olha para o mouse
function criarRosto() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const c = canvas.getContext('2d');
  const textura = new THREE.CanvasTexture(canvas);
  textura.colorSpace = THREE.SRGBColorSpace;
  let anterior = '';

  function desenhar(olhar, humor, piscando) {
    const ox = Math.round(olhar.x * 16);
    const oy = Math.round(olhar.y * 10);
    const chave = [ox, oy, humor, piscando].join();
    if (chave === anterior) return;
    anterior = chave;
    c.fillStyle = '#16060a';
    c.fillRect(0, 0, 256, 192);
    c.fillStyle = c.strokeStyle = '#ff5b62';
    c.lineWidth = 11;
    c.lineCap = 'round';
    for (const x of [82, 174]) {
      c.beginPath();
      if (humor === 'tonto') {
        c.moveTo(x - 15, 62); c.lineTo(x + 15, 92);
        c.moveTo(x + 15, 62); c.lineTo(x - 15, 92);
        c.stroke();
      } else if (piscando) {
        c.moveTo(x - 15 + ox, 80); c.lineTo(x + 15 + ox, 80);
        c.stroke();
      } else {
        c.roundRect(x - 13 + ox, 54 + oy, 26, 44, 13);
        c.fill();
      }
    }
    c.beginPath();
    if (humor === 'calmo') c.arc(128 + ox, 120 + oy, 26, 0.25, Math.PI - 0.25);
    else c.ellipse(128 + ox, 142 + oy, 14, humor === 'tonto' ? 9 : 17, 0, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = 'rgba(0,0,0,.2)';
    for (let y = 0; y < 192; y += 6) c.fillRect(0, y, 256, 2);
    textura.needsUpdate = true;
  }
  return { textura, desenhar };
}

function criarComputador(rosto) {
  const grupo = new THREE.Group();
  const vermelho = new THREE.MeshPhysicalMaterial({ color: '#e3202c', roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.2 });
  const preto = new THREE.MeshStandardMaterial({ color: '#1c1417', roughness: 0.55 });
  const claro = new THREE.MeshStandardMaterial({ color: '#fbeeee', roughness: 0.5 });
  const tela = new THREE.MeshBasicMaterial({ map: rosto.textura, toneMapped: false });
  const peca = (geometria, material, x, y, z) => {
    const malha = new THREE.Mesh(geometria, material);
    malha.position.set(x, y, z);
    malha.castShadow = true;
    grupo.add(malha);
  };
  peca(new RoundedBoxGeometry(2.3, 1.9, 1.7, 6, 0.24), vermelho, 0, 0.14, 0);
  peca(new RoundedBoxGeometry(1.84, 1.38, 0.2, 5, 0.09), preto, 0, 0.24, 0.8);
  peca(new THREE.PlaneGeometry(1.6, 1.2), tela, 0, 0.25, 0.906);
  peca(new RoundedBoxGeometry(1.7, 0.26, 1.4, 4, 0.1), preto, 0, -0.93, 0);
  peca(new THREE.BoxGeometry(0.52, 0.06, 0.05), preto, 0.62, -0.63, 0.85);
  peca(new THREE.SphereGeometry(0.05, 16, 12), claro, -0.92, -0.63, 0.84);
  for (let i = 0; i < 5; i++) peca(new THREE.BoxGeometry(1.3, 0.05, 0.05), preto, 0, 0.62 - i * 0.22, -0.84);
  return grupo;
}

function criarTecla(texto, clara) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d');
  c.fillStyle = clara ? '#f7e9e9' : '#2a1d21';
  c.fillRect(0, 0, 128, 128);
  c.fillStyle = clara ? '#1a0d10' : '#ff5b62';
  c.font = `800 ${texto.length > 1 ? 50 : 76}px Archivo, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(texto, 64, 68);
  const face = new THREE.CanvasTexture(canvas);
  face.colorSpace = THREE.SRGBColorSpace;
  const grupo = new THREE.Group();
  const corpo = new THREE.Mesh(
    new RoundedBoxGeometry(0.66, 0.66, 0.52, 4, 0.12),
    new THREE.MeshStandardMaterial({ color: clara ? '#f7e9e9' : '#2a1d21', roughness: 0.45 })
  );
  corpo.castShadow = true;
  const letra = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshStandardMaterial({ map: face, roughness: 0.5 }));
  letra.position.z = 0.262;
  grupo.add(corpo, letra);
  return grupo;
}

export default function Computador() {
  const area = useRef(null);

  useEffect(() => {
    const caixa = area.current;
    let render;
    try {
      render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // sem suporte a 3D, a página segue normal
    }
    render.setPixelRatio(Math.min(devicePixelRatio, 2));
    render.shadowMap.enabled = true;
    caixa.append(render.domElement);
    const tela = render.domElement;

    const cena = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(render);
    cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    cena.environmentIntensity = 0.45;
    const luz = new THREE.DirectionalLight('#ffffff', 2);
    luz.position.set(-3, 7, 6);
    luz.castShadow = true;
    luz.shadow.mapSize.set(1024, 1024);
    Object.assign(luz.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
    const contraluz = new THREE.DirectionalLight('#ff2d3a', 3);
    contraluz.position.set(5, 2, -4);
    cena.add(luz, contraluz);
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);

    // ---- física ----
    const mundo = new CANNON.World({ gravity: new CANNON.Vec3(0, -16, 0) });
    mundo.allowSleep = true;
    mundo.defaultContactMaterial.friction = 0.35;
    mundo.defaultContactMaterial.restitution = 0.42;
    const parede = (x, y, z, rx, ry) => {
      const corpo = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
      corpo.position.set(x, y, z);
      corpo.quaternion.setFromEuler(rx, ry, 0);
      mundo.addBody(corpo);
      return corpo;
    };
    const chao = parede(0, 0, 0, -Math.PI / 2, 0);
    const teto = parede(0, 0, 0, Math.PI / 2, 0);
    const esquerda = parede(0, 0, 0, 0, Math.PI / 2);
    const direita = parede(0, 0, 0, 0, -Math.PI / 2);
    parede(0, 0, -1.25, 0, 0);
    parede(0, 0, 1.45, 0, Math.PI);

    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), new THREE.ShadowMaterial({ opacity: 0.55 }));
    sombra.rotation.x = -Math.PI / 2;
    sombra.receiveShadow = true;
    cena.add(sombra);

    const rosto = criarRosto();
    const pecas = [];
    function adicionar(visual, meia, massa, x, y, giro) {
      const corpo = new CANNON.Body({ mass: massa, shape: new CANNON.Box(new CANNON.Vec3(...meia)), angularDamping: 0.25, linearDamping: 0.05 });
      corpo.position.set(x, y, 0);
      corpo.quaternion.setFromEuler(0, giro, 0);
      corpo.sleepSpeedLimit = 0.15;
      mundo.addBody(corpo);
      cena.add(visual);
      visual.userData.corpo = corpo;
      pecas.push(visual);
      return corpo;
    }
    const pc = adicionar(criarComputador(rosto), [1.15, 1.06, 0.86], 5, 0.1, 1.2, -0.28);
    ['T', 'I', '{ }', 'V'].forEach((texto, i) => {
      adicionar(criarTecla(texto, i % 2 === 1), [0.33, 0.33, 0.26], 0.5, [-1.9, 1.9, 1.7, -1.7][i], [0.5, 0.6, 2.6, 2.8][i], i * 0.3 - 0.4);
    });

    let meiaL = 3;
    let meiaA = 2.6;
    function ajustar() {
      const { width, height } = caixa.getBoundingClientRect();
      if (!width || !height) return;
      render.setSize(width, height);
      camera.aspect = width / height;
      // Cabe sempre pelo menos 5,6 x 5,2 unidades na tela
      const tangente = Math.tan(THREE.MathUtils.degToRad(16));
      const distancia = Math.max(2.6 / tangente, 2.8 / (tangente * camera.aspect));
      camera.position.set(0, 0.5, distancia + 1);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      meiaA = tangente * distancia;
      meiaL = meiaA * camera.aspect;
      chao.position.y = sombra.position.y = -meiaA + 0.35;
      teto.position.y = meiaA + 1.2;
      esquerda.position.x = -meiaL + 0.05;
      direita.position.x = meiaL - 0.05;
      for (const { userData: { corpo } } of pecas) {
        corpo.position.x = THREE.MathUtils.clamp(corpo.position.x, -meiaL + 1, meiaL - 1);
        corpo.wakeUp();
      }
    }
    const observador = new ResizeObserver(ajustar);
    observador.observe(caixa);
    ajustar();

    // ---- mouse e toque ----
    const olhar = { x: 0, y: 0 };
    const ponteiro = new THREE.Vector2();
    const raio = new THREE.Raycaster();
    const plano = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const ponto = new THREE.Vector3();
    const mao = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, collisionFilterGroup: 0, collisionFilterMask: 0 });
    mundo.addBody(mao);
    let presa = null; // peça na mão
    let molaPresa = null;
    let tonto = 0;

    function mirar(evento) {
      const c = tela.getBoundingClientRect();
      ponteiro.set(((evento.clientX - c.x) / c.width) * 2 - 1, -((evento.clientY - c.y) / c.height) * 2 + 1);
      olhar.x = THREE.MathUtils.clamp(ponteiro.x, -1, 1);
      olhar.y = THREE.MathUtils.clamp(-ponteiro.y, -1, 1);
      raio.setFromCamera(ponteiro, camera);
    }
    function pegaAlgo() {
      const alvo = raio.intersectObjects(pecas, true)[0];
      if (!alvo) return null;
      let peca = alvo.object;
      while (!peca.userData.corpo) peca = peca.parent;
      return { corpo: peca.userData.corpo, ponto: alvo.point };
    }
    function pegar(evento) {
      mirar(evento);
      const alvo = pegaAlgo();
      if (!alvo) return;
      evento.preventDefault();
      tela.setPointerCapture(evento.pointerId);
      presa = alvo.corpo;
      presa.wakeUp();
      presa.allowSleep = false;
      presa.angularDamping = 0.85;
      plano.constant = -alvo.ponto.z;
      const p = new CANNON.Vec3(alvo.ponto.x, alvo.ponto.y, alvo.ponto.z);
      mao.position.copy(p);
      molaPresa = new CANNON.PointToPointConstraint(presa, presa.pointToLocalFrame(p), mao, new CANNON.Vec3(), presa.mass * 90);
      mundo.addConstraint(molaPresa);
    }
    function mover(evento) {
      mirar(evento);
      if (!presa) {
        if (evento.pointerType === 'mouse' && evento.target === tela) tela.style.cursor = pegaAlgo() ? 'grab' : '';
        return;
      }
      tela.style.cursor = 'grabbing';
      if (!raio.ray.intersectPlane(plano, ponto)) return;
      mao.position.x = THREE.MathUtils.clamp(ponto.x, -meiaL + 0.3, meiaL - 0.3);
      mao.position.y = THREE.MathUtils.clamp(ponto.y, chao.position.y + 0.2, meiaA);
    }
    function soltar() {
      if (!presa) return;
      mundo.removeConstraint(molaPresa);
      presa.allowSleep = true;
      presa.angularDamping = 0.25;
      const limite = 17;
      const v = presa.velocity.length();
      if (v > limite) presa.velocity.scale(limite / v, presa.velocity);
      presa = null;
      tela.style.cursor = '';
    }
    // No celular, tocar em uma peça segura a página; fora dela, rola normal
    function segurarRolagem(evento) {
      const t = evento.touches[0];
      mirar(t);
      if (pegaAlgo()) evento.preventDefault();
    }
    tela.addEventListener('pointerdown', pegar);
    tela.addEventListener('touchstart', segurarRolagem, { passive: false });
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
    pc.addEventListener('collide', evento => {
      if (Math.abs(evento.contact.getImpactVelocityAlongNormal()) > 9) tonto = 1.3;
    });

    // Se cair de lado e parar, ele dá um pulo e volta a ficar em pé
    const emPe = new CANNON.Quaternion().setFromEuler(0, -0.28, 0);
    const DURACAO = 0.6;
    let deitado = 0;
    let levantando = 0;
    const comoCaiu = new CANNON.Quaternion();
    function levantar(passo) {
      if (presa === pc) deitado = levantando = 0;
      if (levantando > 0) {
        levantando = Math.max(0, levantando - passo);
        comoCaiu.slerp(emPe, 1 - levantando / DURACAO, pc.quaternion);
        pc.angularVelocity.setZero();
        return;
      }
      const cima = pc.quaternion.vmult(new CANNON.Vec3(0, 1, 0)).y;
      const frente = pc.quaternion.vmult(new CANNON.Vec3(0, 0, 1)).z;
      const torto = cima < 0.985 || frente < 0.6;
      deitado = presa !== pc && torto && pc.velocity.length() < 0.6 ? deitado + passo : 0;
      if (deitado < 0.9) return;
      deitado = 0;
      levantando = DURACAO;
      comoCaiu.copy(pc.quaternion);
      pc.wakeUp();
      pc.velocity.set(0, 5.6, 0);
      // Tira as teclas de baixo, senão ele cai torto de novo.
      for (const { userData } of pecas) {
        const { corpo } = userData;
        const lado = corpo.position.x - pc.position.x;
        if (corpo === pc || Math.abs(lado) > 1.6) continue;
        const livre = pc.position.x > meiaL * 0.4 ? -1 : pc.position.x < -meiaL * 0.4 ? 1 : Math.sign(lado) || 1;
        corpo.wakeUp();
        corpo.velocity.set(livre * 6, 2, 0);
      }
    }

    let anterior = performance.now();
    function desenhar(agora) {
      const passo = Math.min((agora - anterior) / 1000, 0.05);
      anterior = agora;
      mundo.step(1 / 120, passo, 8);
      levantar(passo);
      tonto = Math.max(0, tonto - passo);
      for (const peca of pecas) {
        const { corpo } = peca.userData;
        if (Math.abs(corpo.position.x) > meiaL + 2 || Math.abs(corpo.position.y) > meiaA + 4) {
          corpo.position.set(0, 1, 0);
          corpo.velocity.setZero();
        }
        peca.position.copy(corpo.position);
        peca.quaternion.copy(corpo.quaternion);
      }
      rosto.desenhar(olhar, tonto ? 'tonto' : presa === pc ? 'susto' : 'calmo', agora % 3800 < 130);
      render.render(cena, camera);
    }
    const vista = new IntersectionObserver(([item]) => {
      anterior = performance.now();
      render.setAnimationLoop(item.isIntersecting ? desenhar : null);
    });
    vista.observe(caixa);

    return () => {
      render.setAnimationLoop(null);
      vista.disconnect();
      observador.disconnect();
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerup', soltar);
      window.removeEventListener('pointercancel', soltar);
      cena.traverse(item => {
        item.geometry?.dispose();
        item.material?.map?.dispose();
        item.material?.dispose();
      });
      pmrem.dispose();
      render.dispose();
      tela.remove();
    };
  }, []);

  return <div className="computador" ref={area} />;
}
