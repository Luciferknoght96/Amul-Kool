---
name: Rosy Refresh
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#524346'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#847376'
  outline-variant: '#d6c1c5'
  surface-tint: '#894c5c'
  primary: '#894c5c'
  on-primary: '#ffffff'
  primary-container: '#f4a7b9'
  on-primary-container: '#733949'
  inverse-primary: '#ffb1c3'
  secondary: '#4059aa'
  on-secondary: '#ffffff'
  secondary-container: '#8fa7fe'
  on-secondary-container: '#1d3989'
  tertiary: '#5d5f5f'
  on-tertiary: '#ffffff'
  tertiary-container: '#bbbcbc'
  on-tertiary-container: '#4a4c4c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9e0'
  primary-fixed-dim: '#ffb1c3'
  on-primary-fixed: '#380a1a'
  on-primary-fixed-variant: '#6e3545'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b6c4ff'
  on-secondary-fixed: '#00164e'
  on-secondary-fixed-variant: '#264191'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 80px
---

## Brand & Style

The brand personality of this design system is vibrant, youthful, and unapologetically refreshing. It targets a modern consumer looking for a quick, flavorful escape. The UI should evoke a "chilled" emotional response—clean and crisp, but with the creamy, comforting undertones of rose milk. 

The aesthetic is a blend of **Minimalism** and **Glassmorphism**. We use expansive whitespace to let high-quality product photography breathe, while employing translucent, frosted layers to mimic the condensation on a cold bottle. High-contrast color blocking between the rose pink and deep blue creates a dynamic energy that feels contemporary and premium.

## Colors

The palette is derived directly from the Amul Kool Rose visual identity. 
- **Primary (Rose Pink):** Used for primary calls to action, highlights, and emotional warmth. It represents the flavor and the milk's creamy texture.
- **Secondary (Deep Denim Blue):** Used for headers, grounding elements, and critical information. It provides a professional, "cool" contrast to the pink.
- **Tertiary (Milk White):** Used for surface areas and clarity.
- **Neutral (Soft Slate):** A cool-toned neutral palette for typography and borders to maintain a clean, modern look.

Always ensure the deep blue is used for text on pink backgrounds to maintain accessibility and high contrast.

## Typography

This design system utilizes **Plus Jakarta Sans** for headlines to provide a friendly, optimistic, and geometric feel that mirrors the "Kool" branding. For body copy and interface labels, **Be Vietnam Pro** is used for its exceptional readability and contemporary, warm tone.

Typography should be treated with generous leading (line height) to ensure the interface feels airy and "fresh." Use heavy weights for product names to create a bold, "tasty" visual impact.

## Layout & Spacing

The layout follows a **Fluid Grid** model. On desktop, a 12-column grid is used with wide margins to center the focus on product imagery. On mobile, a 4-column grid ensures content remains legible and tappable.

We utilize a 4px baseline shift, but emphasize "breathable" spacing. Large-scale imagery should often bleed off the edges of the container to create a sense of scale and immersion. Use `lg` and `xl` spacing for vertical section breaks to maintain a premium, uncluttered editorial feel.

## Elevation & Depth

To simulate the refreshing nature of the product, this design system avoids heavy, muddy shadows. Instead, it uses:
- **Tonal Layers:** Using the Rose Pink at 5-10% opacity for container backgrounds to create subtle distinction.
- **Glassmorphism:** Navigation bars and "Quick Add" cards use a backdrop-blur (20px) with a semi-transparent white stroke (1px, 20% opacity) to mimic chilled glass.
- **Soft Ambient Glows:** Active elements may feature a soft, tinted shadow (using the primary rose color at 15% opacity) to suggest they are "floating" on a clean surface.

## Shapes

The shape language is defined by "Rounded" corners. This softness reflects the liquid nature of the product and the friendly brand persona. 

- **Standard Buttons & Inputs:** 0.5rem (8px) corner radius.
- **Cards & Modals:** 1rem (16px) corner radius for a friendly, approachable container.
- **Product Chips:** 1.5rem (24px) or full "Pill" shape to mimic the curves of the bottle.

## Components

### Buttons
Primary buttons use the Deep Blue background with White text for maximum contrast. Secondary buttons are "Rose" tinted with 10% opacity and Rose Pink text. Hover states should include a subtle scale-up (1.02x) to feel responsive and energetic.

### Cards
Product cards should feature an "overhanging" image of the bottle that breaks the top boundary of the card. Use the Glassmorphic style for price tags or nutritional labels overlaying the image.

### Chips (Flavor/Category)
Pill-shaped containers with a 1px border. When selected, they fill with the Rose Pink color. Use icons (e.g., a small rose icon) within the chip to enhance visual recognition.

### Input Fields
Clean, minimal borders (1px Slate-200). On focus, the border transitions to Rose Pink with a soft outer glow.

### Refreshment Bar (Special Component)
A horizontal progress bar or "chill meter" used in product descriptions to indicate serving temperature or flavor intensity, using a gradient from White to Rose Pink.