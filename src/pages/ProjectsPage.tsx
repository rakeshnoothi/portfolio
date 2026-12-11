import { Box, Button } from "@mui/material";
import { useState } from "react";
import { ProjectsSection } from "../components/sections";
import { ProjectDialog } from "../components/primitives";
import { QuickCommandBar } from "../components/terminal";
import { useTerminal } from "../hooks/useTerminal";

export function ProjectsPage() {
  const { execute } = useTerminal();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <>
      <Box className="page-intro"><span className="availability-dot" /> PROJECT ARCHIVE <span className="intro-separator">/</span> PRODUCTION SYSTEMS</Box>
      <ProjectDialog slug={selectedProject} onClose={() => setSelectedProject(null)} />
      <ProjectsSection
        title="All Projects"
        onOpen={setSelectedProject}
        onCommand={(command) => execute(command, setSelectedProject)}
      />
      <QuickCommandBar />
      <Box className="page-bottom"><span>3 PROJECTS</span><Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ back to top</Button></Box>
    </>
  );
}
