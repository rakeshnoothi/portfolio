import { Box, Typography } from "@mui/material";
import { skills, tools } from "../../data/portfolio";
import { AsciiProgressBar, CommandPrompt } from "../primitives";

export function SkillsSection({ onCommand }: { onCommand: (command: string) => void }) {
  return (
    <section id="skills" className="portfolio-section">
      <Typography className="section-title">Skills Inventory <span className="section-count">[04]</span></Typography>
      <CommandPrompt command="cat ./skills.json" onClick={() => onCommand("cat skills.json")} muted />
      <Box className="skills-list">
        {skills.map((skill) => <AsciiProgressBar key={skill.label} {...skill} />)}
      </Box>
      <Box className="tools-line"><span className="bullet">•</span><strong>Tools:</strong> {tools.join(" · ")}</Box>
    </section>
  );
}
