import { Box, Button, Typography } from "@mui/material";
import { motion } from "motion/react";
import { profile } from "../../data/portfolio";
import { fadeUpLine } from "../../utils/animations";
import { ArchitectureDiagram, CommandOutput, CommandPrompt, SyntaxChip } from "../primitives";

export function HeroSection({ onCommand }: { onCommand: (command: string) => void }) {
  return (
    <motion.section id="home" className="hero-section" variants={fadeUpLine} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
      <CommandPrompt command="whoami" />
      <CommandOutput>
        <Box className="hero-grid">
          <Box>
            <Typography className="hero-role">{profile.role}<span> · {profile.years} years</span></Typography>
            <pre className="ascii-title" aria-label="Frontend">╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮ ╭─╮<br />│F│ │R│ │O│ │N│ │T│ │E│ │N│ │D│<br />╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯ ╰─╯</pre>
            <CommandPrompt command="npx profile --detailed" muted />
            <Typography className="hero-summary">{profile.summary}</Typography>
          </Box>
          <ArchitectureDiagram />
        </Box>
        <Box className="chip-row hero-chips">{profile.stack.map((item, index) => <SyntaxChip key={item} label={item} tone={index < 2 ? "green" : index < 5 ? "cyan" : "default"} />)}</Box>
        <Box className="hero-actions">
          <Button className="cli-button cli-button--green" onClick={() => onCommand("cd projects")}><span>➜</span> run --view-projects</Button>
          <Button className="cli-button" onClick={() => onCommand("cat resume.md")}><span>➜</span> cat --resume</Button>
        </Box>
      </CommandOutput>
    </motion.section>
  );
}
