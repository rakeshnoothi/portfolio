# Terminal Portfolio — Project Summary

## Overview

A responsive React and TypeScript portfolio designed as a dark macOS `zsh` terminal. The default view presents the portfolio as a sequence of terminal-style commands; an optional interactive shell supports command-driven navigation.

## Architecture

- **UI:** React, MUI, Motion, and a centralized terminal theme.
- **State:** Redux Toolkit tracks command history, current directory, mode, output, and contact submission status.
- **Routing:** React Router maps portfolio sections to URLs and keeps the terminal directory in sync.
- **Content:** Profile, projects, skills, writings, open-source work, social links, and filesystem entries live in `src/data/`.
- **CLI:** `src/utils/commandParser.ts` handles commands and completions; `useTerminal` connects results to Redux and routing.
- **Components:** Reusable terminal primitives and individual section components live under `src/components/`.

## Features

- Six portfolio sections with responsive layouts, project schematics, skill bars, article reader dialogs, and social links.
- Interactive shell commands: `help`, `ls`, `cd`, `cat`, `open`, `whoami`, `blog`, `pwd`, and `clear`.
- Command history, Tab completion, and route synchronization.
- Validated contact form with simulated asynchronous `200 OK` confirmation.
- Reduced-motion support and production vendor chunking.

## Development

- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript build check and generates the production bundle.
- Last verified: `npm run build` completed successfully; browser checks covered navigation, shell interactions, contact submission, and narrow-screen layout.
