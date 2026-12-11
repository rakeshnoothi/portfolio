import { Box, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { getCompletions } from "../../utils/commandParser";
import { useTerminal } from "../../hooks/useTerminal";
import { useAppDispatch } from "../../hooks/redux";
import { setHistoryIndex } from "../../store/terminalSlice";

export function QuickCommandBar() {
  const { cwd, history, historyIndex, outputBuffer, execute } = useTerminal();
  const dispatch = useAppDispatch();
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusPrompt = () => inputRef.current?.focus();
    const focusOnTyping = (event: KeyboardEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.closest("input, textarea, select, button, a, [contenteditable='true']")) return;
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
      inputRef.current?.focus();
      setInput((value) => `${value}${event.key}`);
      event.preventDefault();
    };
    window.addEventListener("portfolio:focus-cli", focusPrompt);
    window.addEventListener("keydown", focusOnTyping);
    return () => {
      window.removeEventListener("portfolio:focus-cli", focusPrompt);
      window.removeEventListener("keydown", focusOnTyping);
    };
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      execute(input);
      setInput("");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.max(0, historyIndex - 1);
      dispatch(setHistoryIndex(next));
      setInput(history[next] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = Math.min(history.length, historyIndex + 1);
      dispatch(setHistoryIndex(next));
      setInput(history[next] ?? "");
    } else if (event.key === "Tab") {
      event.preventDefault();
      const suggestions = getCompletions(input);
      if (suggestions.length === 1) {
        const parts = input.trim().split(/\s+/);
        setInput(parts.length > 1 ? `${parts[0]} ${suggestions[0]}` : suggestions[0]);
      }
    } else if (event.key === "Escape") {
      inputRef.current?.blur();
    }
  };

  const latest = outputBuffer.at(-1);
  return (
    <Box className="quick-command">
      <Typography className="quick-command-title">RUN A COMMAND <span>·</span> help for the full list</Typography>
      {latest && <Box className="quick-output"><span>$ {latest.command}</span><pre>{latest.output}</pre></Box>}
      <Box className="quick-input-line" onClick={() => inputRef.current?.focus()}>
        <span className="prompt-arrow">➜</span><span className="prompt-path">{cwd}</span>
        <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} placeholder="type a command and press enter_" aria-label="Run a terminal command" autoComplete="off" spellCheck={false} />
      </Box>
    </Box>
  );
}
