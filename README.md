# TaskBoard — ABC Corp Team Task Manager

TaskBoard is the capstone application for the Angular & Node.js Full Stack Developer course.
This folder is the Angular workspace created with `ng new`.

## Project tour

| File or folder | What it does |
|---|---|
| `angular.json` | Workspace configuration: how `ng build`, `ng serve` and `ng test` run this project |
| `package.json` | npm dependencies (Angular, RxJS, TypeScript) and the npm scripts `start`, `build`, `test` |
| `tsconfig.json` | TypeScript compiler options, including `strict` mode and strict template checking |
| `src/main.ts` | Entry point: bootstraps the root `App` component with `appConfig` |
| `src/app/app.config.ts` | Application-wide providers such as the router |
| `src/app/app.ts` / `app.html` / `app.css` | The root component: class, template and styles |
| `src/app/models/task.ts` | The `Task` interface and its union types |
| `src/index.html` | The single HTML page; `<app-root>` is where Angular renders |
| `public/` | Static files copied unchanged into the build |

## Components

- **Header** — one job, on every page.
- **Dashboard** — container arranging the overview.
- **SummaryTile** — repeats per metric.
- **TaskCard** — repeats per task.

## State

tasks and search are writable signals; all tiles are computed; the effect only logs. This keeps one source of truth in the signals and derives everything else.

## Run it

```
npm install
ng serve
```

Open http://localhost:4200.
