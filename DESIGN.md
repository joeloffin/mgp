---
version: alpha
name: Meridian-Growth-Partners-AI-content
description: |
  A warm editorial operating system for Meridian Growth Partners, joining
  back-office automation with front-of-business content. Cream paper, deep forest,
  confident Geist display type and one signal orange. The interface
  should feel like a calm, organised desk rather than a software dashboard.
colors:
  canvas: "#F3EFE5"
  canvas-deep: "#EAE4D7"
  paper: "#FBF7EE"
  ink: "#15160F"
  ink-soft: "#34362C"
  muted: "#6F7067"
  muted-deep: "#929287"
  rule: "rgba(21,22,15,0.15)"
  rule-soft: "rgba(21,22,15,0.08)"
  orange: "#FF5A36"
  orange-deep: "#E5471F"
  orange-soft: "#FFDCCD"
  blue-soft: "#DCE7FF"
  lime: "#D8F28A"
  lime-deep: "#C4E45B"
  forest: "#142A22"
  forest-raised: "#1E3A2F"
  forest-deep: "#0D1D17"
  cream: "#F7F1E4"
typography:
  display-hero:
    fontFamily: Geist
    fontSize: 66px
    fontWeight: 450
    lineHeight: 0.98
    letterSpacing: -0.06em
  display-section:
    fontFamily: Geist
    fontSize: 52px
    fontWeight: 450
    lineHeight: 1.01
    letterSpacing: -0.055em
  display-large:
    fontFamily: Geist
    fontSize: 76px
    fontWeight: 450
    lineHeight: 0.95
    letterSpacing: -0.065em
  card-heading:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: 450
    lineHeight: 1.04
    letterSpacing: -0.045em
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.01em
  body-large:
    fontFamily: Geist
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.48
    letterSpacing: -0.012em
  navigation:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: Geist Mono
    fontSize: 9px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.08em
  micro:
    fontFamily: Geist Mono
    fontSize: 7px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.07em
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 22px
  pill: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 18px
  lg: 26px
  xl: 38px
  section: 142px
  gutter: 24px
  page: clamp(20px, 4vw, 56px)
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.navigation}"
    rounded: "{rounded.pill}"
    height: 50px
    padding: 0 21px
  button-on-dark:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    height: 43px
  text-link:
    textColor: "{colors.ink}"
    underline: "1px {colors.orange}"
  header:
    backgroundColor: "color-mix(in srgb, {colors.canvas} 88%, transparent)"
    height: 80px
    borderBottom: "1px solid {colors.rule}"
  pillar-systems:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 33px
  pillar-content:
    backgroundColor: "{colors.orange-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 33px
  workflow-card:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.cream}"
    border: "1px solid rgba(216,242,138,0.22)"
    rounded: "{rounded.lg}"
  community-band:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.forest}"
  session-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    shadow: "0 24px 55px rgba(20,42,34,0.16)"
  contact-band:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  footer:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
---

# Meridian Growth Partners — DESIGN.md

## 1. Visual Theme & Atmosphere

The brand sits between an operations consultant and an editorial studio. It should feel like a well-run small business: **warm paper, dark green ink, a clear desk, and one orange marker line** showing what matters.

The site avoids the visual language of AI tools — no neon gradients, no abstract neural networks, no glassmorphism. Instead it borrows from:

- **Print:** strong sans headlines, generous margins, mono production labels, numbered sections.
- **Operations:** task lists, workflow states, dashboards, status dots and quiet green alerts.
- **Editorial:** oversized pull quotes, irregular notes, a sense of a person behind the page.

The recurring metaphor is **AI for your processes / content for new growth**. The hero pairs a large left-hand promise with an operational console and warm content card overlapping on the right, like two pieces of work on the same desk. The service section repeats the idea in blue and peach. The contact band is a bright orange full stop.

The composition is dense but not crowded: every section has one main idea, one supporting paragraph, and a clear next action.

**Photography and diagrams.** Use real, warm business photography in the content card and short-form collages — people, places and work in progress. The tech side should be explained with diagrams (flow panels, hand-off maps, stacks) rather than generic abstract AI imagery. Demo photography is sourced from Unsplash and Pexels and stored locally; replace it with client or commissioned photography before launch.

## 2. Colour

| Token | Value | Role |
|---|---|---|
| Canvas | `#F3EFE5` | Default page ground — warm oat paper |
| Canvas deep | `#EAE4D7` | Alternating section band (who we work with) |
| Paper | `#FBF7EE` | Cards, forms, notes, session ticket |
| Ink | `#15160F` | Primary type, dark buttons |
| Ink soft | `#34362C` | Body copy |
| Muted | `#6F7067` | Secondary copy and metadata |
| Orange | `#FF5A36` | Accent: highlighted emphasis, CTAs, active filters, final band |
| Orange soft | `#FFDCCD` | Content pillar card |
| Blue soft | `#DCE7FF` | Systems pillar card |
| Lime | `#D8F28A` | Community band + selected tasks |
| Forest | `#142A22` | Automation section, footer, dark cards |
| Cream | `#F7F1E4` | Text on forest |

