import { createTheme } from "@mui/material/styles";

export const terminalTokens = {
  colors: {
    background: "#080d13",
    window: "#0d131b",
    elevated: "#111a24",
    border: "#263442",
    borderSoft: "#1c2a36",
    text: "#e6edf3",
    muted: "#8b9aaa",
    subtle: "#607181",
    green: "#56d39b",
    cyan: "#67c8e8",
    amber: "#f0bf68",
    red: "#f16b69",
  },
  fonts: {
    mono: '"DM Mono", "SFMono-Regular", Consolas, monospace',
    display: '"Space Grotesk", Inter, sans-serif',
  },
  radius: { small: 6, medium: 10, large: 16 },
  spacing: { section: 64, card: 20 },
};

export const terminalTheme = createTheme({
  palette: {
    mode: "dark",
    background: { default: terminalTokens.colors.background, paper: terminalTokens.colors.window },
    text: { primary: terminalTokens.colors.text, secondary: terminalTokens.colors.muted },
    primary: { main: terminalTokens.colors.green },
    secondary: { main: terminalTokens.colors.cyan },
    warning: { main: terminalTokens.colors.amber },
    error: { main: terminalTokens.colors.red },
  },
  typography: {
    fontFamily: terminalTokens.fonts.mono,
    button: { textTransform: "none", fontWeight: 500 },
  },
  shape: { borderRadius: terminalTokens.radius.small },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButton: { styleOverrides: { root: { borderRadius: 6, boxShadow: "none" } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 5 } } },
    MuiTextField: { defaultProps: { size: "small" } },
  },
});
