---
name: Sophisticated Editorial
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#debdd6'
  on-secondary: '#40293c'
  secondary-container: '#5a4156'
  on-secondary-container: '#cfafc7'
  tertiary: '#cecece'
  on-tertiary: '#2f3131'
  tertiary-container: '#b2b3b3'
  on-tertiary-container: '#434546'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#fbd8f2'
  secondary-fixed-dim: '#debdd6'
  on-secondary-fixed: '#291427'
  on-secondary-fixed-variant: '#583f53'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-xl:
    fontFamily: notoSerif
    fontSize: 72px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1:
    fontFamily: notoSerif
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  h2:
    fontFamily: notoSerif
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.02em
  nav-link:
    fontFamily: inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
  caption:
    fontFamily: inter
    fontSize: 11px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.05em
spacing:
  unit: 8px
  gutter: 24px
  margin-edge: 64px
  section-gap: 160px
  bento-gap: 16px
---

## Brand & Style

This design system is built for a Systems & Automation Portfolio that demands the precision of a technical blueprint and the elegance of a luxury architecture journal. The brand personality is intellectual, elite, and highly intentional. It targets high-stakes stakeholders who value both the "how" of complex systems and the "why" of sophisticated design.

The aesthetic fuses **Minimalism** with **Glassmorphism**. It relies on high-contrast compositions and expansive whitespace to create a sense of breathing room within technical complexity. The grain-textured charcoal background provides a tactile, analog depth that differentiates the digital experience from standard flat SaaS interfaces.

## Colors

The palette is anchored by a deep, monochromatic foundation to emphasize hierarchy through light rather than hue.

*   **Deep Charcoal (#0A000A):** The infinite canvas. It must be paired with a 5% opacity grain overlay to prevent "dead" blacks.
*   **Muted Gold (#D4AF37):** Used exclusively for micro-interactions, active states, and critical path highlights. It represents the "spark" of automation.
*   **Typography & Accents:** Pure white is reserved for primary headers. Secondary text utilizes a 60-80% opacity white to maintain a soft editorial feel.
*   **Glass Layers:** Surfaces use a semi-transparent white tint with a heavy backdrop-blur (20px+) to create layers of depth without breaking the dark aesthetic.

## Typography

Typography is the primary vehicle for the "Editorial" feel. This design system utilizes a stark contrast between a classic serif and a utilitarian sans-serif.

*   **Headlines:** Noto Serif is the voice of authority. Use it for large display text and section titles. It should feel like a masthead.
*   **Body & Navigation:** Inter provides a technical, hyper-clean counterpoint. Navigation and labels must use increased letter spacing (tracking) and uppercase styling to evoke a blueprint or technical documentation aesthetic. 
*   **Rhythm:** Maintain generous line-heights in body copy to ensure readability against the dark, textured background.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model with a 12-column structure, but content is arranged with deliberate asymmetry to create visual interest.

*   **Bento-Box Pattern:** Use a modular grid for dashboard elements and portfolio showcases. Each "box" should have a distinct aspect ratio, creating a mosaic of technical data.
*   **Whitespace:** Negative space is treated as a design element. Large "voids" in the layout are used to guide the eye toward focal points.
*   **Asymmetry:** Align primary content to the left or right of center, leaving one side for "technical metadata" or navigation, mimicking the layout of high-end architectural magazines.

## Elevation & Depth

Hierarchy is established through transparency and edge definition rather than traditional drop shadows.

*   **Glassmorphism:** All elevated containers (cards, modals) use a `backdrop-filter: blur(32px)` with a 1px solid border at 10% white opacity. This creates a "frosted glass" effect that reveals the grain texture of the background beneath.
*   **Z-Axis:** Instead of shadows, use "stacking." Elements closer to the user are lighter in opacity and have sharper border definition. 
*   **Low-Contrast Outlines:** Subtle 1px lines in muted gold or dim grey are used to connect related automated processes, acting as "traces" on a circuit board.

## Shapes

The shape language is strictly **Sharp (0)**. 

To maintain the architectural and technical feel, corners must remain at 0px radius. This reinforces a sense of precision and structural integrity. The only exception is for circular elements used in micro-interactions (like a pulsing status indicator) which represent the "organic" flow within the rigid system. Bento boxes and input fields must be perfectly rectangular.

## Components

*   **Buttons:** Use ghost-style buttons with 1px borders. The primary button features a Muted Gold border and text, while secondary buttons use a dim white. Hover states should trigger a subtle white glow or a slight increase in glass opacity—never a heavy fill.
*   **Cards (Bento Style):** Containers must have a 1px border. Use internal padding of at least 32px to ensure content feels "curated." Integrate a subtle grain texture within the glass fill to match the background.
*   **Inputs:** Minimalist bottom-border only or a 1px ghost frame. Label text should be small-caps Inter with wide spacing, placed above the field.
*   **Micro-interactions:** Use the Muted Gold for small, functional highlights: a line moving across a progress bar, a pulsing dot for "live" systems, or a hover-trace on a navigation item.
*   **Technical Metadata:** Small, monospaced-style labels (using Inter) should be scattered near components to provide "specifications" or timestamps, enhancing the documentation hub feel.