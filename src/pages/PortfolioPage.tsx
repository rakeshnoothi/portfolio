import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { useState } from "react";
import { projects } from "../data/portfolio";
import { ContactSection, HeroSection, PersonalSection, ProjectsSection, SkillsSection, WritingsSection } from "../components/sections";
import { QuickCommandBar } from "../components/terminal";
import { useTerminal } from "../hooks/useTerminal";

export function PortfolioPage() {
  const { execute } = useTerminal();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const project = projects.find((item) => item.slug === selectedProject);

  return (
    <>
      <Box className="page-intro"><span className="availability-dot" /> FRONTEND ARCHITECT <span className="intro-separator">/</span> BUILDING FOR THE WEB</Box>
      {selectedProject && (
        <Dialog open onClose={() => setSelectedProject(null)} PaperProps={{ className: "reader-dialog project-dialog" }}>
          <DialogTitle>{project?.filename}<button className="dialog-close" onClick={() => setSelectedProject(null)}>×</button></DialogTitle>
          <DialogContent>
            <Typography className="project-dialog-title">{project?.title}</Typography>
            <Typography className="reader-copy">{project?.detail}</Typography>
            <Box className="project-dialog-meta"><span>★ {project?.stars}</span><span>{project?.metric}</span></Box>
            <Box className="chip-row">{project?.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}</Box>
          </DialogContent>
        </Dialog>
      )}
      <HeroSection onCommand={(command) => execute(command, setSelectedProject)} />
      <ProjectsSection onOpen={setSelectedProject} onCommand={(command) => execute(command, setSelectedProject)} />
      <SkillsSection onCommand={(command) => execute(command, setSelectedProject)} />
      <WritingsSection onCommand={(command) => execute(command, setSelectedProject)} />
      <PersonalSection onCommand={(command) => execute(command, setSelectedProject)} />
      <ContactSection onCommand={(command) => execute(command, setSelectedProject)} />
      <QuickCommandBar />
      <Box className="page-bottom"><span>END OF FILE</span><Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ back to top</Button></Box>
    </>
  );
}
