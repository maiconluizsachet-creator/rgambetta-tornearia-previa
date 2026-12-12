/* R Gambetta Tornearia · engrenagens 3D do topo (Three.js)
   Coroa de bronze + pinhão de aço engrenados (relação real de dentes), girando com o tempo e com o scroll, seguindo o mouse. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const canvas = document.getElementById('gear3d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
try { init(); } catch (e) { console.warn('3D indisponível', e); canvas.remove(); }

function gearShape(Z, m, holeR, spokes = 0) {
  const rp = m * Z / 2, ra = rp + m, rf = rp - 1.25 * m, t = Math.PI * 2 / Z;
  const s = new THREE.Shape();
  const P = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  for (let i = 0; i < Z; i++) {
    const a = i * t;
    const pts = [[rf, a - .5 * t], [rf, a - .27 * t], [rp, a - .2 * t], [ra, a - .1 * t], [ra, a + .1 * t], [rp, a + .2 * t], [rf, a + .27 * t]];
    pts.forEach(([r, ang], k) => { const [x, y] = P(r, ang); (i === 0 && k === 0) ? s.moveTo(x, y) : s.lineTo(x, y); });
  }
  s.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, holeR, 0, Math.PI * 2, true); s.holes.push(hole);
  if (spokes) { // janelas de alívio
    const r1 = holeR * 1.9, r2 = rf * .78;
    for (let i = 0; i < spokes; i++) {
      const a0 = i * Math.PI * 2 / spokes + .18, a1 = (i + 1) * Math.PI * 2 / spokes - .18;
      const w = new THREE.Path();
      w.absarc(0, 0, r2, a0, a1, false); w.absarc(0, 0, r1, a1, a0, true); w.closePath();
      s.holes.push(w);
    }
  }
  return s;
}

function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 400);
  cam.position.set(0, 0, 120);

  const bronze = new THREE.MeshStandardMaterial({ color: 0xc79a3e, metalness: 1, roughness: .28 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 1, roughness: .22 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a2e36, metalness: .9, roughness: .5 });
  const ext = (shape, depth) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: .6, bevelSize: .5, bevelSegments: 2, curveSegments: 24 }); g.center(); return g; };

  const m = 1.6, Z1 = 36, Z2 = 14;
  const rig = new THREE.Group(); scene.add(rig);
  const g1 = new THREE.Mesh(ext(gearShape(Z1, m, 5.5, 6), 9), bronze);
  const g2 = new THREE.Mesh(ext(gearShape(Z2, m, 3.2), 14), steel);
  const hub1 = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 13, 48, 1, true), bronze); hub1.rotation.x = Math.PI / 2;
  const shaft1 = new THREE.Mesh(new THREE.CylinderGeometry(5.4, 5.4, 34, 32), steel); shaft1.rotation.x = Math.PI / 2;
  const shaft2 = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 40, 32), dark); shaft2.rotation.x = Math.PI / 2;
  const a = m * (Z1 + Z2) / 2; // distância entre centros
  const p1 = new THREE.Group(), p2 = new THREE.Group();
  p1.add(g1, hub1, shaft1); p2.add(g2, shaft2);
  const thc = -.55; p2.position.set(a * Math.cos(thc), a * Math.sin(thc), 0);
  rig.add(p1, p2);
  // terceira engrenagem pequena ao fundo
  const g3 = new THREE.Mesh(ext(gearShape(20, 1.2, 3, 5), 5), dark);
  g3.position.set(-34, 26, -30); rig.add(g3);

  scene.add(new THREE.AmbientLight(0xffffff, .25));
  const key = new THREE.DirectionalLight(0xffe2a8, 2.2); key.position.set(40, 50, 60); scene.add(key);
  const rim = new THREE.PointLight(0xff8a3a, 900, 200); rim.position.set(-30, -40, 40); scene.add(rim);

  let w = 0, h = 0;
  function size() {
    w = canvas.clientWidth; h = canvas.clientHeight; renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    const mobile = w < 900;
    rig.position.set(mobile ? 6 : 46, mobile ? -22 : 0, 0);
    rig.scale.setScalar(mobile ? .5 : .68);
  }
  size(); addEventListener('resize', size);

  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  const t1 = Math.PI * 2 / Z1, t2 = Math.PI * 2 / Z2;
  const phase = thc + Math.PI + t2 * (thc / t1 - .5); // dente da coroa entra no vão do pinhão
  const clock = new THREE.Clock(); let ang = 0;
  (function loop() {
    const dt = Math.min(.05, clock.getDelta());
    const visible = scrollY < innerHeight * 1.3;
    if (visible) {
      ang += (reduce ? 0 : dt * .25) ; const scr = scrollY * .004;
      const A = ang + scr;
      g1.rotation.z = A; hub1.rotation.y = A;
      g2.rotation.z = -A * Z1 / Z2 + phase;
      g3.rotation.z = -A * 1.8;
      tx += (mx - tx) * .05; ty += (my - ty) * .05;
      rig.rotation.y = -.45 + tx * .5; rig.rotation.x = .18 + ty * .35;
      renderer.render(scene, cam);
    }
    requestAnimationFrame(loop);
  })();
}
