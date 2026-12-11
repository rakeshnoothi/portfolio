import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { useState } from "react";
import { writings } from "../../data/portfolio";
import { CommandPrompt } from "../primitives";

export function WritingsSection({ onCommand }: { onCommand: (command: string) => void }) {
  const [selected, setSelected] = useState<(typeof writings)[number] | null>(null);
  return (
    <section id="writings" className="portfolio-section">
      <Typography className="section-title">Writings <span className="section-count">[03]</span></Typography>
      <CommandPrompt command="blog list --limit=3" onClick={() => onCommand("blog list --limit=3")} muted />
      <Box className="writing-list">
        {writings.map((post) => (
          <Button key={post.slug} className="writing-entry" onClick={() => setSelected(post)} disableRipple>
            <span className="writing-file"><time>{post.date}</time><b>{post.slug}</b><span>↗</span></span>
            <span className="writing-title">{post.title}</span>
          </Button>
        ))}
      </Box>
      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} PaperProps={{ className: "reader-dialog" }}>
        <DialogTitle>{selected?.slug}<button className="dialog-close" onClick={() => setSelected(null)}>×</button></DialogTitle>
        <DialogContent><Typography className="reader-date">{selected?.date} · Alex Morgan</Typography><Typography className="reader-title">{selected?.title}</Typography><Typography className="reader-copy">Good interfaces are built from systems that help teams make consistent decisions. This note explores practical patterns, trade-offs, and small habits that keep frontend architecture flexible as a product grows.</Typography></DialogContent>
      </Dialog>
    </section>
  );
}
