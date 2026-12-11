# Rakesh Noothi — Terminal Portfolio

## Overview

A responsive React and TypeScript portfolio for Rakesh Noothi, Backend Software Engineer and Golang Developer, designed as a dark macOS `zsh` terminal. Portfolio projects, skills, experience, and contact details are based on the supplied resume. The PDF resume and portrait are served from `public/`.

## Architecture

- **UI:** React, MUI, Motion, and a centralized terminal theme.
- **State:** Redux Toolkit tracks command history, current directory, mode, output, and contact submission status.
- **Routing:** React Router gives Projects and Writings dedicated pages, maps the other portfolio sections to URLs, and keeps the terminal directory in sync.
- **Content:** Profile, projects, skill groups, work experience, social links, writing metadata, and filesystem entries live in `src/data/`.
- **CLI:** `src/utils/commandParser.ts` handles commands and completions; `useTerminal` connects results to Redux and routing.
- **Components:** Reusable terminal primitives and individual section components live under `src/components/`.

## Features

- Resume photo in the `whoami` hero, responsive navigation, a dedicated all-projects page, a dedicated writing archive page, project schematics, categorized skills, and professional experience above featured projects.
- Interactive shell commands: `help`, `ls`, `cd`, `cat`, `open`, `whoami`, `blog`, `pwd`, and `clear`.
- Command history, Tab completion, and route synchronization.
- Validated contact form with simulated asynchronous `200 OK` confirmation.
- Reduced-motion support and production vendor chunking.

## Development

- Downloadable resume: `public/Rakesh_Noothi_Backend_Engineer.pdf`.
- Portrait asset: `public/rakesh-noothi-professional-photo.png`.
- The writing archive is ready for posts and currently displays an in-progress empty state; no posts were supplied.
- The education and achievements section was removed at the user's request.
- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript build check and generates the production bundle.
- Last verified: `npm run build` completed successfully; browser checks covered navigation, shell interactions, contact submission, resume asset delivery, and narrow-screen layout.
