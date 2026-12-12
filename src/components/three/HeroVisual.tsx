"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HeroFallback } from "./HeroFallback";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Shows the static SVG first; on capable desktop/tablet devices with motion
 * allowed, swaps in the WebGL scene once the browser is idle. The scene stops
 * rendering whenever it scrolls out of view.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const evaluate = () => setEnabled(wide.matches && !reduced.matches && canUseWebGL());

    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(evaluate);
    wide.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);
    return () => {
      cancelIdle(handle);
      wide.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    // Give the scene a frame to paint before cross-fading from the fallback.
    const timer = window.setTimeout(() => setReady(true), 450);
    return () => {
      window.clearTimeout(timer);
      setReady(false);
    };
  }, [enabled]);

  return (
    <div ref={ref} className="relative aspect-square w-full">
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${enabled && ready ? "opacity-0" : "opacity-100"}`}
      >
        <HeroFallback />
      </div>
      {enabled && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <HeroScene active={visible} />
        </div>
      )}
    </div>
  );
}
