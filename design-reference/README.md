# Design reference components

These are the source components supplied for the YT Success Studio website redesign. They are saved
word for word. Each file ends in `.txt`, so the Next.js type-check skips them until we build the real
versions in `src/components/ui/`.

| File | Use on the site | npm packages |
|---|---|---|
| anime-navbar.tsx | Header: floating pill nav, glowing active tab, mascot | framer-motion, lucide-react (+ tailwind/globals extends in this folder) |
| motion-footer.tsx | Footer: cinematic curtain reveal, marquee, magnetic glass pills | gsap |
| peak-chart.tsx | Live glowing chart cards (views / subscribers / earnings) | none |
| animated-card.tsx | Stacked 3D tilt cards (services, features) | framer-motion |
| animated-input.tsx | Orb input with typing placeholder (ticketing) | none |
| animated-badge.tsx | Glowing "Live" / "New" / "Verified" badges | motion, lucide-react |
| parallax-scrolling.tsx | Layered parallax hero (About) | gsap, @studio-freight/lenis (now published as `lenis`) |
| team-01.tsx + badge.tsx | Team grid (About) | motion, lucide-react, class-variance-authority |

Each `*.demo.tsx.txt` file is the usage example that came with its component.

`motion.css` holds the animation layer from the canvas design (reveals, parallax, curtain footer, glow nav, peak card, orb, tilt cards). It shows the target look for the GSAP and motion versions.
