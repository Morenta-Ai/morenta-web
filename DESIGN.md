# Design decisions

These are the rules the site is built on. Read this before adding a section or a page, and change it here first
if a rule needs to change.

## 1. Colour

The site is dark by default, on warm graphite rather than navy, with one ember accent. Sections can switch to
the light palette by adding the `theme-light` class, which redefines the same tokens, so components never
need to know which background they sit on.

| Token | Dark (default) | Light (`theme-light`) | Use |
| --- | --- | --- | --- |
| `canvas` | `#0b0b0c` | `#f3f2ee` | Section background |
| `raised` | `#151517` | `#ffffff` | Cards, bands and panels |
| `fg` | `#f2f1ed` (17.4:1) | `#121214` (16.7:1) | Headings and body text |
| `fg-muted` | `#a7a7ad` (8.2:1) | `#47474d` (8.2:1) | Secondary text |
| `fg-subtle` | `#7f7f86` (5.0:1) | `#65656c` (5.2:1) | Labels and metadata |
| `line`, `line-strong` | `#232326`, `#37373c` | `#e1dfd8`, `#c8c5bc` | Rules and borders |
| `accent-fg` | `#ff8048` (7.9:1) | `#b4410f` (5.1:1) | Accent text and focus rings |
| `accent` | `#ff6a2b` | `#ff6a2b` | Primary buttons, the logo and small markers |
| `on-accent` | `#0b0b0c` (6.9:1) | `#0b0b0c` | Text on `accent` |

Why these colours:

- The founders preferred a dark, atmospheric look. Graphite keeps that feel without echoing the navy and lime
  of the Revive apps shown in the case study, so the product screenshots stand out instead of blending in.
- Blue is the colour people most often name as trustworthy (Adobe's 2025 survey put it first, at 54%), but most
  software companies already use it. Near-black reads as premium and serious, and black was the second most
  trusted colour in the same survey.
- Purple, indigo and blue-to-purple gradients are the most common tell of AI-generated sites. We do not use them.
- A single warm ember accent stands out on graphite and on the light bands. It stays rare: primary buttons,
  the logo, small dots and the full stop that ends key headings. It is never a large background.
- Every text pairing passes WCAG AA, as listed above.

## 2. Type

- Headings: Bricolage Grotesque, semibold, tight tracking (`-0.03em` on the hero). It has more character
  than the usual defaults (Inter, Space Grotesk, Geist), which are on every list of generated-site tells.
- Body: IBM Plex Sans, 400 to 600. It is plain and reads as engineered, which suits a software company.
- Labels and metadata: IBM Plex Mono at `text-xs`, sentence case. No all-caps tracked labels.

## 3. Layout

- The site is a single page. The nav scrolls to each section (services, work, process, about, FAQ, contact)
  and highlights the one in view. Only legal pages have their own routes: the privacy notice, and the privacy
  policy and account deletion page for the Revive Fashion app.
- The header is a floating bar. The hero has a soft static spotlight and a dot grid fading out from the top.
- Process and about sit on an inverted light band in the middle of the page, which breaks up the dark and gives
  the page a rhythm.
- Sections are separated by rules and space, not by wrapping everything in cards. A card is used only when
  its content is one object (a project, a person, the closing call to action).
- Radius is `rounded-lg` for controls and `rounded-card` (12px) for panels. No pill buttons.
- Shadows only on product screenshots, so the phones read as objects. The phones tilt slightly in the hero and
  on project cards.
- Order sections by the story: show real work early, then explain how we work, then ask.

## 4. Imagery

- Real product screenshots only. No stock photos, generated illustrations, emoji or decorative icon rows.
- Partner and client logos are shown only once they are real and approved.

## 5. Copy

- Write sentences only Morenta could write. If the line still works after swapping in another agency's
  name, rewrite it.
- No em dashes. No invented numbers, testimonials or logos.

## 6. Motion

- The hero rises in once on load, staggered by 80 ms. Nothing else animates on scroll.
- The technology band scrolls slowly and pauses on hover.
- Hover states change colour or nudge an arrow (150 to 200 ms). No floating blobs, no glass cards, no fog.
- Everything respects `prefers-reduced-motion`.

## What we kept from the reference site

The NexaCode AI portfolio was the starting point: a dark opening, a floating header, a giant ghosted wordmark,
a featured project in a frame, a scrolling technology band, a process section, an FAQ and a strong closing call
to action. We did not take its surface styling (glass cards, drifting aurora glows, gradient text, Space
Grotesk with Inter, badge pills above the heading, pill buttons, monochrome palette), because those are the
patterns that make sites look generated, and because Morenta needs its own look.

## Sources

- [Adobe: colour combinations that build trust](https://www.adobe.com/express/learn/blog/best-color-combinations-that-build-trust)
- [Clutch: brand colour psychology](https://clutch.co/resources/brand-color-psychology)
- [Developers Digest: 16 patterns that mark a site as vibe-coded](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
- [Regards: how to make a website look less vibe coded](https://www.regards.design/blog/make-website-look-less-vibe-coded)
- [Robots on Payroll: avoiding the vibe-coded look](https://robotsonpayroll.substack.com/p/how-to-avoid-that-vibe-coded-look)
- [Ohh Wells: vibe-coded website examples](https://www.ohhwells.com/blog/vibe-coded-website)
- [Orbit Media: evidence that builds trust on web pages](https://www.orbitmedia.com/blog/evidence-webpages/)
