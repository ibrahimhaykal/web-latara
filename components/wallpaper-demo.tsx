"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { compileDemo } from "@/lib/wallpaper-shader";

const PICTURE_URL = "/img/senja-danau.jpg";

const modes = [
  { id: 1, label: "Hujan" },
  { id: 2, label: "Salju" },
  { id: 3, label: "Denyut" },
  { id: 4, label: "Spektrum" },
];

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
  const [mode, setMode] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const [isReady, setIsReady] = useState(false);
  // Dibaca tiap frame tanpa memulai ulang animasinya.
  const controls = useRef({ mode, isPaused });

  useEffect(() => {
    controls.current = { mode, isPaused };
  }, [mode, isPaused]);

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

    const picture = new window.Image();
    picture.onload = () => {
      const drawDemo = isDisposed ? null : compileDemo(canvas, picture);
      if (!drawDemo) return;
      setIsReady(true);
      let seconds = 0;
      let previousTime = performance.now();
      let drawnMode = 0;
      let drawnWidth = 0;
      const drawFrame = (time: number) => {
        animationFrame = requestAnimationFrame(drawFrame);
        const elapsedSeconds = Math.min((time - previousTime) / 1000, 0.1);
        previousTime = time;
        const { mode, isPaused } = controls.current;
        const pixelRatio = Math.min(devicePixelRatio, 1.5);
        const width = Math.round(canvas.clientWidth * pixelRatio);
        const height = Math.round(canvas.clientHeight * pixelRatio);
        const isUnchanged = isPaused && drawnMode === mode && drawnWidth === width;
        if (!isVisible || isUnchanged) return;
        if (!isPaused) seconds += elapsedSeconds;
        mouse.x += (mouse.targetX - mouse.x) * 0.06;
        mouse.y += (mouse.targetY - mouse.y) * 0.06;
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        const bands = simulateMusicBands(seconds);
        drawDemo({ seconds, mode, mouse: [mouse.x, mouse.y], bands });
        drawnMode = mode;
        drawnWidth = width;
      };
      animationFrame = requestAnimationFrame(drawFrame);
    };
    picture.src = PICTURE_URL;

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
          src={PICTURE_URL}
          alt="Wallpaper danau saat senja dengan gunung dan pohon pinus"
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
          {isPaused ? "Putar" : "Jeda"}
        </button>
        <span className="text-sm text-muted sm:ml-auto">
          Cobain langsung di sini. Iramanya cuma simulasi.
        </span>
      </figcaption>
    </figure>
  );
}
