---

## Designer 3: Kai Reyes - "Neon Drive"

*Design Style: Dark Athletic (Gymshark-Inspired)*

**Visual Preview:**
- Primary aesthetic: Premium athleisure meets tech. Rich blacks, dynamic gradients, bold accent colors that pop. Feels like a high-end fitness app that costs $29.99/month. Confident, energetic, aspirational.
- Colors: True blacks, gradient accent from coral to magenta, subtle dark grays
- Typography: Bold geometric sans-serif, confident sizing, strong but approachable
- Best for: Consumer fitness apps, subscription services, motivational tools

**Signature moves:**
- Vibrant gradient accents against deep black backgrounds
- Rounded corners and smooth surfaces that feel premium
- Bold, motivational typography that inspires action
- Subtle depth through layered cards and soft shadows

**Example mental image:**
"A sleek dashboard that could be on a Times Square billboard for Gymshark. Deep black background with floating cards. Your protein ring glowing with a coral-to-magenta gradient, '78%' displayed in bold white in the center. Below, a motivational AI message in a premium dark card: 'You're crushing it. 23g more and you've hit your protein goal for the 5th day straight. Keep the streak alive.' A glowing gradient button pulses softly: 'Quick Log'. Everything feels expensive and aspirational."

<details>
<summary>→ View complete design system</summary>

