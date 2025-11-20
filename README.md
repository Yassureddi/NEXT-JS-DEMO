# Next Demo Todo App

Responsive, accessible todo list built with Next.js App Router, TypeScript, and Tailwind CSS. Todos are stored in `localStorage`, so your list persists across reloads without a backend.

## Features

- Add, edit, delete, and toggle completion
- State persisted to `localStorage`
- Modular UI (`Header`, `TodoInput`, `TodoList`, `TodoItem`, `Footer`)
- Keyboard- and screen-reader-friendly controls
- Responsive layout with Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:3000 to interact with the app.

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout & metadata
    page.tsx          # Todo experience + persistence logic
    globals.css       # Tailwind + base styles
  components/
    Header.tsx
    TodoInput.tsx
    TodoItem.tsx
    TodoList.tsx
    Footer.tsx
  types/
    todo.ts           # Shared Todo type + factory
```

## Scripts

- `npm run dev` – start the local dev server
- `npm run build` – production build
- `npm run start` – run the production build
- `npm run lint` – lint the project
