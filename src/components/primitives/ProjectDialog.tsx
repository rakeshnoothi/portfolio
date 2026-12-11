import { Box, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { projects } from "../../data/portfolio";

export function ProjectDialog({ slug, onClose }: { slug: string | null; onClose: () => void }) {
  const project = projects.find((item) => item.slug === slug);
  return (
    <Dialog open={Boolean(project)} onClose={onClose} PaperProps={{ className: "reader-dialog project-dialog" }}>
      <DialogTitle>{project?.filename}<button className="dialog-close" onClick={onClose} aria-label="Close project details">×</button></DialogTitle>
      <DialogContent>
        <Typography className="project-dialog-title">{project?.title}</Typography>
        <Typography className="reader-copy">{project?.detail}</Typography>
        <Box className="project-dialog-meta"><span>{project?.metric}</span></Box>
        <Box className="chip-row">{project?.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}</Box>
      </DialogContent>
    </Dialog>
  );
}