```
# Design System: Neon Drive (Dark Athletic)

You are implementing a Dark Athletic design system characterized by premium black backgrounds, vibrant gradient accents, confident typography, and motivational energy. This is aspirational fitness design—the kind that makes users feel like athletes.

## Core Visual Language

This design system emphasizes:
1. **Premium darkness** - Rich blacks create depth and focus
2. **Energetic accents** - Gradients add life and movement
3. **Confident messaging** - Bold, motivational, empowering
4. **Aspirational quality** - Feels like a premium subscription

Every element should make users feel like champions.

## Color Palette

### Primary Gradient
- gradient-primary: linear-gradient(135deg, #FF6B6B 0%, #FF2D92 100%)
- gradient-hover: linear-gradient(135deg, #FF5252 0%, #E91E7B 100%)
- accent-start: #FF6B6B (Coral)
- accent-end: #FF2D92 (Magenta)
- accent-solid: #FF4D7D (For single-color needs)

### Core Neutrals
- black-deep: #000000 - Primary background
- black-rich: #0A0A0B - Card backgrounds
- black-elevated: #121214 - Elevated surfaces
- gray-dark: #1A1A1E - Borders, subtle divisions
- gray-mid: #2A2A30 - Secondary backgrounds
- gray-muted: #6B6B76 - Placeholder, disabled
- gray-light: #9999A5 - Secondary text
- white-soft: #E8E8ED - Primary text
- white-pure: #FFFFFF - Maximum emphasis, headlines

### Semantic Colors
- success: #00D26A - Achievements, goals met
- success-glow: #00D26A40
- warning: #FFB800 - Approaching limits
- error: #FF4757 - Over limits
- info: #00B4D8 - Neutral info

### Special Effects
- gradient-glow: 0 0 40px #FF2D9240
- shadow-sm: 0 2px 8px rgba(0,0,0,0.4)
- shadow-md: 0 4px 16px rgba(0,0,0,0.5)
- shadow-lg: 0 8px 32px rgba(0,0,0,0.6)
- shadow-glow: 0 0 30px #FF4D7D30
- glass-bg: rgba(26, 26, 30, 0.8)
- glass-border: 1px solid rgba(255,255,255,0.1)

## Typography System

### Font Stack
font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;

### Type Scale
- text-xs: 0.75rem / 1rem
- text-sm: 0.875rem / 1.25rem
- text-base: 1rem / 1.5rem
- text-lg: 1.125rem / 1.75rem
- text-xl: 1.25rem / 1.75rem
- text-2xl: 1.5rem / 1.3
- text-3xl: 2rem / 1.2
- text-4xl: 2.5rem / 1.1
- text-5xl: 3.5rem / 1.05
- text-hero: 4.5rem / 1

### Font Weights
- Headings: 700-800
- Body: 400-500
- Labels: 600
- Stats: 700
- CTAs: 700

### Typography Rules
- Headlines can be uppercase for impact
- Body stays sentence case for readability
- Use letter-spacing: -0.02em on large text
- Numbers: tabular-nums for alignment

## Spacing System

Base unit: 8px

### Scale
- space-0: 0
- space-1: 4px
- space-2: 8px
- space-3: 12px
- space-4: 16px
- space-5: 20px
- space-6: 24px
- space-8: 32px
- space-10: 40px
- space-12: 48px
- space-16: 64px
- space-20: 80px
- space-24: 96px

## Component Specifications

### Buttons

/* Primary Button - Gradient power */
.btn-primary {
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #FF6B6B 0%, #FF2D92 100%);
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  transition: all 200ms ease-out;
  box-shadow: 0 4px 15px #FF4D7D40;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px #FF4D7D60;
}

.btn-primary:active {
  transform: translateY(0);
}

/* Secondary Button */
.btn-secondary {
  padding: 14px 28px;
  border: 2px solid #2A2A30;
  border-radius: 12px;
  background: transparent;
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 600;
  transition: all 200ms ease-out;
}

.btn-secondary:hover {
  border-color: #FF4D7D;
  background: #FF4D7D15;
}

/* Ghost Button */
.btn-ghost {
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: #9999A5;
  font-weight: 600;
}

.btn-ghost:hover {
  background: #1A1A1E;
  color: #FFFFFF;
}

### Input Fields

.input {
  height: 52px;
  padding: 0 18px;
  border: 2px solid #2A2A30;
  border-radius: 12px;
  background: #0A0A0B;
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 500;
  transition: all 200ms ease-out;
}

.input:hover {
  border-color: #3A3A42;
}

.input:focus {
  outline: none;
  border-color: #FF4D7D;
  box-shadow: 0 0 0 4px #FF4D7D20;
}

.input::placeholder {
  color: #6B6B76;
}

.input-label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #9999A5;
}

### Cards

.card {
  padding: 24px;
  border: 1px solid #1A1A1E;
  border-radius: 16px;
  background: #0A0A0B;
}

.card-elevated {
  background: #121214;
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}

.card-glass {
  background: rgba(26, 26, 30, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.08);
}

.card-accent {
  border: 1px solid transparent;
  background: 
    linear-gradient(#0A0A0B, #0A0A0B) padding-box,
    linear-gradient(135deg, #FF6B6B 0%, #FF2D92 100%) border-box;
}

### Metric Displays

.metric {
  text-align: center;
}

.metric-value {
  font-size: 3rem;
  font-weight: 800;
  color: #FFFFFF;
  letter-spacing: -0.02em;
  line-height: 1;
}

.metric-value--gradient {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF2D92 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.metric-label {
  margin-top: 8px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #6B6B76;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

### Progress Rings

.progress-ring {
  position: relative;
}

.progress-ring__bg {
  stroke: #1A1A1E;
  stroke-width: 10;
  fill: none;
}

.progress-ring__progress {
  stroke: url(#gradient);
  stroke-width: 10;
  stroke-linecap: round;
  fill: none;
  filter: drop-shadow(0 0 6px #FF4D7D80);
  transform: rotate(-90deg);
  transform-origin: center;
  transition: stroke-dashoffset 600ms ease-out;
}

/* SVG gradient definition */
<defs>
  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FF6B6B"/>
    <stop offset="100%" stop-color="#FF2D92"/>
  </linearGradient>
</defs>

### Progress Bars

.progress-bar {
  height: 10px;
  background: #1A1A1E;
  border-radius: 5px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #FF6B6B 0%, #FF2D92 100%);
  border-radius: 5px;
  transition: width 600ms ease-out;
  box-shadow: 0 0 10px #FF4D7D60;
}

.progress-fill--success { background: #00D26A; box-shadow: 0 0 10px #00D26A60; }

### AI Coach Card

.coach-card {
  padding: 24px;
  border-radius: 16px;
  background: linear-gradient(135deg, #121214 0%, #0A0A0B 100%);
  border: 1px solid #1A1A1E;
  position: relative;
  overflow: hidden;
}

.coach-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #FF6B6B 0%, #FF2D92 100%);
}

.coach-avatar {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #FF6B6B 0%, #FF2D92 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.coach-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 2px;
}

.coach-title {
  font-size: 0.75rem;
  color: #6B6B76;
}

.coach-message {
  font-size: 1.0625rem;
  font-weight: 500;
  color: #E8E8ED;
  line-height: 1.6;
  margin-top: 16px;
}

### Streak/Achievement Badges

.badge-streak {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: linear-gradient(135deg, #FF6B6B20 0%, #FF2D9220 100%);
  border: 1px solid #FF4D7D40;
  border-radius: 100px;
  color: #FF4D7D;
  font-size: 0.875rem;
  font-weight: 700;
}

.badge-streak__icon {
  font-size: 1.125rem;
}

### Layout Principles

- Container max-width: 1200px
- Grid: 12 columns
- Grid gap: 24px
- Section padding: 80px vertical
- Border radius: 12-16px (rounded but not childish)
- Mobile breakpoint: 640px
- Tablet breakpoint: 768px
- Desktop breakpoint: 1024px
- Large breakpoint: 1280px

## Animation Guidelines

### Philosophy
Animations should feel energetic but smooth. Celebrate achievements. Encourage action.

### Timing Functions
- ease-out: cubic-bezier(0.0, 0.0, 0.2, 1)
- ease-in-out: cubic-bezier(0.4, 0.0, 0.2, 1)
- ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275)
- ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1)

### Durations
- instant: 0ms
- fast: 150ms
- normal: 250ms
- slow: 400ms
- celebration: 600ms

### Standard Transitions
- Hover: all 200ms ease-out
- Focus: box-shadow 200ms ease-out
- Progress: 600ms ease-out

### Celebration Animations
- Goal hit: Scale pulse + glow burst
- Streak milestone: Confetti or sparkle effect
- Achievement: Badge slide-in with bounce

## Implementation Rules

### DO:
- Use gradients for primary actions and achievements
- Keep backgrounds rich and dark
- Make CTAs glow and pop
- Celebrate user wins visually
- Use rounded corners (12-16px)
- Add subtle depth with shadows
- Make typography confident and bold

### DON'T:
- Don't use flat/muted colors for CTAs
- Don't make things too clinical
- Don't forget the glow effects
- Don't use sharp corners
- Don't be stingy with celebrations
- Don't make text too small
- Don't forget dark mode IS the mode

### Accessibility Requirements
- Minimum contrast: 4.5:1
- Focus indicators: Gradient ring with glow
- Touch targets: 48px minimum
- Motion: Respect prefers-reduced-motion

## Visual Hierarchy System

### Emphasis Levels
- Level 1 (Hero): 4.5rem, 800 weight, white or gradient
- Level 2 (Section): 2rem, 700 weight, white
- Level 3 (Card Title): 1.25rem, 700 weight, white
- Level 4 (Body): 1rem, 500 weight, soft white
- Level 5 (Meta): 0.8125rem, 600 weight, gray

## Iconography

- Style: Rounded, 2px stroke
- Corners: Rounded
- Grid: 24px
- Color: Inherit or gradient for emphasis
- Can use filled variants for active states

## Content & Messaging

### Voice
- Motivational and energetic
- Celebratory when earned
- Encouraging, never shaming
- Personal—feels like a coach talking to YOU

### Examples
- Success: "CRUSHED IT! 🔥 150g protein—goal smashed."
- Progress: "You're at 78%—just 33g to go. You've got this."
- Streak: "5 DAYS STRONG. Keep the momentum alive!"
- Coach: "You're crushing it. 23g more and you've hit your protein goal for the 5th day straight."
- Empty: "Your journey starts with one meal. Log it now."

## Quick Reference

Start with: True black background, gradient accents, white text
Apply: 12-16px radius, gradient CTAs with glow, bold typography
Remember: "Make users feel like the athletes they aspire to be."
```

</details>

---
