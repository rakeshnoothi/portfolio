import { Box, Button } from "@mui/material";

export function CommandPrompt({ command, onClick, muted = false }: { command: string; onClick?: () => void; muted?: boolean }) {
  const content = <><span className="prompt-arrow">➜</span><span className="prompt-path">~</span><span className={muted ? "prompt-command prompt-command--muted" : "prompt-command"}>{command}</span></>;
  return onClick
    ? <Button className="command-prompt command-prompt--button" onClick={onClick} disableRipple>{content}</Button>
    : <Box className="command-prompt">{content}</Box>;
}
