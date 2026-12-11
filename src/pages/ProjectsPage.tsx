import { Box, Button } from "@mui/material";
import { useState } from "react";
import { ProjectsSection } from "../components/sections";
import { ProjectDialog } from "../components/primitives";
import { projects } from "../data/portfolio";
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
      <Box className="page-bottom"><span>{projects.length} PROJECTS</span><Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ back to top</Button></Box>
    </>
  );
}
