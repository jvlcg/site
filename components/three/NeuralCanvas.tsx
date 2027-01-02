"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { useTilt, type TiltRef } from "./useTilt";

/**
 * Rede neural / sinapses — assinatura visual do site. Conexões em 3D com
 * SINAIS pulsando pelas arestas, com halo no tema escuro, e reação a mouse /
 * toque / giroscópio. Cenografia procedural (sem assets).
 */

/**
 * `brilho` é a opacidade dos pontos. Abaixo de 1024 px o texto fica em cima da
 * rede, e um ponto forte passando atrás do parágrafo baixava o contraste da
 * letra para 3:1.
 */
type Tier = { nodes: number; signals: number; dpr: [number, number]; brilho: number };

function tierFor(width: number): Tier {
  if (width < 768) return { nodes: 60, signals: 26, dpr: [1, 1.3], brilho: 0.5 };
  if (width < 1024) return { nodes: 84, signals: 36, dpr: [1, 1.6], brilho: 0.5 };
  return { nodes: 112, signals: 52, dpr: [1, 1.8], brilho: 1 };
}

/** Um ponto redondo de borda macia. Sem textura, o `points` desenha quadrados. */
function pontoMacio(paradas: [posicao: number, opacidade: number][]): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  paradas.forEach(([posicao, opacidade]) => g.addColorStop(posicao, `rgba(255,255,255,${opacidade})`));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function fibSphere(n: number, r: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push(new THREE.Vector3(Math.cos(th) * rad, y, Math.sin(th) * rad).multiplyScalar(r));
  }
  return pts;
}

function Network({ dark, tilt, tier }: { dark: boolean; tilt: RefObject<TiltRef>; tier: Tier }) {
  const group = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.LineBasicMaterial>(null);

  const { edges, edgePairs, signalPos, signalGeo, signals } = useMemo(() => {
    const outer = fibSphere(tier.nodes, 1.7);
    outer.forEach((p) => p.multiplyScalar(0.85 + Math.random() * 0.28));
    // núcleo interno para dar profundidade
    const inner = fibSphere(Math.round(tier.nodes * 0.35), 0.95);
    inner.forEach((p) => p.multiplyScalar(0.7 + Math.random() * 0.3));
    const nodes = [...outer, ...inner];

    const linePos: number[] = [];
    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 0.72) {
          linePos.push(...nodes[i].toArray(), ...nodes[j].toArray());
          pairs.push([nodes[i], nodes[j]]);
        }
      }
    }
    const signals = Array.from({ length: tier.signals }, () => ({
      edge: Math.floor(Math.random() * Math.max(1, pairs.length)),
      t: Math.random(),
      speed: 0.25 + Math.random() * 0.6,
    }));
    const signalPos = new Float32Array(tier.signals * 3);
    return {
      edges: new Float32Array(linePos),
      edgePairs: pairs,
      signalPos,
      // uma geometria só: o sinal e o halo dele andam juntos
      signalGeo: new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(signalPos, 3)),
      signals,
    };
  }, [tier]);

  // No tema claro as cores são bem mais escuras: sobre fundo quase branco, um
  // teal claro some. O escuro pode usar tons luminosos porque o fundo é grafite.
  const accent = dark ? new THREE.Color("#2dd4bf") : new THREE.Color("#0f766e");

  const sprite = useMemo(() => pontoMacio([[0, 1], [0.4, 0.7], [1, 0]]), []);
  const halo = useMemo(() => pontoMacio([[0, 0.5], [0.3, 0.2], [0.65, 0.05], [1, 0]]), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    g.rotation.y += dt * 0.14;
    // inclinação suave (mouse/toque/giroscópio)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, tilt.current.y * 0.4, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, tilt.current.x * 0.22, 0.05);
    g.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;

    // sinais viajando pelas arestas
    if (edgePairs.length) {
      for (let i = 0; i < signals.length; i++) {
        const s = signals[i];
        s.t += dt * s.speed;
        if (s.t > 1) {
          s.t = 0;
          s.edge = Math.floor(Math.random() * edgePairs.length);
        }
        const [a, b] = edgePairs[s.edge];
        signalPos[i * 3] = THREE.MathUtils.lerp(a.x, b.x, s.t);
        signalPos[i * 3 + 1] = THREE.MathUtils.lerp(a.y, b.y, s.t);
        signalPos[i * 3 + 2] = THREE.MathUtils.lerp(a.z, b.z, s.t);
      }
      signalGeo.attributes.position.needsUpdate = true;
    }

    if (matRef.current) matRef.current.opacity = dark ? 0.28 : 0.5;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edges, 3]} />
        </bufferGeometry>
        {/* sem `depthWrite`, a linha não recorta um risco no ponto que passa sobre ela;
            sem `toneMapped`, no escuro, ela mantém o verde em vez de acinzentar */}
        <lineBasicMaterial ref={matRef} color={accent} transparent opacity={dark ? 0.28 : 0.5} depthWrite={false} toneMapped={!dark} />
      </lineSegments>

      {/*
        O brilho em volta de cada sinal, só no escuro: um ponto maior e mais
        fraco atrás dele. Antes era um `Bloom` de tela cheia, que com o escuro
        de padrão passaria a custar 93 KB e, em máquina que desenha sem placa de
        vídeo, 8 quadros por segundo no lugar de 40.
      */}
      {dark && (
        <points geometry={signalGeo}>
          <pointsMaterial
            color="#2dd4bf"
            map={halo}
            size={0.5}
            sizeAttenuation
            transparent
            opacity={tier.brilho}
            depthWrite={false}
            toneMapped={false}
          />
        </points>
      )}

      {/*
        Mistura comum, e não aditiva: somar luz estourava a cor onde dois pontos
        se cruzam e, no tema claro, deixava o ponto invisível.
      */}
      <points geometry={signalGeo} renderOrder={1}>
        <pointsMaterial
          color={dark ? "#a5fbec" : "#0f766e"}
          map={sprite}
          size={0.16}
          sizeAttenuation
          transparent
          opacity={tier.brilho}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  );
}

export default function NeuralCanvas() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const tilt = useTilt();
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  // fixado na chegada: recalculado a cada render, a rede era sorteada de novo ao
  // trocar o tema ou ao voltar para o topo
  const [tier] = useState(() => tierFor(typeof window === "undefined" ? 1280 : window.innerWidth));

  // pausa o loop quando fora do viewport ou aba oculta (economia de CPU/GPU/bateria)
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let inView = true;
    const sync = () => setActive(inView && !document.hidden);
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        sync();
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 4.6], fov: 46 }}
      dpr={tier.dpr}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <Network dark={dark} tilt={tilt} tier={tier} />
    </Canvas>
    </div>
  );
}
