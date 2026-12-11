import { Box, Button } from "@mui/material";
import { useState } from "react";
import { ContactSection, ExperienceSection, HeroSection, ProjectsSection, SkillsSection } from "../components/sections";
import { ProjectDialog } from "../components/primitives";
import { QuickCommandBar } from "../components/terminal";
import { useTerminal } from "../hooks/useTerminal";

export function PortfolioPage() {
  const { execute } = useTerminal();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <>
      <Box className="page-intro"><span className="availability-dot" /> BACKEND ENGINEER <span className="intro-separator">/</span> REAL-TIME SYSTEMS</Box>
      <ProjectDialog slug={selectedProject} onClose={() => setSelectedProject(null)} />
      <HeroSection onCommand={(command) => execute(command, setSelectedProject)} />
      <ExperienceSection onCommand={(command) => execute(command, setSelectedProject)} />
      <ProjectsSection onOpen={setSelectedProject} onCommand={(command) => execute(command, setSelectedProject)} />
      <SkillsSection onCommand={(command) => execute(command, setSelectedProject)} />
      <ContactSection onCommand={(command) => execute(command, setSelectedProject)} />
      <QuickCommandBar />
      <Box className="page-bottom"><span>END OF FILE</span><Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ back to top</Button></Box>
    </>
  );
}