**Rules**
- Orange is the only heat. Do not use it as a large background except the final contact band, where it becomes the emotional close.
- Lime is for selection and learning, never for general CTAs on cream.
- Blue and peach identify the two pillars only. Do not introduce more pastels.
- Thin rules are always 1px, low-contrast, and used to create editorial structure — never heavy borders.
- On dark surfaces, use `rgba(247,241,228,.5–.86)` for hierarchy. Do not use pure white.

## 3. Typography

**Geist** gives the brand its clear, practical, modern voice. It is used for every meaningful headline, pull quote, body paragraph and interface control. **Geist Mono** is the operational voice: labels, status, counts, table headers, dates. This is the same type family used in the original build, restored by request.

- Hero: 66px Geist, 0.98 leading, -0.06em. Use weight 450 for display and 500 for the highlighted phrase.
- Section display: 52px Geist, 1.01 leading.
- Work page display: up to 76px Geist, 0.95 leading.
- Body: 16px Geist, 1.55. Long-form measure 590px max.
- Large body: 17–19px for the hero supporting paragraph.
- Nav: 14px Geist.
- Labels: 7–10px Geist Mono, uppercase, 0.07–0.08em tracking.

**Rules**
- Use one sans family throughout; hierarchy comes from scale, weight and space, not a second typeface.
- Emphasis is orange and weight 500, not italic.
- Avoid all-caps headlines. Caps belong to labels only.
- Keep display line breaks deliberate on desktop; let them wrap naturally on mobile.

## 4. Layout

- Max width `1440px`; content max `1328px`; gutter `clamp(20px, 4vw, 56px)`.
- 12-column mental model, but implement with purposeful asymmetrical CSS grids.
- Hero: two columns ~55/45 with an overlapping composition on the right. First viewport must show the headline, both CTAs and most of the operational console.
- Section heads: label across the top, display left, supporting paragraph right, bottom aligned.
- Services: two 590px pillars with a dark connector strip beneath.
- Automation: dark full-bleed band; two-column lab (chips left, live workflow panel right); comparison and custom-solutions strip below.
- Process: three equal columns with top rules and oversized Geist numerals.
- Who: 1.16/0.84 split, industry grid left, dark fit card right.
- Community: lime full-bleed, copy left, layered notes and session ticket right.
- Why: 3×2 bento with a large orange manifesto tile.
- FAQ: sticky heading left, accordion right.
- Contact: orange full-bleed, copy left, cream form card right.

**Responsive**
- `≤1180px`: tighten hero and nav, reduce card padding.
- `≤980px`: hero stacks; service pillars stack; automation lab stacks; who and community stack; FAQ becomes one column.
- `≤760px`: single-column all; header CTA moves into the menu; hero mockup scales to a 545px stage; contact form stays a single column; work grid becomes one column.

## 5. Components

### Header
80px sticky cream bar with blur and hairline rule. Placeholder brand mark (two interlocking rings) + `MERIDIAN GROWTH PARTNERS` mono wordmark. Nav is centred; CTA is a dark pill. Work page marks Work active in orange.

### Hero operational console
A dark forest panel with four live-looking operational rows: invoice, contract, follow-up, review request. Cream text and lime checkmarks. One spinner in orange implies work in progress. Footer label: “Running quietly · Example flow”. It is an illustration, not a real dashboard.

### Content card
A cream card overlapping the console, with an orange content teaser, a 9:16 reel, a play button and a small weekly rhythm. It represents the visible side of the business. The card is intentionally warmer and lighter than the operations panel.

### Pillar cards
Two large rounded cards. Systems = pale blue; Content = peach. Both use the same structure: number/label, icon, Geist headline, body, pill tags, foot link. The two cards are equal in height; never let one become a feature and the other a footnote.

### Automation picker
A chip cloud of 11 real examples. Chips are outline by default and lime when selected. The right-hand panel updates live: count, selected tasks, workflow nodes and CTA. A small “Illustrative” label protects against over-claiming. The left panel includes “Start small” and a simple connection diagram.

### Comparison
Two columns: “Without automation” (struck-through, muted) and “With automation” (lime checks, brighter). The visual story is relief, not technological superiority.

### Start where you are
A warm paper band with four “already have” cards: CRM, social content, business workflows and content strategy. Each card names the existing asset, explains the specific improvement, and ends with a dashed “what we'd improve” line. The first and third cards are paper; the second is blue and the fourth peach. This is the anti-package section: the point is improvement, not replacement.

### Free consultation
A deep forest block inside the custom-solutions band. The headline is “No pressure. Just a conversation.” in Geist with the second line in lime. A lime circular stamp says “Free / initial consultation”, followed by “No obligation. No pressure to commit.” and a “Let's talk about your business” CTA. This is the emotional close of the section and should never be visually buried.

### Process
Three numbered columns with top rules. Oversized Geist numerals in orange. Each step has a small mono eyebrow, Geist title and one concise paragraph. Final line asserts that the agency handles the technical side.

