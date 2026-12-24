# Kranthi Bachali — Portfolio

Personal portfolio for **Kranthi Bachali**, Full Stack & AI Systems Engineer (Software Engineer I @ GrowthAxl, Hyderabad, India).

Built with **React 18** and **Vite 5**.

## Features

- **Direct Recruiter-First Landing (`Overview`)** — Split hero with interactive sample architecture console (RAG Pipeline, Lakehouse, Microservices), impact metrics bento, draggable featured project cards, and current role spotlight.
- **Projects (`/#/work`)** — Filterable, searchable showcase of 8 repositories with animated SVG architecture diagrams and a slide-over case study drawer.
- **Experience (`/#/experience`)** — Deep-dive into production work at GrowthAxl (DataAxl lakehouse analytics, HIPAA-ready telehealth platform, operations telemetry).
- **Capabilities (`/#/capabilities`)** — Tech stack breakdown, dual marquee, education rings, and certifications.
- **Contact (`/#/contact`)** — One-click email copy, social links, and `mailto:` inquiry form.
- **5 Complete Color Themes** — Obsidian Gold (default), Midnight Sapphire, Emerald Carbon, Crimson Noir, and Pearl Daylight with WCAG AA-checked buttons, headers, code blocks, glows, and selections.
- **Command Palette (`⌘K` / `Ctrl+K`)** — Quick jump across pages, projects, resume download, and optional extras.
- **Optional Extras** — Interactive Lab / Portal gateway and Domain World / 2D Arena accessible from the footer and Command Palette.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.jsx` — Hash routing, theme state, Command Palette, and shell layout
- `src/App.css` — Full design system and 5 complete theme definitions
- `src/pages/` — `HomePage`, `WorkPage`, `ExperiencePage`, `CapabilitiesPage`, `ContactPage`
- `src/components/` — Header, Footer, ThemePicker, ProjectVisual, MotionPrimitives, DomainMultiverse, AnimeExplorableWorld, WelcomePortal
- `src/data/` — Portfolio and multiverse data modules
- `src/game/` — 2D canvas arena engine and Web Audio sound engine
