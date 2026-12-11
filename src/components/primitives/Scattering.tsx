import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type Particle = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  r: number;
  g: number;
  b: number;
  a: number;
};

type ScatteringProps = {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallback?: ReactNode;
  gap?: number;
  radius?: number;
  strength?: number;
  objectPosition?: string;
};

export function Scattering({
  src,
  alt,
  className,
  style,
  fallback = null,
  gap,
  radius,
  strength,
  objectPosition = "center 30%",
}: ScatteringProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    if (failed) return;

    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    let frame = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;
    let hovering = false;
    const mouse = { x: -9999, y: -9999 };

    const image = new Image();
    image.decoding = "async";
    image.src = src;

    const parsePos = (pos: string, size: number, drawSize: number) => {
      if (pos === "center") return (size - drawSize) / 2;
      if (pos === "top" || pos === "left") return 0;
      if (pos === "bottom" || pos === "right") return size - drawSize;
      if (pos.endsWith("%")) return (size - drawSize) * (parseFloat(pos) / 100);
      const n = parseFloat(pos);
      return Number.isFinite(n) ? (size - drawSize) / 2 + n : (size - drawSize) / 2;
    };

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = window.devicePixelRatio || 1;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offscreenContext = offscreen.getContext("2d");
      if (!offscreenContext) return;

      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const [posX, posY] = (objectPosition || "center center").split(/\s+/);
      const drawX = parsePos(posX || "center", width, drawWidth);
      const drawY = parsePos(posY || posX || "center", height, drawHeight);

      offscreenContext.clearRect(0, 0, width, height);
      offscreenContext.drawImage(image, drawX, drawY, drawWidth, drawHeight);

      const { data } = offscreenContext.getImageData(0, 0, width, height);
      const step = Math.max(2, Math.round(gap ?? (width > 260 ? 4 : 3)));
      const next: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = data[index + 3];
          if (alpha < 20) continue;
          next.push({
            x,
            y,
            homeX: x,
            homeY: y,
            vx: 0,
            vy: 0,
            r: data[index],
            g: data[index + 1],
            b: data[index + 2],
            a: alpha / 255,
          });
        }
      }

      particles = next;
    };

    const render = () => {
      context.clearRect(0, 0, width, height);

      const repelRadius = radius ?? Math.max(24, width * 0.08);
      const repelStrength = strength ?? Math.max(5, width * 0.022);
      const size = Math.max(2, Math.round((gap ?? (width > 260 ? 4 : 3)) * 0.75));

      for (const particle of particles) {
        if (hovering) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 0.0001;

          if (distance < repelRadius) {
            const force = (repelRadius - distance) / repelRadius;
            const push = force * force * repelStrength;
            particle.vx += (dx / distance) * push;
            particle.vy += (dy / distance) * push;
          }
        }

        // Slow, smooth return to original position.
        particle.vx += (particle.homeX - particle.x) * 0.025;
        particle.vy += (particle.homeY - particle.y) * 0.025;
        particle.vx *= 0.92;
        particle.vy *= 0.92;
        particle.x += particle.vx;
        particle.y += particle.vy;

        context.fillStyle = `rgba(${particle.r}, ${particle.g}, ${particle.b}, ${particle.a})`;
        context.fillRect(particle.x, particle.y, size, size);
      }

      frame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      hovering = true;
    };

    const handlePointerLeave = () => {
      hovering = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    image.onload = () => {
      build();
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(render);
    };

    image.onerror = () => {
      setFailed(true);
    };

    const resizeObserver = new ResizeObserver(() => {
      if (image.complete && image.naturalWidth > 0) {
        build();
      }
    });

    resizeObserver.observe(wrap);
    wrap.addEventListener("pointermove", handlePointerMove);
    wrap.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      wrap.removeEventListener("pointermove", handlePointerMove);
      wrap.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [src, failed, gap, radius, strength, objectPosition]);

  if (failed) {
    return (
      <div
        className={className}
        style={{ display: "grid", placeItems: "center", ...style }}
        role="img"
        aria-label={alt}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ overflow: "hidden", position: "relative", ...style }}
      role="img"
      aria-label={alt}
    >
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