### Community ticket
Cream ticket on lime. Dashed mono details, a rotated “Free” stamp, a big Geist invitation and the live email form. It says plainly that sessions are virtual, sometimes in person, and free. Question notes are layered behind it to suggest a room full of real business owners. The form is the primary action, not a link away from the section.

### Why bento
Large orange tile with a circular “more time for what matters” orbit. Four smaller paper tiles in neutral, blue and peach. Each tile is one promise, not a feature list.

### FAQ
Accordion rows with mono index, Geist question at 18px, plus/minus glyph. First answer open by default. Only one open at a time. A sticky left column offers a human next step.

### Contact band
Orange full bleed. Large Geist promise in ink with one cream italic phrase. Cream form card with pill interest options, one primary action, and a small privacy-friendly note. On submit, Web3Forms posts the form and redirects to `thank-you.html`, which names the next step.

### Client stories
A paper-soft section with two large forest “client story” cards. Each quote links to a full case-study page. The two approved stories are The Loop Travel App and District Medical Rentals; the remaining work slots are explicitly marked. Do not invent additional client proof.

### Community signup
The lime community section carries the free-session message and email capture directly in the session ticket: virtual by default, sometimes in person, free to attend. The form asks only for an email and confirms the next-date list. The community page repeats the form in a deep forest band; no invented dates or speakers.

### Case studies
A case-study page opens with the split `subpage-hero`: client name on the left, a live-looking operational panel on the right. A four-column fact strip follows client, sector, scope and status. The body separates **the brief**, **what we built** and **the result** with large section headlines, feature cards and outcome blocks. Each case closes with the client quote in a full-bleed forest band. Do not add metrics or details the client did not supply.

### Detail pages
`services.html`, `automation.html`, `custom.html`, `process.html`, `community.html`, `who.html`, `why.html`, `stories.html`, `case-study-loop-travel.html` and `case-study-district-medical.html` each reuse the header, footer and type system but open with a split `subpage-hero`: copy on the left, a specific visual on the right (flow panel, custom map, industry cloud, process lane or story slot). They are actual pages, not anchor jumps. Active navigation is set per page, and secondary pages are collected in the footer. The “What we do” and “Community” links point to their detail pages.

## 6. Interaction & Motion

- Page load: hero copy rises 14px and fades in, staggered 60ms; mockup cards rise and settle at slightly different angles.
- Hover: buttons lift 2px; text underlines retreat to 46%; pillar cards remain still — no bouncy cards.
- Automation selection: 200ms chip fill, 250ms summary row fade. No page jump.
- FAQ: one open at a time, instant height with focus preserved.
- Marquee: 40s linear, masked at both edges, aria-hidden. Disabled under reduced motion.
- No scroll-jacking, parallax, confetti or autoplay video.
- Respect `prefers-reduced-motion`: all durations near zero and entrance transforms removed.

## 7. Voice & Content

**Sound like:** a knowledgeable operator explaining what they would actually do, in plain English.

- Short sentences. One idea per paragraph.
- Start with the owner's problem, then the system.
- Use concrete examples: invoices, follow-ups, bookings, contracts, reviews, content.
- Say “we can build” for capabilities and “we've built” only when it is true.
- Explain the technical side only when it changes a decision.
- Avoid “revolutionise”, “unlock”, “game-changing”, “AI-powered everything”, “autonomous business”.
- Never imply AI replaces human judgement. The owner stays in control.

**Claims policy**
- No invented client names, logos, results or testimonials.
- No fabricated metrics or “hours saved” promises.
- Two case studies are live. The Work page no longer carries open project slots.
- The automation section is explicitly labelled illustrative.
- The community session is described as free, virtual and sometimes in person; no fabricated dates or speakers.
- The free initial consultation is stated explicitly in the custom-solutions section, the contact section and the cost FAQ.
- Never imply that a full package is required; the copy should privilege improving what already exists.

## 8. Accessibility

- Semantic landmarks, logical heading order, skip link.
- All interactive controls are real buttons/links with visible focus rings.
- FAQ uses `aria-expanded`.
- Automation summary is an `aria-live` region and selection uses `aria-pressed`.
- Form labels are always visible; interest radios are keyboard accessible.
- Colour is never the only state signal (checks, plus/minus, labels reinforce it).
- Dark sections keep body copy at or above 4.5:1 where possible; muted text is reserved for metadata.
- Reduced motion disables the marquee, floating panels and spin animation.

## 9. Implementation Notes

- Static, dependency-free site: `index.html`, `work.html`, `styles.css`, `script.js`.
- Fonts are self-hosted/embedded; no external runtime requests.
- The agency name is Meridian Growth Partners. The two-ring brand mark remains a placeholder until a final logo is supplied.
- The contact email `info@meridiangrowthpartners.llc` is assumed; replace it if the real inbox differs.
- Contact and community forms post to Web3Forms and redirect to `thank-you.html`; the access key is public by design. The contact page previously held a front-end-only demonstration.
- Work cards link directly to the two approved case studies. Do not add placeholder project cards.
