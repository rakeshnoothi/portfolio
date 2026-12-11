import { Box, Typography } from "@mui/material";
import { skills, tools } from "../../data/portfolio";
import { CommandPrompt, SyntaxChip } from "../primitives";

export function SkillsSection({ onCommand }: { onCommand: (command: string) => void }) {
  return (
    <section id="skills" className="portfolio-section">
      <Typography className="section-title">Skills Inventory <span className="section-count">[{skills.length}]</span></Typography>
      <CommandPrompt command="cat ./skills.json" onClick={() => onCommand("cat skills.json")} muted />
      <Box className="skills-list">
        {skills.map((group) => (
          <Box className="skill-category" key={group.label}>
            <Typography className="skill-category-label">{group.label}</Typography>
            <Box className="chip-row">{group.items.map((skill) => <SyntaxChip key={skill} label={skill} />)}</Box>
          </Box>
        ))}
      </Box>
      <Box className="tools-line"><span className="bullet">•</span><strong>Tools:</strong> {tools.join(" · ")}</Box>
    </section>
  );
}
