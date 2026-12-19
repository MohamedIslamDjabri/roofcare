---
name: "Roofcare Limited — Architectural Slate & Crimson"
description: "A trustworthy, architectural design system for Roofcare (Midlands) Limited built on deep slate charcoal, crisp light surfaces, and the brand's signature crimson red."
---

## Overview

Roofcare Limited's digital presence projects the confidence of an established Midlands roofing contractor: grounded, precise, and transparent. The interface pairs crisp light architectural surfaces with deep slate-charcoal structural bands and the company's signature crimson red reserved strictly for primary calls to action and key brand anchors. Every layout prioritizes generous breathing room, high-contrast typography, and authentic roofing photography over decorative clutter.

## Colors

The palette is anchored directly to the official Roofcare (Midlands) Limited logo: a commanding crimson red (`#C8102E`) paired with deep slate charcoal (`#181C20`) and crisp white (`#FFFFFF`). Primary interactive surfaces use `#9E001F` so white button labels clear WCAG AA contrast effortlessly, while `#C8102E` serves as the brand accent and primary container. Neutral slate-tinted whites (`#F7F9FF`, `#F1F4F9`, `#EBEEF3`) separate content sections cleanly without heavy borders.

- **Primary (`#9E001F`) & Brand Red (`#C8102E`):** Reserved for primary CTAs ("Request a Quote"), active navigation indicators, and brand highlights.
- **Inverse Surface (`#181C20` / `#2D3135`):** Used for the top utility bar, hero backdrop, featured work band, and footer to ground the page in slate-like authority.
- **Surfaces (`#F7F9FF` / `#FFFFFF` / `#F1F4F9`):** Clean, high-legibility light backgrounds for services, about, gallery, and contact sections.
- **Status Colors:** Functional green (`#15803D`) for verified guarantees and star ratings, amber (`#B45309`) for inspection highlights, and red (`#BA1A1A`) for form validation errors.

```yaml
colors:
  brand-red: "#C8102E"
  brand-charcoal: "#181C20"
  primary: "#9E001F"
  on-primary: "#FFFFFF"
  primary-container: "#C8102E"
  on-primary-container: "#FFFFFF"
  secondary: "#43474C"
  on-secondary: "#FFFFFF"
  secondary-container: "#E0E3E8"
  on-secondary-container: "#181C20"
  tertiary: "#005468"
  on-tertiary: "#FFFFFF"
  background: "#F7F9FF"
  on-background: "#181C20"
  surface: "#F7F9FF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F4F9"
  surface-container: "#EBEEF3"
  surface-container-high: "#E5E8EE"
  on-surface: "#181C20"
  on-surface-variant: "#43474C"
  outline: "#74777C"
  outline-variant: "#C3C7CC"
  inverse-surface: "#181C20"
  inverse-on-surface: "#EEF1F6"
  inverse-primary: "#FFB3B1"
  success: "#15803D"
  warning: "#B45309"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A disciplined two-family pairing balances architectural authority with effortless readability. **Montserrat** is used for all display, headline, and title levels with tight tracking and semi-bold to bold weights. **Inter** is used for body copy, navigation, form inputs, and UI labels, ensuring crisp legibility across desktop and mobile viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Montserrat"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 60px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Montserrat"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Montserrat"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Montserrat"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Montserrat"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Montserrat"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Montserrat"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Montserrat"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Montserrat"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
```

## Layout & Spacing

The layout uses a responsive **12-column max-width grid** (`max-w-7xl`, 1280px) on desktop and a fluid single-column stack on mobile (`390px`), built on a strict **4px / 8px** spacing scale. Generous vertical section padding (`64px`–`96px` on desktop, `40px`–`48px` on mobile) keeps each band distinct and scannable. Card grids align to equal heights with consistent `24px` gutters.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **tonal surface layering** and **crisp 1px hairline outlines** (`outline-variant`) rather than heavy drop shadows or glossy gradients. Cards sit cleanly on `#FFFFFF` (`surface-container-lowest`) over `#F1F4F9` (`surface-container-low`) or `#F7F9FF` (`surface`), with subtle hover border reinforcement and restrained shadow lift only on interactive cards and modals.

## Shapes

The shape language reflects architectural precision: crisp, understated corners that avoid overly rounded "pill" cards. Buttons and inputs use `6px` (`DEFAULT`), service and project cards use `8px` (`md`), and featured containers or lightboxes use `12px` (`lg`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Button hovers, navigation dropdowns, and card image zooms respond within `150ms`–`250ms` using `transform`, `opacity`, and `color` only. Nothing loops or distracts, and all transitions respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Straightforward, competent, and reassuring. Speak like an experienced Midlands roofer explaining the job clearly—never hype, never vague marketing buzzwords.
- **Capitalisation:** Title Case for navigation items, section headings, and service titles; Sentence case for descriptions, form labels, and customer quotes.
- **Action labels:** Use clear verb phrases naming the outcome: "Request a Quote", "Explore Our Services", "Call 0115 906 3036", "View Full Gallery", "Send Enquiry".
- **Factual integrity:** Only display verified company details from Roofcare (Midlands) Limited—including the Nottingham (`0115 906 3036`), Radford (`07777 717 592`), and Moira (`07839 457 948`) numbers, the 5-year minimum guarantee, 30+ years of experience, 80+ 5.0-star reviews, and the six core roofing services. Never invent unverified claims or addresses.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
