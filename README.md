# Prison Program — Hallmark redesign

A redesign of the IAHV Prison Program landing page
(https://us.iahv.org/portfolio/prison-program/) built to match the
program's message: inner freedom, breath, stillness, and the victim inside
the culprit — not a nonprofit conversion funnel.

## Design direction

- **Hallmark** (https://github.com/Nutlope/hallmark, v2.0.0): full redesign,
  editorial genre, Long Document shape, Counter hero, masthead nav,
  statement footer. Theme dealt by Hallmark: **Ribbon, dawn colourway**
  (warm off-white paper, quiet Instrument Sans over Figtree, hairline rules,
  slow light). The accent is anchored to IAHV's own site amber `#ed994e`
  (see `.hallmark/brand-spec.md`, fetched 2026-12-15, not guessed).
- **Signature:** a plain limestone wall photograph in the hero, and one
  amber rule at the footer. An earlier guided breathing-ring hero was
  removed at the owner's request.
- Copy is held near Hallmark's budget: one idea a screen, voices set large,
  results as quiet rows, no cards, no badges, no progress bars.

## 21st.dev components used

Retrieved through the 21st MCP (`https://21st.dev/api/mcp`) on 2026-12-15,
using both of the free tier's 2 daily component-code retrievals:

- **Breathe Ring** — @su2491251/breathe-ring (component 28403) was
  retrieved and adapted into a guided breathing hero, then removed at
  the owner's request. It no longer ships in the page.
- **Text Reveal** — @ddoemonn/text-reveal (component 23571), in
  `src/components/ui/text-reveal.tsx`, used for the founder's words.
  Only the Next.js `"use client"` directive and Tailwind class names were
  removed; the animation logic is the author's.
  https://21st.dev/@ddoemonn/components/text-reveal

Both depend on the `motion` package. A `21st check` run over the page
files returned one warning (prefer CSS motion over a runtime library);
the library is kept because both retrieved components are built on it.

## Content and sources

- Program description, founder quote, video, and Donate destination from
  https://us.iahv.org/portfolio/prison-program/ (checked 2026-12-15).
- Reach figures (800,000+ people, 100 countries, 20,000+ in the US) and
  post-program percentages as published at https://www.prisonprogram.org/
  and its testimonials page (checked 2026-12-15). Confirm current figures
  with IAHV before official use; the page says so beside the numbers.
- No recidivism-reduction percentage is claimed; none was verified.
- Testimonials are published quotes, one trimmed with an ellipsis.
- Photograph: Joselodos, CC0 via Wikimedia Commons, credited in the
  footer. It is a stand-in: replace the `window` slot with real course
  photography (participants seated, eyes closed, breathing together).

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Verification

- `npm run build` (TypeScript + Vite) passes.
- Hallmark `sloplint` static sweep: clean, 0 FAIL, 0 REFLEX, 0 WARN.
  The render tier could not run in the build environment (its Chrome
  launch was blocked by policy), so fold/contrast were judged from the
  tokens and layout rules, not screenshots. Re-run with
  `node <hallmark>/scripts/sloplint.mjs src index.html --genre editorial --render --url <dev-url>`
  where Chrome is available.

## Unslop pass

Polished with the Unslop skill by Damir Sokolovsky
(https://github.com/heydamir/unslop, CC BY 4.0) on 2026-12-15: quiet
masthead bar instead of a centred stack, flat solid surfaces instead of
gradients and machined shadows, control radius instead of pills, an ink
primary button so the photograph is the one bright element, and a
headline that names the place. Direction: a rehabilitation program for
incarcerated people and officers; character still, plain, warm; world of
cell light, stone, and breath; moment is the wall photograph; signature is
the amber footer rule.
