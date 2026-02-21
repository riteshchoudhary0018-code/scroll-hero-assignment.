GSAP integration notes
======================

Overview
--------

This project uses GSAP (GreenSock) and the ScrollTrigger plugin to create scroll-driven animations in a Next.js (App Router) app. A small helper at `lib/gsap.ts` dynamically imports GSAP and registers `ScrollTrigger` on the client to avoid server-side import issues.

How `initGsap()` works
----------------------

- Dynamically imports `gsap` and `gsap/dist/ScrollTrigger` only on the client.
- Calls `gsap.registerPlugin(ScrollTrigger)` when available.
- Returns the `gsap` instance (or `null` on failure).

Usage (example)
----------------

In a client component (example `app/components/Hero.tsx`):

```tsx
import { useEffect, useRef } from 'react'
import { initGsap } from '../../lib/gsap'

useEffect(() => {
  let revert: (() => void) | null = null

  (async () => {
    const gsap = await initGsap()
    if (!gsap) return

    const ctx = gsap.context(() => {
      // create animations, ScrollTrigger usage etc.
    }, containerRef)

    revert = () => ctx.revert()
  })()

  return () => revert?.()
}, [])
```

Performance Tips
----------------

- Use `transform` (scale, translate, rotate) for animations to keep them on the compositor and avoid layout/reflow.
- Add `will-change: transform` to animated elements for smoother GPU acceleration (`style={{ willChange: 'transform' }}` or a utility class).
- Keep animations declarative and avoid animating properties like `width`, `height`, `top`, `left`, `margin`, or `padding` when possible.
- Use `scrub` on `ScrollTrigger` for scroll-linked smoothing, but keep values modest (0.3–1.0) to avoid janky behavior.
- Register plugins once per app lifecycle (the helper centralizes this).
- Clean up with `ctx.revert()` (or `ScrollTrigger.kill()` where appropriate) when components unmount.
- Lazy-load heavy visuals (images/videos) and prefer optimized image sizes.

Common Gotchas
-------------

- Importing GSAP server-side will fail in Next.js — always import dynamically on the client.
- Ensure your scrollable area provides enough scroll distance for the ScrollTrigger `start`/`end` mapping. Add spacer elements or use larger `end` offsets like `+=100%` to map one viewport of scrolling to animation progress.

References
----------

- GSAP docs: https://greensock.com/docs/
- ScrollTrigger: https://greensock.com/scrolltrigger/
