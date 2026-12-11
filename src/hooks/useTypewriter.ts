import { useEffect, useState } from "react";

export function useTypewriter(text: string, speed = 26) {
  const [value, setValue] = useState("");

  useEffect(() => {
    let index = 0;
    setValue("");
    const timer = window.setInterval(() => {
      index += 1;
      setValue(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, speed);
    return () => window.clearInterval(timer);
  }, [text, speed]);

  return value;
}
