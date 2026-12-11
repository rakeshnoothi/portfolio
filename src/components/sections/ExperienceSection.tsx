import { Box, Typography } from "@mui/material";
import ReactMarkdown from "react-markdown";
import { experiences } from "../../data/portfolio";
import { CommandPrompt } from "../primitives";

export function ExperienceSection({ onCommand }: { onCommand: (command: string) => void }) {
  return (
    <section id="experience" className="portfolio-section">
      <Typography className="section-title">Professional Experience <span className="section-count">[{String(experiences.length).padStart(2, "0")}]</span></Typography>
      <CommandPrompt command="ls -la ./experience" onClick={() => onCommand("ls -la ./experience")} muted />
      {experiences.map((experience) => (
        <Box className="experience-card" key={experience.slug}>
          <Box className="experience-heading">
            <Box>
              <Typography className="experience-role">{experience.role}</Typography>
              <Typography className="experience-company">{experience.company}</Typography>
            </Box>
            <Typography className="experience-duration">{experience.duration.from} – {experience.duration.to}</Typography>
          </Box>
          <Typography className="experience-summary">{experience.summary}</Typography>
          <Box className="experience-content"><ReactMarkdown>{experience.content}</ReactMarkdown></Box>
        </Box>
      ))}
    </section>
  );
}
