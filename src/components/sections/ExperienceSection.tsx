import { Box, Typography } from "@mui/material";
import { experience } from "../../data/portfolio";
import { CommandPrompt } from "../primitives";

export function ExperienceSection({ onCommand }: { onCommand: (command: string) => void }) {
  return (
    <section id="experience" className="portfolio-section">
      <Typography className="section-title">Professional Experience <span className="section-count">[01]</span></Typography>
      <CommandPrompt command="cat ./experience.md" onClick={() => onCommand("cat experience.md")} muted />
      <Box className="experience-card">
        <Box className="experience-heading">
          <Box>
            <Typography className="experience-role">{experience.role}</Typography>
            <Typography className="experience-company">{experience.company}</Typography>
          </Box>
          <Typography className="experience-dates">{experience.dates}</Typography>
        </Box>
        <Typography className="experience-summary">{experience.summary}</Typography>
        <ul className="experience-highlights">
          {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </Box>
    </section>
  );
}
