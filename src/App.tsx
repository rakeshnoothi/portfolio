import { Box, Button, ThemeProvider } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { MatrixRain, ProjectDialog, TerminalWindow } from "./components";
import { InteractiveTerminal } from "./components/terminal";
import { NotFoundPage, PortfolioPage, ProjectsPage, WritingDetailPage, WritingsPage } from "./pages";
import { terminalTheme } from "./theme/terminalTheme";
import { useAppDispatch, useAppSelector } from "./hooks/redux";
import { useTerminal } from "./hooks/useTerminal";
import { setInteractive } from "./store/terminalSlice";
import "./styles.css";

function PortfolioShell() {
  const dispatch = useAppDispatch();
  const { interactive } = useAppSelector((state) => state.terminal);
  const { syncRoute } = useTerminal();
  const location = useLocation();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    syncRoute(location.pathname);
    if (location.pathname.startsWith("/writings/")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const section = location.pathname.slice(1);
    if (section) window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }, [location.pathname, syncRoute]);

  return (
    <>
      <MatrixRain />
      <Box className="app-shell">
        <Box className="top-controls">
          <Box className="brand-lockup"><span className="brand-mark">RN<span>.</span></span><span>Rakesh Noothi <small>Backend Software Engineer</small></span></Box>
          <nav className="site-nav" aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/writings">Writings</NavLink>
          </nav>
          <Button
            className={`mode-toggle ${interactive ? "mode-toggle--active" : ""}`}
            onClick={() => dispatch(setInteractive(!interactive))}
            aria-pressed={interactive}
          >
            <span className="mode-icon">&gt;_</span>{interactive ? "Exit interactive mode" : "Enter interactive mode"}
          </Button>
        </Box>
        <TerminalWindow>
          <AnimatePresence mode="wait">
            {interactive
              ? <motion.div key="interactive" className="mode-view" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><InteractiveTerminal onOpenProject={setSelectedProject} /></motion.div>
              : <motion.div key="portfolio" className="mode-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Routes>
                <Route path="/" element={<PortfolioPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/writings" element={<WritingsPage />} />
                <Route path="/writings/:slug" element={<WritingDetailPage />} />
                <Route path="/skills" element={<PortfolioPage />} />
                <Route path="/experience" element={<PortfolioPage />} />
                <Route path="/contact" element={<PortfolioPage />} />
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes></motion.div>}
          </AnimatePresence>
        </TerminalWindow>
        <ProjectDialog slug={interactive ? selectedProject : null} onClose={() => setSelectedProject(null)} />
        <footer className="outer-footer"><span>BUILT WITH GO & CURIOSITY</span><span>© 2026 RAKESH NOOTHI</span><a href="mailto:rakeshnoothi9@gmail.com">LET’S CONNECT ↗</a></footer>
      </Box>
    </>
  );
}

export default function App() {
  return <ThemeProvider theme={terminalTheme}><BrowserRouter><PortfolioShell /></BrowserRouter></ThemeProvider>;
}
