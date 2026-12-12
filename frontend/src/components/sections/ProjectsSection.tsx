import { Typography } from "@mui/material";
import { motion } from "motion/react";
import { projects } from "../../data/portfolio";
import { staggerContainer } from "../../utils/animations";
import { CommandPrompt, TerminalCard } from "../primitives";

export function ProjectsSection({
  onOpen,
  onCommand,
  title = "Featured Projects",
}: {
  onOpen: (slug: string) => void;
  onCommand: (command: string) => void;
  title?: string;
}) {
  return (
    <section id="projects" className="portfolio-section">
      <Typography className="section-title">{title} <span className="section-count">[{projects.length}]</span></Typography>
      <CommandPrompt command="ls -la ./projects" onClick={() => onCommand("ls -la")} muted />
      <motion.div className="project-list" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }}>
        {projects.map((project) => <TerminalCard key={project.slug} project={project} onOpen={onOpen} />)}
      </motion.div>
    </section>
  );
}
