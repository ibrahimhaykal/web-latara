"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { compileOcean } from "@/lib/ocean-shader";
import { compileEffects } from "@/lib/wallpaper-shader";

const PICTURE_URL = "/img/senja-danau.jpg";

const OCEAN = 0;
const PULSE = 6;
const SPECTRUM = 7;
const SUNSET_HOUR = 17.75;
// Sama dengan aplikasinya; lautnya jauh lebih berat daripada efek di atas foto.
const OCEAN_FRAME_MS = 1000 / 30;

const modes = [
  { id: OCEAN, label: "Ocean" },
  { id: 1, label: "Rain" },
  { id: 2, label: "Snow" },
  { id: 3, label: "Fog" },
  { id: 4, label: "Leaves" },
  { id: 5, label: "Fireflies" },
  { id: PULSE, label: "Pulse" },
  { id: SPECTRUM, label: "Spectrum" },
];

function formatHour(hour: number) {
  const minutes = String(Math.round((hour % 1) * 60)).padStart(2, "0");
  return `${Math.floor(hour) % 12 || 12}:${minutes} ${hour < 12 ? "AM" : "PM"}`;
}

/** Musik tiruan 110 BPM: bas di awal tiap ketukan, nada tinggi di antaranya. */
function simulateMusicBands(seconds: number) {
  const beat = (seconds * 110) / 60;
  const kick = Math.exp(-5 * (beat % 1));
  const hat = Math.exp(-7 * ((beat + 0.5) % 1));
  return Float32Array.from({ length: 16 }, (_, band) => {
    const bass = kick * Math.max(1 - band / 4, 0);
    const treble = hat * Math.max((band - 9) / 7, 0) * 0.6;
    const melody = 0.28 + 0.24 * Math.sin(seconds * (1.3 + band * 0.37) + band * 1.9);
    return Math.min(bass + treble + melody * (band > 1 ? 1 : 0.4), 1);
  });
}

export function WallpaperDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState(OCEAN);
  const [hour, setHour] = useState(SUNSET_HOUR);
  const [isPaused, setIsPaused] = useState(false);
  const [isReady, setIsReady] = useState(false);
  // Dibaca tiap frame tanpa memulai ulang animasinya.
  const controls = useRef({ mode, hour, isPaused });

  useEffect(() => {
    controls.current = { mode, hour, isPaused };
  }, [mode, hour, isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setIsPaused(true);
    let animationFrame = 0;
    let isVisible = true;
    let isDisposed = false;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const followMouse = (event: PointerEvent) => {
      const area = canvas.getBoundingClientRect();
      mouse.targetX = ((event.clientX - area.left) / area.width) * 2 - 1;
      mouse.targetY = ((event.clientY - area.top) / area.height) * 2 - 1;
    };
    canvas.addEventListener("pointermove", followMouse);
    // Sama seperti aplikasinya: berhenti menggambar saat tidak terlihat.
    const visibility = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    visibility.observe(canvas);

    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
    const drawOcean = gl && compileOcean(gl);
    let drawEffects: ReturnType<typeof compileEffects> = null;
    const picture = new window.Image();
    picture.onload = () => {
      if (gl && !isDisposed) drawEffects = compileEffects(gl, picture);
    };
    picture.src = PICTURE_URL;

    let seconds = 0;
    let previousTime = performance.now();
    let drawnState = "";
    const drawFrame = (time: number) => {
      animationFrame = requestAnimationFrame(drawFrame);
      const { mode, hour, isPaused } = controls.current;
      const isOcean = mode === OCEAN;
      // Kelonggaran 4 ms, supaya layar 60 Hz tidak turun menjadi 20 fps.
      if (isOcean && time - previousTime < OCEAN_FRAME_MS - 4) return;
      const elapsedSeconds = Math.min((time - previousTime) / 1000, 0.1);
      previousTime = time;
      const sharpest = isOcean ? (canvas.clientWidth < 640 ? 2 : 1) : 1.5;
      const pixelRatio = Math.min(devicePixelRatio, sharpest);
      const width = Math.round(canvas.clientWidth * pixelRatio);
      const height = Math.round(canvas.clientHeight * pixelRatio);
      const state = `${mode} ${hour} ${width}`;
      const canDraw = isOcean ? drawOcean : drawEffects;
      if (!canDraw || !isVisible || (isPaused && drawnState === state)) return;
      if (!isPaused) seconds += elapsedSeconds;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      if (isOcean) {
        drawOcean?.(seconds, hour);
      } else {
        const bands = simulateMusicBands(seconds);
        drawEffects?.({ seconds, mode, mouse: [mouse.x, mouse.y], bands });
      }
      if (!drawnState) setIsReady(true);
      drawnState = state;
    };
    animationFrame = requestAnimationFrame(drawFrame);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrame);
      visibility.disconnect();
      canvas.removeEventListener("pointermove", followMouse);
    };
  }, []);

  return (
    <figure>
      <div className="grow-on-scroll relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-panel sm:aspect-video">
        <Image
          src="/img/ocean-sunset.jpg"
          alt="Live wallpaper of the ocean at sunset"
          fill
          priority
          sizes="(min-width: 1152px) 1112px, 100vw"
          className="object-cover"
        />
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 size-full ${isReady ? "" : "invisible"}`}
        />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-2">
        {modes.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
            className="min-h-11 cursor-pointer rounded-lg border border-line px-4 text-sm text-muted transition-colors hover:text-ink aria-pressed:border-gold aria-pressed:text-gold"
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIsPaused(!isPaused)}
          className="min-h-11 cursor-pointer rounded-lg px-4 text-sm text-muted hover:text-ink"
        >
          {isPaused ? "Play" : "Pause"}
        </button>
        {mode === OCEAN ? (
          <label className="flex min-h-11 items-center gap-3 text-sm text-muted sm:ml-auto">
            Time of day
            <input
              type="range"
              min={0}
              max={23.75}
              step={0.25}
              value={hour}
              aria-valuetext={formatHour(hour)}
              onChange={(event) => setHour(Number(event.target.value))}
              className="w-36 cursor-pointer accent-gold"
            />
            <span className="w-[4.5rem] tabular-nums text-ink">{formatHour(hour)}</span>
          </label>
        ) : (
          <span className="text-sm text-muted sm:ml-auto">
            {mode === PULSE || mode === SPECTRUM ? "The music is simulated." : "Try it right here."}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
