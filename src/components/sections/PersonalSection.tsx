import { Box, Typography } from "@mui/material";
import { openSource } from "../../data/portfolio";
import { CommandPrompt, SyntaxChip } from "../primitives";

export function PersonalSection({ onCommand }: { onCommand: (command: string) => void }) {
  return (
    <section id="personal" className="portfolio-section">
      <Typography className="section-title">Personal Work / Open Source <span className="section-count">[03]</span></Typography>
      <CommandPrompt command="ls ~/personal-work" onClick={() => onCommand("ls")} muted />
      <Box className="opensource-grid">
        {openSource.map((item) => (
          <article className="opensource-card" key={item.name}>
            <Box className="opensource-title"><Typography>{item.name}</Typography><span>★ {item.stars}</span></Box>
            <Typography className="opensource-description">{item.description}</Typography>
            <SyntaxChip label="open source" tone="green" />
          </article>
        ))}
      </Box>
    </section>
  );
}
