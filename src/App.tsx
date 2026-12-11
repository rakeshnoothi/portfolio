import { Box, Button, ThemeProvider } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { InteractiveTerminal } from "./components/terminal";
import { TerminalWindow } from "./components/primitives";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { terminalTheme } from "./theme/terminalTheme";
import { useAppDispatch, useAppSelector } from "./hooks/redux";
import { useTerminal } from "./hooks/useTerminal";
import { setInteractive } from "./store/terminalSlice";
import { projects } from "./data/portfolio";
import "./styles.css";

function PortfolioShell() {
  const dispatch = useAppDispatch();
  const { interactive } = useAppSelector((state) => state.terminal);
  const { syncRoute } = useTerminal();
  const location = useLocation();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    syncRoute(location.pathname);
    const section = location.pathname.slice(1);
    if (section) window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }, [location.pathname, syncRoute]);

  return (
    <Box className="app-shell">
      <Box className="top-controls">
        <Box className="brand-lockup"><span className="brand-mark">AM<span>.</span></span><span>Alex Morgan <small>Frontend Architect</small></span></Box>
        <Button className={`mode-toggle ${interactive ? "mode-toggle--active" : ""}`} onClick={() => dispatch(setInteractive(!interactive))}>
          <span className="mode-icon">&gt;_</span>{interactive ? "Exit Interactive Mode" : "Enter Interactive Mode"}<small>{interactive ? "Return to portfolio" : "Navigate sections as folders"}</small>
        </Button>
      </Box>
      <TerminalWindow>
        <AnimatePresence mode="wait">
          {interactive
            ? <motion.div key="interactive" className="mode-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><InteractiveTerminal onOpenProject={setSelectedProject} /></motion.div>
            : <motion.div key="portfolio" className="mode-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Routes>
              <Route path="/" element={<PortfolioPage />} />
              <Route path="/projects" element={<PortfolioPage />} />
              <Route path="/skills" element={<PortfolioPage />} />
              <Route path="/writings" element={<PortfolioPage />} />
              <Route path="/personal" element={<PortfolioPage />} />
              <Route path="/contact" element={<PortfolioPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes></motion.div>}
        </AnimatePresence>
      </TerminalWindow>
      {selectedProject && interactive && (
        <div className="project-overlay" role="dialog" aria-modal="true">
          <div className="project-overlay-card">
            <button className="dialog-close" onClick={() => setSelectedProject(null)}>×</button>
            <span className="file-name">{projects.find((item) => item.slug === selectedProject)?.filename}</span>
            <h2>{projects.find((item) => item.slug === selectedProject)?.title}</h2>
            <p>{projects.find((item) => item.slug === selectedProject)?.detail}</p>
            <Button className="cli-button" onClick={() => setSelectedProject(null)}>close</Button>
          </div>
        </div>
      )}
      <footer className="outer-footer"><span>MADE WITH INTENTION</span><span>© 2025 ALEX MORGAN</span><a href="mailto:hello@alexmorgan.dev">LET’S BUILD SOMETHING ↗</a></footer>
    </Box>
  );
}

export default function App() {
  return <ThemeProvider theme={terminalTheme}><BrowserRouter><PortfolioShell /></BrowserRouter></ThemeProvider>;
}
