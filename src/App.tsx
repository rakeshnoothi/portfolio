import { Box, Button, ThemeProvider } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { MatrixRain, ProjectDialog, TerminalWindow } from "./components";
import { FlippingText } from "./components/primitives";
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
  const navRef = useRef<HTMLElement>(null);
  const [navIndicator, setNavIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    syncRoute(location.pathname);

    const sectionRoutes = new Set(["/skills", "/experience", "/contact"]);
    if (sectionRoutes.has(location.pathname)) {
      const section = location.pathname.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => window.clearTimeout(timer);
    }

    // Dedicated pages should open at the top; avoid smooth-scroll jumps to in-page anchors.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, syncRoute]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const update = () => {
      const active = nav.querySelector<HTMLElement>("a.active");
      if (!active) {
        setNavIndicator((current) => ({ ...current, opacity: 0 }));
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      setNavIndicator({
        left: rect.left - navRect.left + nav.scrollLeft,
        width: rect.width,
        opacity: 1,
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [location.pathname]);

  return (
    <>
      <MatrixRain />
      <Box className="app-shell">
        <Box className="top-controls">
          <Box className="brand-lockup"><span className="brand-mark">RN<span>.</span></span><span>Rakesh Noothi <small>Backend Software Engineer</small></span></Box>
          <nav ref={navRef} className="site-nav" aria-label="Main navigation">
            <NavLink to="/" end><FlippingText text="Home" /></NavLink>
            <NavLink to="/projects"><FlippingText text="Projects" /></NavLink>
            <NavLink to="/writings"><FlippingText text="Writings" /></NavLink>
            <span className="site-nav-indicator" aria-hidden="true" style={{ transform: `translateX(${navIndicator.left}px)`, width: navIndicator.width, opacity: navIndicator.opacity }} />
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
