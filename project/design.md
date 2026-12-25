---
name: "Familiar"
description: "Warm, editorial-minimalist design system for Familiar, an AI-powered accessibility platform helping people prepare for unfamiliar real-world experiences."
---

## Overview

Familiar is an AI-powered accessibility platform that helps people—particularly autistic individuals, people with sensory sensitivities, and anyone who experiences uncertainty in new environments—prepare for real-world experiences before they happen.

The design language is **Warm Editorial Minimalism**: calm, human, and intentional. Inspired by the typographic clarity of Notion, the warm earthy restraint of Mistral, the precision craft of Linear, and the emotional comfort of Headspace, Familiar avoids sterile clinical aesthetics and generic SaaS tropes. Generous ivory whitespace, deep forest green anchors, soft sage surfaces, and muted terracotta accents create a grounded, unhurried atmosphere. Doorways, arches, and pathways serve as the recurring brand motif—representing the gentle transition from unfamiliar to familiar.

## Colors

The palette pairs a warm ivory canvas (`#FCF9F4`) with deep forest green (`#1B4332`) as the primary interactive anchor, near-black ink (`#1C1C19`) for effortless reading contrast, soft sage green (`#EBF3EC` and `#DDE4DE`) for calm structural surfaces, and muted terracotta (`#B85D43`) used sparingly for human warmth and active highlights.

```yaml
colors:
  primary: "#1B4332"
  on-primary: "#FFFFFF"
  primary-container: "#0E3727"
  on-primary-container: "#CFE8D9"
  secondary: "#4B6453"
  on-secondary: "#FFFFFF"
  secondary-container: "#DDE4DE"
  on-secondary-container: "#1E3527"
  sage-surface: "#EBF3EC"
  on-sage-surface: "#161D19"
  terracotta: "#B85D43"
  on-terracotta: "#060606"
  terracotta-container: "#FFEDE8"
  on-terracotta-container: "#5C1905"
  background: "#FCF9F4"
  on-background: "#1C1C19"
  surface: "#FCF9F4"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F6F3EE"
  surface-container: "#F0EDE9"
  surface-container-high: "#E5E2DD"
  on-surface: "#1C1C19"
  on-surface-variant: "#414844"
  outline: "#717973"
  outline-variant: "#C1C8C2"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

Familiar uses a three-font editorial pairing: **Manrope** for clean, approachable sans-serif headlines, UI controls, and body copy; **Instrument Serif** for expressive editorial display accents (such as italicised key words in hero headlines); and **Source Code Pro** for stage numbers, audio timestamps, and language codes.

```yaml
typography:
  display-xl:
    fontFamily: "Manrope"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 68px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.75px
  display-serif:
    fontFamily: "Instrument Serif"
    fontSize: 68px
    fontWeight: 400
    lineHeight: 70px
    letterSpacing: -0.5px
  display-serif-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.8px
  headline-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.4px
```

## Layout & Spacing

The desktop layout uses a **Fixed-Max-Width Editorial Grid** (`max-width: 1200px`) with generous horizontal page margins (`24px` on mobile, `48px` on desktop) and open vertical breathing room (`96px`–`128px` between major sections). Rather than uniform grids of identical cards, sections alternate between asymmetrical two-column splits, staggered editorial image grids, and linear pathway flows. A strict `8px` spacing scale (with `4px` micro-steps) keeps every element aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is communicated primarily through **tonal surface shifts** (`surface` → `surface-container-low` → `sage-surface` → `surface-container-lowest`) and crisp **1px low-contrast borders** (`outline-variant`), rather than heavy drop shadows. Interactive product previews (such as the Hero Experience Player and Familiar Studio) use a restrained, warm ambient shadow (`0 12px 32px -8px rgba(28, 28, 25, 0.08)`) combined with a hairline border to feel tactile and grounded without floating aggressively.

## Shapes

Corner radii are **restrained and architectural**, avoiding bubbly pill overload. Primary containers and experience cards use `12px` (`md`) to `16px` (`lg`), interactive buttons and inputs use `8px` (`DEFAULT`), and architectural doorway/arch motifs use `rounded-t-full` (semi-circular arch top with flat base) as a signature visual signature.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, predictable, and respectful of sensory sensitivities. Transitions use gentle easing (`200ms` for hover/focus states, `300ms` for panel switches) and animate only `transform`, `opacity`, and `color`. Autoplaying audio, flashing elements, aggressive parallax, and infinite pulsing animations are strictly prohibited. All transitions respect `prefers-reduced-motion: reduce`.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, respectful, clear, and human. Speak directly to the user ("Explore at your own pace") without clinical jargon, patronizing warmth, or marketing buzzwords. Never frame autism or sensory differences as something to be fixed.
- **Capitalisation:** Sentence case across all headings, navigation links, buttons, and labels.
- **Action labels:** Clear, concrete verb phrases ("Explore an experience", "Create your own", "Replay line", "Switch to Hindi").
- **Accessibility first:** Every interactive control has a clear label, generous hit target (`>= 44px` height for primary controls), visible keyboard focus ring, and high text contrast.
