import { Box, Typography } from "@mui/material";
import { motion } from "motion/react";
import type { Project } from "../../data/portfolio";
import { fadeUpLine } from "../../utils/animations";
import { SyntaxChip } from "./SyntaxChip";

export function TerminalCard({ project, onOpen }: { project: Project; onOpen: (slug: string) => void }) {
  return (
    <motion.article
      className="terminal-card"
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} project details`}
      variants={fadeUpLine}
      whileHover={{ y: -3 }}
      onClick={() => onOpen(project.slug)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(project.slug);
        }
      }}
    >
      <Box className="project-card-copy">
        <Typography className="file-name">{project.filename}</Typography>
        <Typography className="project-title">{project.title}</Typography>
        <Typography className="project-description">{project.summary}</Typography>
        <Box className="chip-row">{project.technologies.map((technology) => <SyntaxChip key={technology} label={technology} />)}</Box>
        <Box className="project-meta"><span>{project.duration.from} – {project.duration.to}</span></Box>
        <span className="project-open">read →</span>
      </Box>
    </motion.article>
  );
}
