import { Box, Button, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useState } from "react";
import { profile } from "../../data/portfolio";
import { fadeUpLine } from "../../utils/animations";
import { ArchitectureDiagram, CommandOutput, CommandPrompt, SyntaxChip } from "../primitives";

export function HeroSection({ onCommand }: { onCommand: (command: string) => void }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <motion.section id="home" className="hero-section" variants={fadeUpLine} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
      <CommandPrompt command="whoami" />
      <CommandOutput>
        <Box className="hero-grid">
          <Box>
            <Box className="hero-identity">
              {photoFailed
                ? <Box className="profile-photo profile-photo--fallback" role="img" aria-label={`Portrait of ${profile.name}`}>RN</Box>
                : <img className="profile-photo" src={`${import.meta.env.BASE_URL}${profile.photoUrl}`} alt={`Portrait of ${profile.name}`} onError={() => setPhotoFailed(true)} />}
              <Box className="hero-identity-copy">
                <Typography className="hero-name">{profile.name}</Typography>
                <Typography className="hero-role">{profile.role}<span> · {profile.years} years</span></Typography>
                <Typography className="hero-location">{profile.location}</Typography>
              </Box>
            </Box>
            <pre className="ascii-title" aria-label="Backend">╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮<br />│B│ │A│ │C│ │K│ │E│ │N│ │D│<br />╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯</pre>
            <CommandPrompt command="npx profile --detailed" muted />
            <Typography className="hero-summary">{profile.summary}</Typography>
          </Box>
          <ArchitectureDiagram />
        </Box>
        <Box className="chip-row hero-chips">{profile.stack.map((item, index) => <SyntaxChip key={item} label={item} tone={index < 2 ? "green" : index < 5 ? "cyan" : "default"} />)}</Box>
        <Box className="hero-actions">
          <Button className="cli-button cli-button--green" onClick={() => onCommand("cd projects")}><span>➜</span> run --view-projects</Button>
          <Button className="cli-button" onClick={() => onCommand("cat --resume")}><span>➜</span> cat --resume</Button>
          <Button className="cli-button cli-button--download" component="a" href={profile.resumeUrl} download="Rakesh_Noothi_Backend_Engineer.pdf"><span>↓</span> download_resume.pdf</Button>
        </Box>
      </CommandOutput>
    </motion.section>
  );
}
