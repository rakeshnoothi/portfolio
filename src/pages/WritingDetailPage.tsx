import { Box, Button, Typography } from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link, Navigate, useParams } from "react-router-dom";
import { writings } from "../data/portfolio";

export function WritingDetailPage() {
  const { slug } = useParams();
  const writing = writings.find((item) => item.slug === slug);

  if (!writing) return <Navigate to="/404" replace />;

  return (
    <>
      <Box className="page-intro"><span className="availability-dot" /> WRITING <span className="intro-separator">/</span> {writing.slug}</Box>
      <article className="writing-detail">
        <Box className="writing-card-meta"><time dateTime={writing.postedDate}>{writing.postedDate}</time></Box>
        <Typography className="writing-detail-title">{writing.title}</Typography>
        <Typography className="writing-card-excerpt">{writing.shortDescription}</Typography>
        <Box className="markdown-preview writing-detail-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{writing.content}</ReactMarkdown>
        </Box>
      </article>
      <Box className="page-bottom">
        <span>POSTED {writing.postedDate}</span>
        <Button className="writing-back" component={Link} to="/writings">← writing desk</Button>
      </Box>
    </>
  );
}
