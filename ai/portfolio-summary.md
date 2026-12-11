# Rakesh Noothi — Terminal Portfolio

## Overview

A responsive React and TypeScript portfolio for Rakesh Noothi, Backend Software Engineer and Golang Developer, designed as a dark macOS `zsh` terminal. Portfolio projects, skills, experience, and contact details are based on the supplied resume. The PDF resume and portrait are served from `public/`.

## Architecture

- **UI:** React, MUI, Motion, and a centralized terminal theme.
- **State:** Redux Toolkit tracks command history, current directory, mode, output, and contact submission status.
- **Routing:** React Router gives Projects and Writings dedicated pages, maps the other portfolio sections to URLs, and keeps the terminal directory in sync.
- **Content:** Profile, skill groups, and social links live in `src/data/portfolio.ts`; virtual filesystem entries live in `src/data/filesystem.ts`. Projects, experience, and writing entries each have a folder with a `card.json` and `content.md`; `src/utils/markdown.ts` validates the card data and pairs it with the Markdown. Experience entries render inline on the home page without a dedicated page or navigation item.
- **CLI:** `src/utils/commandParser.ts` handles commands and completions; `useTerminal` connects results to Redux and routing.
- **Components:** Reusable terminal primitives and individual section components live under `src/components/`.

## Features

- Resume photo in the `whoami` hero (resolved relative to Vite's deployment base path), responsive navigation, a dedicated all-projects page, a dedicated writing archive page, project schematics, categorized skills, and professional experience above featured projects.
- Project case studies render from `projects/<slug>/content.md` in the project preview dialog. Their `card.json` schema is `title`, `summary`, `technologies` (string array), and `duration` (`from` and `to` strings).
- Professional experience is loaded from `experience/<slug>/card.json` and `content.md`; cards use `role`, `company`, `duration` (`from` and `to`), and `summary` and display inline on the home page.
- Writing cards are built from `writing/<slug>/card.json` (`title`, `summary`, `datePosted` in `YYYY-MM-DD` format). Selecting a card navigates to `/writings/<slug>` and renders `content.md` as a full page.
- The standard portfolio pages do not include a command-entry panel. Command input is available only after entering Interactive Mode.
- Interactive shell commands: `help`, `ls`, `cd`, `cat`, `open`, `download resume`, `whoami`, `blog`, `pwd`, and `clear`.
- `download resume` triggers a download of the same PDF linked in the hero section.
- The CLI root listing omits the portrait image; `contact.json` is listed at the root and under `contact/`, and `cat contact.json` prints profile contact details from the portfolio data.
- Command history, Tab completion, and route synchronization.
- Validated contact form with simulated asynchronous `200 OK` confirmation.
- Animated Matrix-style background, reduced-motion support, and production vendor chunking.

## Development

- Content authoring instructions: [content-authoring-guide.md](./content-authoring-guide.md).
- Downloadable resume: `public/Rakesh_Noothi_Backend_Engineer.pdf`.
- Portrait asset: `public/rakesh-noothi-professional-photo.png`.
- Sample writing entries demonstrate the folder-based card and Markdown format: `writing/designing-a-reliable-real-time-vehicle-data-pipeline/` and `writing/what-is-apache-kafka/`.
- The project archive contains the Vehicle Tracking System and SMS Gateway Platform; Tender Analysis was removed at the user's request.
- The education and achievements section was removed at the user's request.
- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript build check and generates the production bundle.
- Latest verification: `npm run build` completed successfully; browser checks confirmed the whoami hero no longer shows experience years or location, both JSON-backed project cards render with Markdown previews, writing cards navigate to reloadable slug routes, browser back returns to the archive, and unknown writing slugs reach the 404 page.
