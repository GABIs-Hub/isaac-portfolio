# Isaac Ogabi's portfolio

One-page site for Isaac Ogabi, a quality control manager and building engineer in Lagos.
Live at <https://isaac-ogabi.vercel.app>.

React 19, TypeScript, Tailwind CSS v4 and Vite. The typeface is Archivo, served from the site itself.

## Run it

```bash
npm install
npm run dev      # local server
npm run lint
npm run build    # type-check, then build to dist/
```

## Change the content

All facts and most text are in [`src/content.ts`](src/content.ts). The headline and the About text are in
`src/sections/`, and the search and sharing text is in `index.html`.

Education and training are in the `credentials` list. Add a `verifyUrl` when the issuer has a public page that
confirms it.

When Isaac changes job, add the new one to the top of `jobs` and put an end date on the old one. Nothing else on
the site names his current employer as current.

## Structure

```
src/
  content.ts      facts: projects, jobs, training, contact details
  index.css       colours, type sizes, buttons
  sections/       one component for each part of the page
  seats/          the 100,000-seat drawing in the opening
    geometry.ts   where each seat goes (no drawing code)
    renderer.ts   draws the seats and the lens on canvas
    SeatField.tsx pointer, button, resize and reduced-motion handling
public/
  images/isaac.jpg   portrait (400 × 400; a larger original would be better)
  og-image.jpg       picture shown when the link is shared
```

## Styling note

Keep custom element styles inside `@layer base`. A reset outside a layer, such as `* { padding: 0 }`,
overrides every Tailwind v4 spacing class.
