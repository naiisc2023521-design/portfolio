```markdown
# Design System Specification: The Kinetic Ether

## 1. Overview & Creative North Star
**Creative North Star: "The Neon Architect"**
This design system is engineered to move beyond the static nature of traditional portfolios, transforming the browser into a high-end, three-dimensional workspace. It is built on the philosophy of **Atmospheric Depth**, where the UI isn't "on" the screen, but "within" it. 

We break the "template" look by utilizing intentional asymmetry, wide-reaching "white space" (black space, in this context), and high-contrast typography scales that feel more like a premium editorial magazine than a standard tech site. Every element should feel like a piece of glass suspended in a void, illuminated by the soft glow of nearby light sources.

## 2. Colors & Atmospheric Lighting
The palette is rooted in a "Void" aesthetic, where depth is created through varying levels of dark surfaces and vibrant, luminous accents.

### Surface Hierarchy & Nesting
To achieve a signature, custom feel, we strictly follow **Tonal Layering**. Instead of lines, we use the `surface-container` tokens to define hierarchy.
- **Base Layer:** `surface` (#131313) or `surface-container-lowest` (#0e0e0e) for the primary background.
- **The "Nesting" Rule:** To create a card or section, use `surface-container-low` (#1c1b1b) over the base. If a sub-element (like a code block) exists within that card, use `surface-container-high` (#2a2a2a). This creates a natural "staircase" of depth without a single pixel of border.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off content. 
- Boundaries must be defined by shifts between `surface` tiers. 
- Separation is achieved through 80px+ vertical spacing or subtle tonal shifts.

### The Glass & Gradient Rule
To achieve the "Futuristic 3D" look, floating elements must utilize **Glassmorphism**:
- **Background:** `surface` at 40-60% opacity.
- **Effect:** `backdrop-filter: blur(20px)`.
- **The Signature Inner Glow:** Instead of an outer border, use a 1px inner box-shadow or a linear gradient stroke transitioning from `primary` (#dab9ff) at 20% opacity to `secondary` (#46f5e0) at 5% opacity. This mimics the "light-catching" edge of a glass pane.

## 3. Typography: Editorial High-Contrast
We use a three-font system to create a sophisticated, tech-forward hierarchy.

- **Display & Headlines (Manrope):** Large, bold, and authoritative. These are the "hooks." Use `display-lg` (3.5rem) with tightened letter-spacing (-0.04em) for a high-impact, premium feel.
- **Body & Titles (Inter):** Clean and functional. Titles use `title-lg` for clarity, while `body-md` provides the primary reading experience.
- **Labels & Mono (Space Grotesk):** Used for "Developer" data—metadata, tags, and code snippets. This provides the "Cyber" texture.

**Tonal Treatment:**
- **Primary Info:** Use `on-surface` (#e5e2e1) for maximum readability.
- **Secondary Info:** Use `on-surface-variant` (#cbc3d9) at 70% opacity to create a "muted" feel, ensuring the headlines pop.

## 4. Elevation & Depth
In this design system, depth is a functional tool, not a decoration.

- **The Layering Principle:** Stacking `surface-container` tiers creates a soft, natural lift. A `surface-container-highest` card sitting on a `surface-dim` background creates enough contrast that shadows are often unnecessary.
- **Ambient Shadows:** When an element must "float" (like a modal or hover state), use a shadow color tinted with `surface-tint` (#dab9ff).
  - *Setting:* Blur: 40px, Spread: -10px, Opacity: 15%. This mimics light passing through purple-tinted glass.
- **The "Ghost Border":** If a container requires definition against a similar background, use `outline-variant` (#494456) at **15% opacity**. It should be felt, not seen.

## 5. Components

### Buttons: Luminous Triggers
- **Primary:** A gradient from `primary` (#dab9ff) to `primary-container` (#6c37a9). No border. On hover, add a 15px outer glow using the `primary` color.
- **Secondary (Glass):** `surface-container-high` at 40% opacity with a `backdrop-filter: blur(10px)`. 1px Ghost Border.
- **Tertiary:** Pure text using `label-md` (Space Grotesk) in `secondary` (#46f5e0), with a 2px underline that only appears on hover.

### Cards: Glass Panes
- **Rule:** Forbid divider lines within cards.
- **Structure:** Use `surface-container-low` with a `xl` (0.75rem) roundedness. 
- **Interaction:** On hover, the card should scale to 1.02 and the background should shift to `surface-container-highest` with a subtle `primary` inner glow.

### Inputs: The Terminal Style
- **Field:** `surface-container-lowest` background. 
- **Border:** Bottom-only "Ghost Border" (20% opacity).
- **Focus State:** Border transitions to 100% `tertiary` (#00daf3) with a 4px soft outer glow of the same color.

### Chips: Cyber Metadata
- **Style:** Small, `label-sm` caps. Use `secondary-container` (#00d8c4) at 10% opacity for the background and `secondary` (#46f5e0) for the text. Roundedness: `full`.

## 6. Do’s and Don’ts

### Do:
- **Use Intentional Asymmetry:** Offset your text blocks from your 3D assets to create a dynamic, "Awwwards" style layout.
- **Lean into Muted Tones:** Use `on-surface-variant` for 80% of your text; reserve `on-surface` (white/off-white) for headers and critical CTAs.
- **Embrace Breathing Room:** Use the `xl` spacing scale between sections to let the "Void" background feel expansive.

### Don’t:
- **No Solid Borders:** Never use a 100% opaque 1px border. It flattens the 3D effect.
- **No Pure Black:** Avoid #000000. Use `surface-container-lowest` (#0e0e0e) to allow for subtle shadows and depth to remain visible.
- **No Generic Icons:** Use thin-stroke (1pt) icons that match the `outline` color to maintain the premium, minimalist aesthetic.