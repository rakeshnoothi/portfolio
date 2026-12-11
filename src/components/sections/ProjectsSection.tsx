import { Typography } from "@mui/material";
import { motion } from "motion/react";
import { projects } from "../../data/portfolio";
import { staggerContainer } from "../../utils/animations";
import { CommandPrompt, TerminalCard } from "../primitives";

export function ProjectsSection({ onOpen, onCommand }: { onOpen: (slug: string) => void; onCommand: (command: string) => void }) {
  return (
    <section id="projects" className="portfolio-section">
      <Typography className="section-title">Featured Projects <span className="section-count">[03]</span></Typography>
      <CommandPrompt command="ls -la ./projects" onClick={() => onCommand("ls -la")} muted />
      <motion.div className="project-list" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }}>
        {projects.map((project) => <TerminalCard key={project.slug} project={project} onOpen={onOpen} />)}
      </motion.div>
    </section>
  );
}
