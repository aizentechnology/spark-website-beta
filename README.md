## Spark Learning & Performance Solutions

Premium edtech marketing website built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4.

## Stack

- Next.js 15.5.14 with the App Router
- React 19.1
- TypeScript 5 in strict mode
- Tailwind CSS 4
- `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`
- `next/font/google` with Instrument Serif, Plus Jakarta Sans, and JetBrains Mono

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `npm run dev` starts the local development server
- `npm run build` creates a production build
- `npm run start` runs the production server
- `npm run lint` runs ESLint
- `npm run typecheck` runs `tsc --noEmit`

## Project Structure

```text
src/
├── app/
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── lib/
└── styles/
```

## Design Notes

- Global tokens live in [`src/styles/globals.css`](./src/styles/globals.css)
- Shared content and navigation data live in [`src/lib/site-data.ts`](./src/lib/site-data.ts)
- The reusable component system is in [`src/components/ui`](./src/components/ui)
- The home page is composed from section components in [`src/components/sections`](./src/components/sections)

## Verification

- `npm run lint`
- `npm run typecheck`

Both should pass before deployment.
