import { Box } from "@mui/material";

export function AsciiProgressBar({ label, percent, note }: { label: string; percent: number; note: string }) {
  const filled = Math.round(percent / 5);
  return (
    <Box className="skill-row">
      <span className="skill-label">{label}</span>
      <span className="progress-track" aria-label={`${percent}% proficiency`}>
        <span>{"█".repeat(filled)}{"░".repeat(20 - filled)}</span>
      </span>
      <span className="skill-percent">{percent}%</span>
      <span className="skill-note">{note}</span>
    </Box>
  );
}
