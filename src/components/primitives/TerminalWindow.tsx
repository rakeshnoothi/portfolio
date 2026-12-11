import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { terminalTokens } from "../../theme/terminalTheme";

export function TerminalWindow({ children }: { children: React.ReactNode }) {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Box className="terminal-window">
      <Box className="window-titlebar">
        <Box className="traffic-lights" aria-hidden="true"><i /><i /><i /></Box>
        <Typography className="window-title">zsh — dev@portfolio: ~/portfolio-site — git:(main)</Typography>
        <span className="window-spacer" />
      </Box>
      <Box className="tab-bar">
        <Box className="active-tab"><span className="tab-prompt">&gt;_</span> zsh — dev@portfolio: ~/portfolio-site — git:(main)<span className="tab-close">×</span></Box>
        <button className="new-tab" aria-label="New tab">+</button>
      </Box>
      <Box className="terminal-content">{children}</Box>
      <Box className="status-bar">
        <span><b>➜ dev@portfolio</b> ~</span>
        <span className="status-session">logged in via zsh · session: {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        <span className="status-powered">Powered by React · Motion · Redux · MUI</span>
      </Box>
    </Box>
  );
}

export const frameColors = terminalTokens.colors;
