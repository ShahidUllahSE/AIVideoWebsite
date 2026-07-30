# VideoWebsite

React + TypeScript app scaffolded with Vite and styled-components.

## Stack

- **Vite** — build tooling & dev server
- **React 19** + **TypeScript**
- **styled-components** — CSS-in-JS with theming

## Scripts

```bash
npm run dev      # start development server
npm run build    # typecheck + production build
npm run preview  # preview production build
npm run lint     # run oxlint
```

## Folder structure

```
src/
├── assets/          # static assets (images, fonts)
├── components/
│   ├── layout/      # Header, Footer, Layout shell
│   └── ui/          # reusable primitives (Button, Container)
├── constants/       # app-wide constants & routes
├── features/        # domain modules (videos, auth, …)
├── hooks/           # shared custom hooks
├── pages/           # route-level pages
├── styles/          # theme, GlobalStyles, styled-components types
├── types/           # shared TypeScript types
├── utils/           # pure helpers
├── App.tsx
└── main.tsx
```

## Path aliases

Import from `@/` instead of relative paths:

```ts
import { Button } from '@/components/ui'
import { theme } from '@/styles'
```
