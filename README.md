# Rakesh Noothi — Terminal Portfolio

A responsive developer portfolio styled after a dark macOS `zsh` terminal. Browse projects, skills, experience, and technical writing through the standard page or switch to an interactive shell.

## Features

- Interactive terminal with command history, Tab completion, and route-aware directories.
- Portfolio commands including `help`, `ls`, `cd`, `cat`, `open`, `download resume`, `blog`, and `whoami`.
- Project case studies, professional experience, and technical writing loaded from Markdown and JSON content files.
- Dedicated project and writing pages with shareable routes.
- Responsive layout, animated Matrix-inspired background, and reduced-motion support.
- Resume download and contact form.

## Tech stack

React 19 · TypeScript · Vite · Material UI · Redux Toolkit · React Router · Motion

## Getting started

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Adding portfolio content

Projects, experience entries, and writings are discovered from their content folders; adding an entry with the existing schema does not require changes to React components.

```text
projects/<project-slug>/
  card.json
  content.md

experience/<experience-slug>/
  card.json
  content.md

writing/<writing-slug>/
  card.json
  content.md
```

Experience entries appear inline on the home page and do not have a dedicated page or navigation item. Each `card.json` contains the summary and metadata used for display, while `content.md` holds the Markdown details. See the [content authoring guide](ai/content-authoring-guide.md) for schemas, examples, validation, and details about when code changes are needed.

## Project structure

- `src/components/` — terminal UI, reusable primitives, and portfolio sections.
- `src/data/` — profile, portfolio content loaders, and virtual terminal filesystem.
- `src/hooks/` — terminal and Redux hooks.
- `src/store/` — Redux state.
- `src/utils/` — command parsing, Markdown validation, and animation variants.
- `projects/`, `experience/`, and `writing/` — data-driven portfolio content.
- `public/` — static assets, including the resume PDF.
