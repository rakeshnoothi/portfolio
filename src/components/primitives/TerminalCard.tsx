import { Box, Typography } from "@mui/material";
import { motion } from "motion/react";
import type { Project } from "../../data/portfolio";
import { fadeUpLine } from "../../utils/animations";
import { SyntaxChip } from "./SyntaxChip";

function MiniDiagram() {
  const paths = ["M12 38h26l18-18h27l16 18", "M38 38l18 18h27l16-18"];
  return (
    <svg className="mini-diagram" viewBox="0 0 120 76" aria-hidden="true">
      <rect className="mini-window" x="1" y="1" width="118" height="74" rx="7" />
      <circle cx="11" cy="10" r="2" fill="var(--red)" /><circle cx="18" cy="10" r="2" fill="var(--amber)" /><circle cx="25" cy="10" r="2" fill="var(--green)" />
      <path d="M8 21h16M8 27h12M8 33h14" stroke="var(--subtle)" strokeWidth="2" strokeLinecap="round" />
      {paths.map((path) => <path key={path} d={path} fill="none" stroke="var(--green)" strokeWidth="1.5" />)}
      <rect className="mini-node" x="48" y="28" width="16" height="18" rx="3" />
      <rect className="mini-node mini-node--cyan" x="90" y="15" width="18" height="13" rx="2" />
      <rect className="mini-node mini-node--cyan" x="90" y="46" width="18" height="13" rx="2" />
    </svg>
  );
}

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
        <Typography className="project-description">{project.shortDescription}</Typography>
        <Box className="chip-row">{project.technologies.map((technology) => <SyntaxChip key={technology} label={technology} />)}</Box>
        <Box className="project-meta"><span>{project.duration.from} – {project.duration.to}</span></Box>
      </Box>
      <MiniDiagram />
    </motion.article>
  );
}
