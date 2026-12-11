import { Box, Button, Typography } from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { writings } from "../data/portfolio";
import { CommandPrompt, SyntaxChip } from "../components/primitives";
import { useTerminal } from "../hooks/useTerminal";

export function WritingsPage() {
  const { execute } = useTerminal();

  return (
    <>
      <Box className="page-intro"><span className="availability-dot" /> WRITINGS <span className="intro-separator">/</span> ENGINEERING NOTES</Box>
      <section id="writings" className="portfolio-section writings-page">
        <Typography className="section-title">Writing Desk <span className="section-count">[{writings.length}]</span></Typography>
        <CommandPrompt command="blog list" onClick={() => execute("blog list")} muted />
        {writings.length ? (
          <Box className="writing-archive">
            {writings.map((writing) => (
              <article className="writing-card" key={writing.slug}>
                <Box className="writing-card-meta"><time>{writing.date}</time><span>{writing.slug}</span></Box>
                <Typography className="writing-card-title">{writing.title}</Typography>
                <Typography className="writing-card-excerpt">{writing.excerpt}</Typography>
                <Box className="markdown-preview"><ReactMarkdown remarkPlugins={[remarkGfm]}>{writing.content}</ReactMarkdown></Box>
              </article>
            ))}
          </Box>
        ) : (
          <Box className="writing-empty">
            <SyntaxChip label="drafts in progress" tone="green" />
            <Typography className="writing-empty-title">The next post is being written.</Typography>
            <Typography className="writing-empty-copy">This is the blog archive. New engineering notes will appear here when they are ready.</Typography>
          </Box>
        )}
      </section>
      <Box className="page-bottom"><span>WRITING ARCHIVE</span><Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ back to top</Button></Box>
    </>
  );
}
