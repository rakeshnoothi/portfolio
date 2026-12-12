import { useEffect, useRef } from "react";

const glyphs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZｱｶｻﾀﾅﾊﾏﾔﾗﾜ";
const columnWidth = 17;
const glyphHeight = 18;
const frameInterval = 55;

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let columns: number[] = [];
    let animationFrame: number | null = null;
    let lastFrameTime = 0;
    let pixelRatio = 1;
    let cancelled = false;

    const randomGlyph = () => glyphs[Math.floor(Math.random() * glyphs.length)];

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.font = `${glyphHeight - 3}px "DM Mono", monospace`;
      columns = Array.from(
        { length: Math.ceil(width / columnWidth) },
        () => Math.random() * (height / glyphHeight),
      );
    };

    const drawStaticFrame = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      context.clearRect(0, 0, width, height);
      context.font = `${glyphHeight - 3}px "DM Mono", monospace`;
      columns.forEach((row, column) => {
        if (column % 3 !== 0) return;
        context.fillStyle = "rgba(86, 211, 155, 0.4)";
        context.fillText(randomGlyph(), column * columnWidth, row * glyphHeight);
      });
    };

    const drawFrame = (time: number) => {
      if (cancelled) return;
      if (time - lastFrameTime >= frameInterval) {
        lastFrameTime = time;
        context.fillStyle = "rgba(8, 13, 19, 0.08)";
        context.fillRect(0, 0, window.innerWidth, window.innerHeight);
        columns.forEach((row, column) => {
          const x = column * columnWidth;
          const y = row * glyphHeight;
          context.fillStyle = Math.random() > 0.97
            ? "rgba(181, 255, 215, 0.85)"
            : "rgba(86, 211, 155, 0.5)";
          context.fillText(randomGlyph(), x, y);
          columns[column] = y > window.innerHeight && Math.random() > 0.975 ? 0 : row + 1;
        });
      }

      if (!reducedMotion.matches && !cancelled) {
        animationFrame = window.requestAnimationFrame(drawFrame);
      } else {
        animationFrame = null;
      }
    };

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const updateMotion = () => {
      if (cancelled) return;
      stopAnimation();
      if (reducedMotion.matches) {
        drawStaticFrame();
      } else {
        animationFrame = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      if (cancelled) return;
      resizeCanvas();
      if (reducedMotion.matches) drawStaticFrame();
    };

    resizeCanvas();
    updateMotion();
    window.addEventListener("resize", handleResize);
    reducedMotion.addEventListener("change", updateMotion);

    return () => {
      cancelled = true;
      stopAnimation();
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", updateMotion);
      // Release canvas backing store on unmount.
      canvas.width = 0;
      canvas.height = 0;
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true" />;
}
