# Chess Clock ♟️⏱️

A responsive two-player chess clock built with React and Vite. The app is currently at the starter-scaffold stage; the clock and settings features below are planned.

## Tech stack

- React 19 with JavaScript (JSX)
- Vite 8
- Tailwind CSS 4
- shadcn/ui, configured with the `base-nova` style and Base UI primitives
- Lucide React icons
- Geist Variable font

## Planned features

- Two large player clocks with a clear active-player state
- Start, pause, reset, and turn-switch controls
- A list of predefined timer presets
- A custom timer form for a name and each player's time, with an option to use the same time for both
- Theme color selection
- Optional per-move increment or delay
- Sound notifications and a mobile-friendly, accessible layout

## Getting started

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

- `npm run dev` — start the Vite development server
- `npm run build` — create a production build in `dist`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## UI direction

The clock faces will be custom React components so their large time displays can be styled freely. Use shadcn/ui components for controls and settings, such as `Button` for clock actions, selectable cards or a `RadioGroup` for presets and theme colors, and a `Dialog` or `Sheet` for the custom timer form. The shadcn configuration lives in `components.json`; components are added as needed.
