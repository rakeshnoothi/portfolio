import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType } from "react";

type FlippingTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** ms between each character settling (left -> right) */
  stepMs?: number;
  /** ms each character flips before settling */
  flipMs?: number;
  /** characters used during the scramble */
  charset?: string;
};

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

function randomChar(charset: string) {
  return charset[Math.floor(Math.random() * charset.length)] ?? "A";
}

export function FlippingText({
  text,
  as: Tag = "span",
  className,
  style,
  stepMs = 55,
  flipMs = 700,
  charset = DEFAULT_CHARSET,
}: FlippingTextProps) {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const [useParentTrigger, setUseParentTrigger] = useState(false);

  const stop = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    stop();
    isAnimatingRef.current = false;
    setDisplay(text);
  }, [text, stop]);

  useEffect(() => () => stop(), [stop]);

  const run = useCallback(() => {
    // Once started, let the effect finish; don't restart/cut it mid-way.
    if (isAnimatingRef.current) return;
    stop();
    isAnimatingRef.current = true;

    const original = Array.from(text);
    // Only non-space characters participate in the left-to-right flip.
    const animatableIndices = original
      .map((char, index) => ({ char, index }))
      .filter(({ char }) => char.trim().length > 0)
      .map(({ index }) => index);

    if (animatableIndices.length === 0) {
      isAnimatingRef.current = false;
      setDisplay(text);
      return;
    }

    const orderByIndex = new Map<number, number>();
    animatableIndices.forEach((index, order) => orderByIndex.set(index, order));

    const totalDuration = (animatableIndices.length - 1) * stepMs + flipMs;
    const start = performance.now();

    const tick = () => {
      const elapsed = performance.now() - start;
      const next = original.map((char, index) => {
        const order = orderByIndex.get(index);
        if (order === undefined) return char;
        const localStart = order * stepMs;
        const localEnd = localStart + flipMs;
        if (elapsed < localStart || elapsed >= localEnd) return char;
        return randomChar(charset);
      });

      if (elapsed >= totalDuration) {
        stop();
        isAnimatingRef.current = false;
        setDisplay(text);
        return;
      }

      setDisplay(next.join(""));
    };

    tick();
    intervalRef.current = window.setInterval(tick, 40);
  }, [text, stepMs, flipMs, charset, stop]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    // When wrapped inside an interactive element (e.g. NavLink/a/button),
    // also listen on that parent so the full padded/clickable area triggers the effect.
    const parent = el.parentElement;
    const parentIsInteractive = !!parent && parent.matches("a, button, [role='button']");
    setUseParentTrigger(parentIsInteractive);
    if (!parentIsInteractive || !parent) return;

    parent.addEventListener("mouseenter", run);
    parent.addEventListener("focus", run);

    return () => {
      parent.removeEventListener("mouseenter", run);
      parent.removeEventListener("focus", run);
    };
  }, [run]);

  return (
    <Tag
      ref={rootRef as never}
      className={className}
      style={style}
      onMouseEnter={run}
      onFocus={run}
      tabIndex={useParentTrigger ? -1 : 0}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
