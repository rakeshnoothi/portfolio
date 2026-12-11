import { Box, Button, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { getCompletions } from "../../utils/commandParser";
import { useTerminal } from "../../hooks/useTerminal";
import { setHistoryIndex } from "../../store/terminalSlice";
import { useAppDispatch } from "../../hooks/redux";
import { useTypewriter } from "../../hooks/useTypewriter";
import { cursorBlink, fadeUpLine } from "../../utils/animations";

export function InteractiveTerminal({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  const { cwd, history, historyIndex, outputBuffer, execute } = useTerminal();
  const dispatch = useAppDispatch();
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bootMessage = useTypewriter("Interactive shell ready. Type help to explore the portfolio.", 18);

  const submit = (value = input) => {
    execute(value, onOpenProject);
    setInput("");
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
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
      else if (suggestions.length > 1) {
        const common = suggestions.reduce((prefix, item) => {
          let length = 0;
          while (length < prefix.length && prefix[length] === item[length]) length += 1;
          return prefix.slice(0, length);
        });
        if (common.length > input.trim().split(/\s+/).at(-1)!.length) {
          const command = input.trim().split(/\s+/)[0];
          setInput(`${command} ${common}`);
        }
      }
    } else if (event.key === "Escape") {
      setInput("");
      inputRef.current?.blur();
    }
  };

  return (
    <motion.div className="interactive-terminal" variants={fadeUpLine} initial="hidden" animate="visible">
      <Box className="shell-heading"><span className="shell-dot" /><Typography>Interactive zsh session</Typography><span className="shell-path">~/portfolio-site/{cwd === "~" ? "" : cwd}</span></Box>
      <Box className="shell-content" onClick={() => inputRef.current?.focus()}>
        <Typography className="shell-boot">{bootMessage}<motion.span variants={cursorBlink} animate="animate" className="terminal-cursor">▍</motion.span></Typography>
        <Typography className="shell-hint">Try <button onClick={() => submit("help")}>help</button>, <button onClick={() => submit("ls -la")}>ls -la</button>, or <button onClick={() => submit("whoami")}>whoami</button>.</Typography>
        {outputBuffer.map((line) => (
          <Box className="shell-line" key={line.id}>
            <Typography className="shell-command"><span>➜</span> {line.cwd === "~" ? "~" : `~/portfolio-site/${line.cwd}`} $ {line.command}</Typography>
            <pre>{line.output}</pre>
          </Box>
        ))}
        <Box className="shell-input-line">
          <span className="prompt-arrow">➜</span><span className="prompt-path">{cwd}</span>
          <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} aria-label="Terminal command" autoComplete="off" spellCheck={false} autoFocus />
          {!input && <span className="terminal-cursor">▍</span>}
        </Box>
      </Box>
      <Box className="shell-footer">
        <Typography>↑ ↓ history</Typography><Typography>Tab autocomplete</Typography><Typography>Enter run</Typography>
        <Button onClick={() => submit("clear")}>clear terminal</Button>
      </Box>
    </motion.div>
  );
}
