---
name: Scar Cria
description: Personalization studio for 3D printing, DTF, and custom kimonos — ideas turned into premium physical products.
---

<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

# Design System: Scar Cria

## Overview

**Creative North Star: "The Direct Atelier"**

Scar Cria's site should feel like walking into a working atelier run by people who know exactly what they're doing — not a templated storefront. The visual language is bold and unfussy: strong black-and-white contrast, generous white space, and photography that carries the emotional weight instead of decoration or copy. It borrows MLTN's confidence — high-contrast grids, direct typography, no filler — while keeping the founder's own voice underneath: consultative, honest, proud of the craft.

The system explicitly rejects anything that reads as AI-generated or template-made: no stock-photo blandness, no inflated marketing language, no infinite undifferentiated product feed on the home page, and no blending the three service audiences (3D print, DTF, kimono) into one generic experience. Every visitor should land on a page built for exactly what they came for.

**Key Characteristics:**
- High-contrast black/white base, used with intent rather than decoration
- Photography-led, not illustration-led — real atelier and product shots do the persuading
- One clear action per screen: talk to Scar Cria
- Calm, generous spacing; nothing crammed

## Colors

Neutral-first palette: the surface stays white / off-white / light gray almost everywhere, and near-black carries the structural and call-to-action weight. Navy blue is a secondary accent, not yet resolved to an exact value.

### Primary
- **Atelier Black** (`[to be resolved during implementation — near-black, not pure #000]`): primary buttons, key structural blocks (nav, footer, hero overlays), and headline text. Carries the site's confidence; used deliberately, not as a wash.

### Secondary
- **Deep Navy** (`[to be resolved during implementation]`): a secondary highlight — links, tags, active states, and anywhere the 3D-printing page wants a distinct identity from the DTF/kimono pages. Used sparingly next to Atelier Black, never competing with it.

### Neutral
- **Base White / Off-White** (`[to be resolved during implementation]`): the dominant background across the whole site — the "respiro" (breathing room) the brief calls for.
- **Light Gray** (`[to be resolved during implementation]`): secondary surfaces (galleries, technical spec tables, dividers) where pure white needs separation.

### Named Rules
**The Neutral-First Rule.** Background stays white/off-white/light-gray on the large majority of any screen. Black and navy are reserved for structure, action, and emphasis — never used to fill large decorative surfaces.

**The One Accent at a Time Rule.** A given section leads with either Atelier Black or Deep Navy as its accent, not both fighting for attention. Product photography is where saturated color is allowed to live.

## Typography

**Display/Headline Font:** Montserrat (with a geometric sans fallback stack)
**Body Font:** Inter (with a neutral sans fallback stack)

**Character:** Montserrat's geometric confidence carries headlines and section titles — bold, direct, a little industrial. Inter stays out of the way for body copy, technical specs, and forms: highly legible, unopinionated, never decorative.

### Hierarchy
- **Display** (Montserrat, bold/700, clamp up to ~5.5rem, tight line-height): hero headline only — "Transformamos ideias em produtos personalizados que fortalecem marcas, empresas e pessoas."
- **Headline** (Montserrat, semibold/600): section titles ("As Três Frentes", "Como Funciona").
- **Title** (Montserrat, medium/500): card titles, page sub-headers.
- **Body** (Inter, regular/400, 65–75ch max line length): paragraph copy, FAQ answers, product descriptions.
- **Label** (Inter, medium/500, small caps or upper-case sparingly): technical spec labels (material, dimensões, prazo), form field labels.

### Named Rules
**The No-Flourish Rule.** No script, handwritten, or decorative display faces anywhere on the site — the brief is explicit that manuscript fonts undercut the direct, professional tone Scar Cria wants.

## Elevation

Flat by default, matching the Responsive (not Choreographed) motion energy: surfaces sit at the same visual plane at rest, with depth conveyed through spacing and contrast rather than shadow. A subtle shadow or lift may appear as direct feedback to interaction (button hover, card hover) — never as ambient decoration sitting under static elements.

### Named Rules
**The Feedback-Only Shadow Rule.** Shadows exist to confirm an interaction happened (hover, focus, active), not to make flat elements look expensive. If it's not responding to input, it's flat.

## Do's and Don'ts

### Do:
- **Do** keep the home page a vitrine, not a catalog — three clear entry points (3D, DTF, Kimono) that route, not an endless product feed.
- **Do** use real photography of the atelier, the machines, and real customers (especially kimonos in use) — this is the direct counter to feeling AI-made.
- **Do** write in short, direct sentences — "Impressão 3D de alta precisão," "Personalizamos o seu kimono," "Envie sua arte."
- **Do** put a WhatsApp path within one tap on every service page, especially the kimono page, which is consultative by nature.
- **Do** give each of the three services (3D, DTF, kimono) its own dedicated page with its own focused content — never a blended, mixed-audience page.

### Don't:
- **Don't** use inflated marketing language — "revolucionário," "mergulhe nessa jornada," "soluções inovadoras" are explicitly banned; say what the thing is instead.
- **Don't** use stock photography or generic product renders where a real atelier/product photo is available.
- **Don't** use gradient text (`background-clip: text` with a gradient), glassmorphism-as-decoration, or side-stripe colored borders on cards — these read as generic AI-tool output, not as Scar Cria's direct, confident voice.
- **Don't** stack a tiny uppercase tracked "eyebrow" label above every section, or number every section (01 / 02 / 03) as default scaffolding — reserve numbering for the one place it's earned: the real 4-step "Como Funciona" timeline.
- **Don't** let the hero or any headline exceed a ~6rem display ceiling, or let Montserrat headline copy overflow its container on mobile/tablet — test the real Portuguese copy at every breakpoint.
- **Don't** mix the three service audiences on one page — a 3D-print visitor should never have to wade past kimono content to find what they came for.
