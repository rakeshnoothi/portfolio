import { Box } from "@mui/material";

export function CommandOutput({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <Box className={`command-output ${className}`}>{children}</Box>;
}
