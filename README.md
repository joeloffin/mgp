# Meridian Growth Partners — AI systems & content

A complete website for **Meridian Growth Partners**, combining **AI systems and business automation** with **video and social content**. The site explains the offer in plain English, makes the possibilities tangible, and makes AI feel approachable. Typography uses the original **Geist / Geist Mono** system.

The agency is **Meridian Growth Partners**. The two-ring mark remains a placeholder until a final logo is supplied. Two approved client stories — The Loop Travel App and District Medical Rentals — are live, with the remaining work slots clearly marked.

## Preview

![Desktop homepage](preview/desktop.png)

![Mobile homepage](preview/mobile.png)

![Services page](preview/services-page.jpg)

![Automation page](preview/automation-page.jpg)

![Custom page](preview/custom-page.jpg)

![Process page](preview/process-page.jpg)

![Work page](preview/work-page.jpg)

![Flexible custom solutions](preview/custom-solutions.jpg)

![Client stories](preview/stories.jpg)

![Client stories page](preview/stories-page.jpg)

![The Loop Travel App case study](preview/case-study-loop.jpg)

![District Medical Rentals case study](preview/case-study-district.jpg)

![Contact page](preview/contact-page.jpg)

![Community signup](preview/community-section.jpg)

![Community page](preview/community-page.jpg)

![Custom 404 directory](preview/404-page.jpg)

## Run it

```bash
cd agency-site
python3 -m http.server 4174
```

Open <http://127.0.0.1:4174>. No build step and no external dependencies.

## Pages

- `index.html` — homepage, service pillars, interactive automation audit, custom solutions, process, audience, two client stories, free community sessions and email capture, why us, FAQ and contact.
- `services.html` — overview of both service pillars, with detailed systems and content sections.
- `automation.html` — systems and automation detail page.
- `custom.html` — flexible custom solutions page, including starting points and the free consultation.
- `process.html` — the three-step working process.
- `community.html` — free AI build sessions, virtual/in-person details, what happens in them and the email capture form.
- `who.html` — who we work with, industry patterns and fit criteria.
- `why.html` — the principles behind the work and what we won't do.
- `stories.html` — previous-client and testimonial framework.
- `contact.html` — dedicated contact page with the brief form and next steps.
- `404.html` — custom not-found page with a directory of every route.
- `work.html` — selected work with two live case studies and two open project slots.
- `case-study-loop-travel.html` — The Loop Travel App automation case study.
- `case-study-district-medical.html` — District Medical Rentals CRM case study.
- `DESIGN.md` — the full design system, component rules and content/claims policy.

## What is interactive

- Full-screen mobile menu.
- Automation task picker with a live “simpler week” summary and count.
- One-at-a-time FAQ accordion.
- Contact form with intent preselection (AI systems, content, free consultation or community), success state and reset.
- Email capture for free AI build-session dates, with confirmation and reset.
- Work-filter tabs for AI & Business Systems and Content & Social Media.
- Clickable client quotes that open full case-study breakdowns.
- Active navigation states on the automation, custom, process and work pages.

## Placeholder policy

This build avoids fake proof:

- Two client stories use names, quotes and project details supplied for this site: The Loop Travel App and District Medical Rentals.
- Remaining work slots are explicitly marked as awaiting client details.
- Only the supplied The Loop Travel App and District Medical Rentals logos are used; no invented client marks.
- The automation lab is labelled **Illustrative**.
- `hello@meridiangrowthpartners.llc` is an assumed contact address; replace it if the real inbox differs.
- The contact form and community email form are front-end only; connect them to endpoints before launch.

## Files

| File | Purpose |
|---|---|
| `index.html` | Homepage |
| `services.html` | Two service pillars and their deep dives |
| `automation.html` | AI systems and automation detail page |
| `custom.html` | Flexible custom solutions detail page |
| `process.html` | Three-step process detail page |
| `community.html` | Community sessions and alerts |
| `who.html` | Audience and industry fit |
| `why.html` | Working principles |
| `stories.html` | Client-story framework |
| `contact.html` | Contact page and brief form |
| `404.html` | Connected not-found page |
| `work.html` | Portfolio page |
| `case-study-loop-travel.html` | The Loop Travel App case study |
| `case-study-district-medical.html` | District Medical Rentals case study |
| `styles.css` | Tokens, layout, components, responsive behaviour |
| `script.js` | Menu, picker, FAQ, filters, form state |
| `DESIGN.md` | Design system and copy rules |
| `assets/fonts/` | Geist and Geist Mono source files (embedded in CSS) |
| `assets/photos/` | Local demo photography for the content collages |
| `assets/logos/` | Supplied client logos for the two case studies |
| `assets/favicon.svg` | Two-ring placeholder mark |

## Content structure

1. Hero: promise + supporting copy + primary/secondary CTA.
2. What we do: two pillars, with a bridge that explains why they belong together.
3. What could you automate: interactive examples, live summary and before/after.
4. Start where you are: flexible improvements for existing CRMs, workflows, social content and content strategy, plus the free initial conversation.
5. How it works: talk, find opportunities, build and grow.
6. Who we work with: industries and a practical fit checklist.
7. Client stories: two approved client quotes linking to full case-study breakdowns.
8. Free community sessions: online and in-person sessions, with the email capture form built directly into the community section.
9. Why work with us: five practical promises.
10. FAQ: six first-call questions.
11. Contact: final promise, free-consultation note, contact form and human details.
12. Work page: two live case studies plus two open project slots.
13. Detail pages: services, automation, custom, process, community, who, why, stories and contact.


## Photo credits

The content-card and short-form collages use local demo photography from Unsplash and Pexels. Replace these with client or commissioned photography before launch. The photos are stored in `assets/photos/` so the site keeps working without external requests.

- [Woman taking a selfie at an outdoor cafe](https://unsplash.com/photos/young-woman-taking-a-selfie-at-outdoor-cafe-4zUKECo8q94) — Unsplash
- [Woman filming with a ring light](https://unsplash.com/photos/a-woman-holding-a-cell-phone-in-front-of-a-light-VIQKDL6-TpU) — Unsplash
- [Man filming with a camera](https://unsplash.com/photos/a-man-holding-a-camera-and-a-cell-phone-hz9CeXy6F2s) — Unsplash
- [Coffee, camera and phone flat lay](https://www.pexels.com/photo/photo-of-coffee-analog-camera-and-smartphone-spread-out-on-a-map-16048053/) — Pexels


## Live site

[meridiangrowthpartners.llc](https://meridiangrowthpartners.llc)

## Hosting

Deploy the contents of `agency-site/` to any static host. `index.html` is the entry point; there is no build step and no server runtime required. Every internal link is relative, and all photography, logos, CSS and JavaScript are local.

If the host supports a custom 404 page, point it at `404.html`; it includes a full directory back into the site. Client website links open externally in a new tab.
