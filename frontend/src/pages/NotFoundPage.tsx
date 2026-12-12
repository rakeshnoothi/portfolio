import { Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return <div className="not-found"><Typography className="section-title">404 — route not found</Typography><Typography>That directory does not exist in this portfolio.</Typography><Button component={Link} to="/">cd ~</Button></div>;
}
