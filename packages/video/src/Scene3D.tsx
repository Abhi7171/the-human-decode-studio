import type { SceneThree } from "@ys/core";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { WebGLRenderer } from "three";
import { createScene3D } from "./scene3d.ts";

const NETWORK_POINTS = Array.from({ length: 16 }, (_, i) => {
  const angle = i * 2.399963;
  const y = 1 - (2 * i) / 15;
  const radius = Math.sqrt(1 - y * y);
  return { x: 100 + Math.cos(angle) * radius * 70, y: 100 - y * 70 };
});

/** Lightweight SVG illustration used when Chromium cannot create a WebGL context. */
function Scene3DFallback({ spec, time, progress }: { spec: SceneThree; time: number; progress: number }) {
  const rotation = time * 5;
  const cx = 100;
  const cy = 100;
  const common = { fill: "none", stroke: spec.color, strokeWidth: 2.2, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 200 200" aria-label={`2D fallback illustration: ${spec.preset}`} style={{ position: "absolute", left: spec.x - spec.size / 2, top: spec.y - spec.size / 2, width: spec.size, height: spec.size, overflow: "visible" }}>
      <defs>
        <radialGradient id="scene3d-glow"><stop offset="0%" stopColor={spec.accent} stopOpacity=".28" /><stop offset="100%" stopColor={spec.accent} stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="88" fill="url(#scene3d-glow)" />
      {spec.preset === "network" ? (
        <g>
          {NETWORK_POINTS.flatMap((p, i) => NETWORK_POINTS.slice(i + 1).filter(q => Math.hypot(p.x-q.x,p.y-q.y) < 78).map((q,j) => <line key={`e${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={spec.color} strokeOpacity=".48" strokeWidth="1.5" />))}
          {NETWORK_POINTS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={i % 3 === 0 ? 5 : 3.6} fill={i % 3 === 0 ? spec.accent : spec.color} stroke="#ffffff" strokeOpacity=".7" strokeWidth="1" />)}
        </g>
      ) : spec.preset === "wave_grid" ? (
        <g>{Array.from({ length: 11 }, (_, row) => Array.from({ length: 11 }, (_, col) => {
          const x = 35 + col * 13;
          const y = 45 + row * 11 + Math.sin(Math.hypot(col-5,row-5)*.7-time*2)*5;
          return <circle key={`${row}-${col}`} cx={x} cy={y} r="2.2" fill={row%3===0?spec.accent:spec.color} opacity=".8" />;
        }))}</g>
      ) : (
        <g transform={`rotate(${rotation} 100 100)`}>
          <circle cx="100" cy="100" r="24" fill={spec.accent} fillOpacity=".75" stroke={spec.color} strokeWidth="2" />
          <ellipse cx="100" cy="100" rx="68" ry="28" {...common} transform="rotate(35 100 100)" />
          <ellipse cx="100" cy="100" rx="68" ry="28" {...common} transform="rotate(-35 100 100)" />
          <circle cx={100 + Math.cos(time * 1.2) * 68} cy={100 + Math.sin(time * 1.2) * 28} r="5" fill={spec.accent} />
          {spec.preset === "crystal" && <path d="M100 28 L145 88 L120 165 L78 165 L55 88 Z" fill={spec.color} fillOpacity=".16" stroke={spec.color} strokeWidth="2" />}
        </g>
      )}
      <circle cx="100" cy="100" r={78 + progress * 5} fill="none" stroke={spec.accent} strokeOpacity=".22" strokeWidth="1" />
    </svg>
  );
}

export function Scene3D({ spec, time, progress }: { spec: SceneThree; time: number; progress: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender(`3D ${spec.preset}`));
  const [world, setWorld] = useState<{ model: ReturnType<typeof createScene3D>; renderer: WebGLRenderer }>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let renderer: WebGLRenderer | undefined;
    let model: ReturnType<typeof createScene3D> | undefined;
    try {
      renderer = new WebGLRenderer({ canvas: canvas.current!, alpha: true, antialias: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(1);
      renderer.setSize(Math.ceil(spec.size), Math.ceil(spec.size), false);
      renderer.setClearColor(0, 0);
      model = createScene3D(spec);
      setWorld({ model, renderer });
    } catch {
      model?.dispose();
      renderer?.dispose();
      setFailed(true);
      continueRender(handle);
    }
    return () => {
      model?.dispose();
      renderer?.dispose();
    };
  }, [spec, handle]);

  useLayoutEffect(() => {
    if (!world || failed) return;
    try {
      world.model.sample(time, progress);
      world.renderer.render(world.model.scene, world.model.camera);
      continueRender(handle);
    } catch {
      world.model.dispose();
      world.renderer.dispose();
      setWorld(undefined);
      setFailed(true);
      continueRender(handle);
    }
  }, [world, time, progress, handle, failed]);

  if (failed) return <Scene3DFallback spec={spec} time={time} progress={progress} />;
  return <canvas data-three={spec.preset} ref={canvas} style={{ position: "absolute", left: spec.x - spec.size / 2, top: spec.y - spec.size / 2, width: spec.size, height: spec.size }} />;
}
