# Rakesh Noothi — Terminal Portfolio

## Overview

A responsive React and TypeScript portfolio for Rakesh Noothi, Backend Software Engineer and Golang Developer, designed as a dark macOS `zsh` terminal. Portfolio projects, skills, experience, and contact details are based on the supplied resume. The PDF resume and portrait are served from `public/`.

## Architecture

- **UI:** React, MUI, Motion, and a centralized terminal theme.
- **State:** Redux Toolkit tracks command history, current directory, mode, output, and contact submission status.
- **Routing:** React Router gives Projects and Writings dedicated pages, maps the other portfolio sections to URLs, and keeps the terminal directory in sync.
- **Content:** Profile, skill groups, experience, social links, and filesystem entries live in `src/data/portfolio.ts`. Projects and writings are loaded from root-level Markdown files and parsed by `src/utils/markdown.ts`.
- **CLI:** `src/utils/commandParser.ts` handles commands and completions; `useTerminal` connects results to Redux and routing.
- **Components:** Reusable terminal primitives and individual section components live under `src/components/`.

## Features

- Resume photo in the `whoami` hero (resolved relative to Vite's deployment base path), responsive navigation, a dedicated all-projects page, a dedicated writing archive page, project schematics, categorized skills, and professional experience above featured projects.
- Project case studies render from `projects/*.md` in the project preview dialog. Add a Markdown file with `slug`, `title`, `description`, comma-separated `tags`, `metric`, and a `diagram` (`pipeline`, `gateway`, or `tender`) in YAML frontmatter, followed by its Markdown content.
- Writing posts render from `writing/*.md`. Add YAML frontmatter with `slug`, `title`, `date`, and `excerpt`, followed by the post body. The archive has an empty state while the folder contains no posts.
- The standard portfolio pages do not include a command-entry panel. Command input is available only after entering Interactive Mode.
- Interactive shell commands: `help`, `ls`, `cd`, `cat`, `open`, `whoami`, `blog`, `pwd`, and `clear`.
- Command history, Tab completion, and route synchronization.
- Validated contact form with simulated asynchronous `200 OK` confirmation.
- Reduced-motion support and production vendor chunking.

## Development

- Downloadable resume: `public/Rakesh_Noothi_Backend_Engineer.pdf`.
- Portrait asset: `public/rakesh-noothi-professional-photo.png`.
- The writing archive is ready for posts and currently displays an in-progress empty state; no posts were supplied. Keep `writing/.gitkeep` so the empty content directory remains tracked.
- The education and achievements section was removed at the user's request.
- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript build check and generates the production bundle.
- Verified for the Markdown-content update: `npm run build` completed successfully; browser checks confirmed the photo loads at full dimensions, project Markdown previews and CLI `cat` output work, writing Markdown (including GFM tables) renders, interactive mode is the only command-entry UI, and the 390px layout has no horizontal overflow.
