import { Chip } from "@mui/material";

export function SyntaxChip({ label, tone = "default" }: { label: string; tone?: "default" | "green" | "cyan" | "amber" }) {
  return <Chip className={`syntax-chip syntax-chip--${tone}`} label={label} size="small" variant="outlined" />;
}
