# Adding Projects, Experience, and Writings

This guide explains the folder and card format used to add projects, professional experience, and writing entries to the portfolio. Follow the existing schema and no React or TypeScript changes are needed for new entries.

## Folder layout

Each entry has its own folder. The folder name is its URL/CLI slug.

```text
projects/
  <project-slug>/
    card.json
    content.md

experience/
  <experience-slug>/
    card.json
    content.md

writing/
  <writing-slug>/
    card.json
    content.md
```

Use lowercase kebab-case for folder names, such as `vehicle-tracking-system`. Do not add a `slug` field to `card.json`; the folder name supplies it. Project and writing slugs are used in routes and the CLI; experience slugs are used in the inline home section and CLI only.

## Project card

Create `projects/<project-slug>/card.json` with exactly these fields:

```json
{
  "title": "Project title",
  "summary": "A concise summary shown on the project card.",
  "technologies": ["Go", "Kafka", "PostgreSQL"],
  "duration": {
    "from": "July 2025",
    "to": "Present"
  }
}
```

Put the full project description in `projects/<project-slug>/content.md`. Use Markdown headings, lists, links, images, tables, and fenced code blocks as needed. Do not add YAML frontmatter; the card metadata belongs in `card.json`.

Projects appear on the home page's Featured Projects section and the `/projects` archive. The card shows the title, summary, technologies, and duration. Its **open** action displays the Markdown content in a project preview.

## Writing card

Create `writing/<writing-slug>/card.json` with exactly these fields:

```json
{
  "title": "Writing title",
  "summary": "A concise summary shown on the writing card.",
  "datePosted": "2026-12-11"
}
```

`datePosted` must be a real calendar date in `YYYY-MM-DD` format. Put the complete article in `writing/<writing-slug>/content.md`, without YAML frontmatter.

Writing cards appear at `/writings`, newest first. Selecting a card navigates to `/writings/<writing-slug>`, where the full Markdown article is rendered. Unknown slugs go to the 404 page.

## Experience card

Create `experience/<experience-slug>/card.json` with exactly these fields:

```json
{
  "role": "Associate Software Developer",
  "company": "Company name",
  "duration": {
    "from": "July 2025",
    "to": "Present"
  },
  "summary": "A concise summary of the role."
}
```

Put role details and accomplishments in `experience/<experience-slug>/content.md` as Markdown. Experience entries appear in the Professional Experience section on the home page and in the interactive terminal's `experience/` directory. They do not have a dedicated page or navigation item.

## What happens when a new folder is added

`src/data/portfolio.ts` uses Vite `import.meta.glob` patterns to load every `card.json` and `content.md` under the project, experience, and writing folders. `src/utils/markdown.ts` pairs files by folder, derives each slug, and validates the JSON and Markdown content.

When both files are present and valid:

- The new project is included in the project data, project cards, project count, CLI listings, and project completion suggestions.
- The new writing is included in the writing data, `/writings` cards, writing count, `/writings/<slug>` route, and CLI listings.
- The new experience appears in the home-page section, the experience count, and CLI listings; no page or navigation entry is added.
- Writing entries are sorted by `datePosted`; project and experience entries are sorted by folder path.
- Vite development mode normally refreshes the page when these files change. Production deployments must run `npm run build` and publish the new build.

There is no need to register an individual entry in a React component or add a route for each writing. Experience stays inline on the home page and has no dedicated route.

## When code changes are required

The card schemas are intentionally strict. Invalid JSON, missing fields, unknown fields, empty Markdown, or an unmatched `card.json`/`content.md` pair produces an explicit error instead of silently omitting the entry.

If you want to add or rename a card field, update all of the following:

1. The `Project`, `Experience`, or `Writing` type and matching parser/validation in `src/data/portfolio.ts` and `src/utils/markdown.ts`.
2. The relevant display component: `src/components/primitives/TerminalCard.tsx`, `src/components/sections/ExperienceSection.tsx`, or `src/pages/WritingsPage.tsx`.
3. Any detail view that should display the new field: `src/components/primitives/ProjectDialog.tsx` or `src/pages/WritingDetailPage.tsx`. Experience remains inline and does not get a dedicated page.
4. CLI output/completion behavior in `src/utils/commandParser.ts`, if the field should appear in the terminal.
5. This guide and the example cards so they document the updated schema.

Adding another entry with the existing schema requires no code changes. A new content category, different folder/file naming, or new navigation behavior requires updating the globs and loader in `src/data/portfolio.ts`, the parser in `src/utils/markdown.ts`, and the appropriate page/component and route in `src/App.tsx`.

## Validation

After adding content, run:

```sh
npm run build
```

If the build reports a content parsing error, check the exact field names, JSON syntax, folder slug, and that both `card.json` and `content.md` exist in the same folder.
