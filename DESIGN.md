# Design decisions

These are the rules the site is built on. Read this before adding a section or a page, and change it here first
if a rule needs to change.

## 1. Colour

| Token | Value | Use |
| --- | --- | --- |
| `night` | `#0b1120` | Header, hero, footer and dark bands |
| `night-2` | `#131b2e` | Raised surfaces on night |
| `night-line` | `#243049` | Rules and borders on night |
| `mist` | `#f2f0ea` | Text on night (16.5:1) |
| `mist-2` | `#a6adbd` | Secondary text on night (8.4:1) |
| `paper` | `#f7f6f2` | Page background |
| `paper-2` | `#efede6` | Alternate bands and image panels |
| `line`, `line-strong` | `#e2dfd6`, `#c9c5b9` | Rules and borders on paper |
| `ink` | `#0e1424` | Text on paper (17:1) |
| `ink-2` | `#3f4759` | Secondary text on paper (8.6:1) |
| `ink-3` | `#5f6678` | Metadata on paper (5.3:1) |
| `signal` | `#ff6a2b` | Primary buttons and small markers only |
| `signal-ink` | `#b4410f` | Accent text and focus rings on paper (5.2:1) |

Why these colours:

- Blue is the colour people most often name as trustworthy (Adobe's 2025 survey put it first, at 54%), and
  most software companies use it, so a plain blue would not set us apart. We keep the trust cue in a very dark
  navy (`night`, `ink`) and leave the bright colour to one accent.
- Purple, indigo and blue-to-purple gradients are the most common tell of AI-generated sites. We do not use
  them anywhere.
- Orange sits opposite navy on the colour wheel, so a single orange button stands out on any section. The
  accent stays rare: primary buttons, the logo and small markers. It is never a background for large areas or
  body text.
- The page background is warm off-white rather than pure white, which reads as print and less as a template.
- Every text pairing passes WCAG AA. Bright `signal` on `paper` is 2.6:1, so on light backgrounds accent
  text and focus rings use `signal-ink`.

## 2. Type

- Headings: Bricolage Grotesque, semibold, tight tracking (`-0.03em` on the hero). It has more character
  than the usual defaults (Inter, Space Grotesk, Geist), which are on every list of generated-site tells.
- Body: IBM Plex Sans, 400 to 600. It is plain and reads as engineered, which suits a software company.
- Labels and metadata: IBM Plex Mono at `text-xs`, sentence case. No all-caps tracked labels.

## 3. Layout

- Every page opens on a `night` band and continues on `paper`. The header and footer are `night`.
- Sections are separated by rules and space, not by wrapping everything in cards. A card is used only when
  its content is one object (a project, a person).
- Radius is `rounded-md` for controls and `rounded-card` (8px) for panels. No pill buttons, no 2xl radii.
- No shadows on UI. The only shadows are on product screenshots, so the phones read as objects.
- Order sections by the story: show real work early, then explain how we work, then ask.

## 4. Imagery

- Real product screenshots only. No stock photos, generated illustrations, emoji or decorative icon rows.
- Partner and client logos are shown only once they are real and approved.

## 5. Copy

- Write sentences only Morenta could write. If the line still works after swapping in another agency's
  name, rewrite it.
- No em dashes. No invented numbers, testimonials or logos.

## 6. Motion

- Colour and position transitions on hover only (150 to 200 ms). No fade-in on every section, no floating
  blobs, no glass blur.
- Everything respects `prefers-reduced-motion`.

## What we kept from the reference site

The NexaCode AI portfolio was the starting point for structure: a dark opening, a featured project shown in
a frame, a process section, an FAQ and a strong closing call to action. We did not take its surface styling
(glass cards, aurora glows, gradient text, Space Grotesk with Inter, badge pills above the heading), because
those are the patterns that make sites look generated.

## Sources

- [Adobe: colour combinations that build trust](https://www.adobe.com/express/learn/blog/best-color-combinations-that-build-trust)
- [Clutch: brand colour psychology](https://clutch.co/resources/brand-color-psychology)
- [Developers Digest: 16 patterns that mark a site as vibe-coded](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
- [Regards: how to make a website look less vibe coded](https://www.regards.design/blog/make-website-look-less-vibe-coded)
- [Robots on Payroll: avoiding the vibe-coded look](https://robotsonpayroll.substack.com/p/how-to-avoid-that-vibe-coded-look)
- [Ohh Wells: vibe-coded website examples](https://www.ohhwells.com/blog/vibe-coded-website)
- [Orbit Media: evidence that builds trust on web pages](https://www.orbitmedia.com/blog/evidence-webpages/)
