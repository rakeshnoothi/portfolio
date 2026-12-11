import { Box, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { projects } from "../../data/portfolio";

export function ProjectDialog({ slug, onClose }: { slug: string | null; onClose: () => void }) {
  const project = projects.find((item) => item.slug === slug);
  return (
    <Dialog open={Boolean(project)} onClose={onClose} PaperProps={{ className: "reader-dialog project-dialog" }}>
      <DialogTitle>{project?.filename}<button className="dialog-close" onClick={onClose} aria-label="Close project details">×</button></DialogTitle>
      <DialogContent>
        <Typography className="project-dialog-title">{project?.title}</Typography>
        <Box className="markdown-preview"><ReactMarkdown remarkPlugins={[remarkGfm]}>{project?.content ?? ""}</ReactMarkdown></Box>
        <Box className="project-dialog-meta"><span>Duration: {project?.duration.from} – {project?.duration.to}</span></Box>
        <Box className="chip-row">{project?.technologies.map((technology) => <span className="project-tag" key={technology}>{technology}</span>)}</Box>
      </DialogContent>
    </Dialog>
  );
}
