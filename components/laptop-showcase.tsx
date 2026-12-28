"use client";

import gsap from "gsap";
import Image from "next/image";
import { Borel } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { buildShowcaseTimeline } from "@/lib/showcase-timeline";
import { ControlCenter, Cursor, Notch, TopBar } from "./showcase-screen";

const handwriting = Borel({ subsets: ["latin"], weight: "400", variable: "--font-borel" });

/** Urutannya sama dengan label di garis waktunya. */
const scenes = [
  { id: "hello", title: "A warm hello", text: "The notch greets you by name when you unlock your PC." },
  { id: "music", title: "Music and lyrics", text: "See what's playing and sing along, line by line." },
  { id: "notice", title: "Notifications", text: "They show up in the notch. Slide one away when you're done with it." },
  { id: "battery", title: "Battery news", text: "It tells you when you plug in, and speaks up before you run low." },
  { id: "focus", title: "Focus timer", text: "Work for 25 minutes, and it lets you know when it's time for a break." },
  { id: "panel", title: "Everything in one place", text: "Point at the notch for quick controls, your timer, music, and tasks." },
  { id: "drawer", title: "Pull-down controls", text: "Pull down from the top right. Hold Wi-Fi to pick a network." },
] as const;

export function LaptopShowcase() {
  const screenRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>(null);
  const [scene, setScene] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isInView = false;
    let context: gsap.Context | undefined;
    let width = 0;

    const start = () => {
      const time = timelineRef.current?.time() ?? 0;
      context?.revert();
      context = gsap.context(() => {
        const timeline = buildShowcaseTimeline(screen, setScene);
        timeline.eventCallback("onUpdate", () => {
          const from = timeline.previousLabel(timeline.time() + 0.001);
          const labels = Object.values(timeline.labels).sort((a, b) => a - b);
          const start = timeline.labels[from] ?? 0;
          const end = labels.find((label) => label > start) ?? timeline.duration();
          const share = (timeline.time() - start) / (end - start);
          if (progressRef.current) progressRef.current.style.transform = `scaleX(${share})`;
        });
        timelineRef.current = timeline;
        if (isStill) timeline.pause("panel+=2.6", false);
        else timeline.time(time).paused(!isInView || isPausedRef.current);
      }, screen);
    };

    // Letak kursornya dihitung dari ukuran layar, jadi disusun ulang saat lebarnya berubah.
    const resize = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      start();
    });
    resize.observe(screen);
    const visibility = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (!isStill) timelineRef.current?.paused(!isInView || isPausedRef.current);
      },
      { threshold: 0.25 },
    );
    visibility.observe(screen);
    return () => {
      resize.disconnect();
      visibility.disconnect();
      context?.revert();
    };
  }, []);

  const togglePlay = () => {
    isPausedRef.current = !isPaused;
    setIsPaused(!isPaused);
    timelineRef.current?.paused(!isPaused);
  };

  const showScene = (index: number) => {
    timelineRef.current?.seek(scenes[index].id, false);
    setScene(index);
  };

  return (
    <figure className={`reveal mt-10 ${handwriting.variable}`}>
      <div aria-hidden className="laptop">
        <div className="laptop-lid">
          <div ref={screenRef} className="laptop-screen">
            <Image
              src="/img/senja-danau.jpg"
              alt=""
              fill
              sizes="(min-width: 1152px) 960px, 100vw"
              className="object-cover"
            />
            <TopBar />
            <ControlCenter />
            <Notch />
            <Cursor />
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <figcaption className="mx-auto mt-10 max-w-4xl">
        <div className="flex flex-wrap justify-center gap-2">
          {scenes.map(({ id, title }, index) => (
            <button
              key={id}
              type="button"
              aria-pressed={scene === index}
              onClick={() => showScene(index)}
              className="relative min-h-11 cursor-pointer overflow-hidden rounded-lg border border-line px-4 text-sm text-muted transition-colors hover:text-ink aria-pressed:text-gold"
            >
              {title}
              {scene === index && (
                <span
                  ref={progressRef}
                  style={{ transform: "scaleX(0)" }}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold"
                />
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={togglePlay}
            className="min-h-11 cursor-pointer rounded-lg px-4 text-sm text-muted hover:text-ink motion-reduce:hidden"
          >
            {isPaused ? "Play" : "Pause"}
          </button>
        </div>
        <p className="mt-5 min-h-14 text-center text-lg text-muted">{scenes[scene].text}</p>
      </figcaption>
    </figure>
  );
}
