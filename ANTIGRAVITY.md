# Antigravity Standing Instructions (Standing Brief)

@AGENTS.md

## Project Overview

This repository (`tt-onls`) is a full-stack web application built using **Next.js 16** (App Router) and **React 19**. It serves as a modern development playground utilizing Tailwind CSS v4 for styling.

---

## Technology Stack

- **Framework**: Next.js 16.2.9 (App Router)
- **Library**: React 19.2.4 (Canary releases)
- **Styling**: Tailwind CSS v4 (with `@tailwindcss/postcss`)
- **Language**: TypeScript 5
- **Linter**: ESLint 9

---

## Key Commands

Here are the essential scripts for developing and maintaining this project:

| Action          | Command                        | Description                         |
| :-------------- | :----------------------------- | :---------------------------------- |
| **Development** | `npm run dev` / `pnpm dev`     | Starts the local development server |
| **Build**       | `npm run build` / `pnpm build` | Compiles the production bundle      |
| **Start**       | `npm run start` / `pnpm start` | Runs the compiled production server |
| **Lint**        | `npm run lint` / `pnpm lint`   | Runs ESLint diagnostic checks       |

---

## Coding Rules & Conventions

### 1. Documentation Priority

> [!IMPORTANT]
> Because this project uses **Next.js 16**, which contains breaking changes and new APIs not present in standard pre-training data, you **MUST ALWAYS** consult the version-matched documentation located at:
>
> - [node_modules/next/dist/docs/](file:///d:/personal_data/projects/project_booked/tt-onls/node_modules/next/dist/docs/)
>
> In particular, read the API references and routing guides before making code changes.

### 2. Styling (Tailwind CSS v4)

- Leverage Tailwind CSS classes for design and layouts.
- Avoid utility classes outside standard Tailwind patterns unless explicitly requested.
- Ensure styling is fully responsive (`sm:`, `md:`, `lg:` etc.) and supports both light and dark modes.

### 3. TypeScript & Linting

- Always write type-safe TypeScript code.
- Avoid the use of `any` types; define precise interfaces or types for components and APIs.
- Fix all lint errors before concluding any task.

### 4. Component Structure

- Place UI components under standard directories or within the `app/` folder hierarchy following App Router conventions.
- Keep components focused, modular, and reusable. Use React Server Components (RSC) by default; only use `'use client'` when client-side state, hooks, or interactions are required.

### 5. Component Ecosystem (Shadcn UI & Lucide Icons)

#### Lucide Icons

- **Package**: `lucide-react`
- **Rule**: Consistently use Lucide React for all iconography across the project to maintain design harmony.
- **Convention**: Import specific icons directly. When applying dimensions, favor Tailwind utility classes (e.g., `className="size-5"`) over the explicit `size` attribute for seamless responsive adjustments.

```tsx
import { ArrowRight } from "lucide-react";
// Correct: <ArrowRight className="size-4 text-gray-500"/>
```
