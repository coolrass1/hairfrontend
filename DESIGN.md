---
name: Premium Elegance
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#4e444c'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#80747d'
  outline-variant: '#d1c2cd'
  surface-tint: '#7f4c7f'
  primary: '#320537'
  on-primary: '#ffffff'
  primary-container: '#4a1d4d'
  on-primary-container: '#bc84bb'
  inverse-primary: '#efb3ed'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#39002d'
  on-tertiary: '#ffffff'
  tertiary-container: '#5e004b'
  on-tertiary-container: '#e868c1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd6fa'
  primary-fixed-dim: '#efb3ed'
  on-primary-fixed: '#330638'
  on-primary-fixed-variant: '#643566'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#ffd8ed'
  tertiary-fixed-dim: '#ffade0'
  on-tertiary-fixed: '#3b002e'
  on-tertiary-fixed-variant: '#840b6b'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  headline-xl:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-site: 64px
  section-gap: 120px
---

## Brand & Style

This design system is anchored in the concepts of exclusivity, sophistication, and timeless beauty. It is tailored for a high-end clientele that values craftsmanship and premium quality. The visual direction follows a **Minimalist Editorial** style, characterized by intentional use of negative space, high-contrast typography, and a refined color palette. 

The goal is to create an digital atmosphere that feels like a boutique physical space. Layouts are airy and unhurried, allowing product imagery to breathe and serve as the primary visual driver. Interactions are smooth and deliberate, reinforcing the brand's position as a leader in the luxury hair market.

## Colors

The palette is built on a foundation of "Soft Cream" (#FDFBF7) to provide a warmer, more luxurious alternative to pure white. 

- **Primary (Deep Plum):** Used for key brand moments, primary buttons, and deep background sections to evoke mystery and richness.
- **Secondary (Gold Accent):** A muted metallic gold used sparingly for active states, call-to-action highlights, and decorative elements to signify premium quality.
- **Tertiary (Vibrant Plum):** Derived from the legacy brand color, this is used for promotional tags and secondary interactive elements.
- **Neutral/Text:** A near-black charcoal (#1A1A1D) is used for typography to ensure maximum legibility while maintaining a softer contrast than true black.

## Typography

This design system utilizes a classic serif for all editorial and heading elements to establish an authoritative and literary tone. This is balanced by a highly functional, clean sans-serif for body text and functional labels to ensure modern clarity and ease of navigation.

Large headlines should use tight letter-spacing to feel impactful, while labels and small captions should use expanded letter-spacing and uppercase styling to mimic high-fashion print layouts.

## Layout & Spacing

The layout philosophy relies on a **fixed grid** system to maintain a controlled, gallery-like presentation. A 12-column grid is used for desktop, with a significant emphasis on "generous whitespace" (Section Gaps of 120px+) to prevent the interface from feeling crowded.

Elements are aligned with a focus on asymmetry and center-weighted compositions for hero sections. Margins are intentionally wide to draw the eye inward toward the core content.

## Elevation & Depth

Visual hierarchy is conveyed through **ambient shadows** and **tonal layering**. Surfaces do not "float" aggressively; instead, they use soft, diffused shadows with low opacity (3-5%) to suggest a subtle lift from the cream background.

Gold accents are occasionally used as a "hairline" border (1px) to create a sense of physical framing for premium product cards or modal windows. Backdrop blurs are used exclusively for navigation overlays to maintain a sense of environmental depth without cluttering the view.

## Shapes

The shape language is refined and "Soft" (4px radius). This slight rounding removes the harshness of sharp corners while maintaining the structured, architectural feel of a luxury brand. 

Interactive elements like buttons and input fields follow this subtle radius. Larger containers, such as product cards or imagery, may use a sharper 0px radius to emphasize a professional, high-fashion photography look.

## Components

### Buttons
Primary buttons use the Deep Plum background with White or Gold text. They are large with substantial horizontal padding. Secondary buttons use a Gold hairline border with a transparent background.

### Cards
Product cards are designed with a minimal footprint: no visible border, a very subtle ambient shadow on hover, and centered Noto Serif typography for product titles.

### Input Fields
Inputs are minimalist, utilizing a single bottom border or a very light cream fill. Focus states are indicated by the Deep Plum color transition for the label or border.

### Chips & Tags
Used for "New Arrival" or "Limited Edition" markers. These should be small, uppercase, with wide letter-spacing, using either the Gold or Vibrant Plum palette to draw attention without breaking the layout's elegance.

### Navigation
The navigation bar should be transparent or Soft Cream, utilizing center-aligned links to maintain the editorial balance. On scroll, a subtle backdrop blur or a 1px bottom border in Gold may be applied.