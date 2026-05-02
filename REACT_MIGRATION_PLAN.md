# React Migration Plan

## Chosen Stack
- React
- Vite
- TypeScript
- Framer Motion
- CSS Modules or scoped component CSS

## Why This Fits
- We need a cinematic UI, not a real-time game engine.
- The app is screen-based and art-driven, which maps well to React components.
- Motion should be subtle and layered: transitions, hover states, ambient effects, panel reveals, trait effects.
- Vite keeps the project lightweight and fast during iteration.

## Target Outcome
Refactor the current static-screen app into a layered “living illustration” UI:
- scenes feel animated, not flat
- knight identity is always visible
- panels feel diegetic and responsive
- transitions feel ceremonial instead of abrupt

## Build Strategy

### Phase 1: Set up the new frontend foundation
- Create a Vite + React + TypeScript app inside the current project.
- Keep the existing Express server only for session save/load.
- Move the current `public` art assets into a frontend-friendly asset structure.
- Define app-level routes/screens in React:
  - login
  - hub
  - room
  - council-summary

### Phase 2: Build reusable scene primitives
- `SceneFrame`
  - full-screen layout shell
  - handles layered background and overlays
- `SceneBackground`
  - background art
  - vignette
  - glow/fog/rain overlays
  - optional subtle parallax
- `KnightCard`
  - persistent player identity card
  - trait badge
  - optional trait-specific effect
- `OrnatePanel`
  - reusable framed UI container
- `FooterNav`
  - bottom navigation styled like the mockups
- `PrimaryCta`
  - ceremonial action button

### Phase 3: Add “alive but not game-like” motion
- Page enter/exit transitions with Framer Motion.
- Hover response on location cards, buttons, and selectable answers.
- Ambient effects:
  - candle flicker glow
  - drifting dust/fog
  - rain cloud overlay for Arthur
  - subtle shimmer on selected or unlocked states
- Small parallax on large background layers.
- Soft panel rise/fade animations on load.

### Phase 4: Rebuild the core screens

#### Login
- Match the mock composition more closely:
  - centered crest/logo
  - central code-entry parchment/metal panel
  - right-side knight preview card
  - grounded footer navigation
- Add preview motion when a valid knight code is entered.

#### Hub
- Decide whether this is:
  - a kingdom map screen
  - a rider roster screen
  - both, as separate screens
- If map:
  - make nodes part of the world with subtle glow and hover motion
  - add better transition into rooms
- If roster:
  - rebuild around collectible-style knight cards like `characters.png`

#### Room Screen
- Replace the generic room template with a richer layout system.
- Let each room define:
  - background
  - panel placement
  - NPC emphasis
  - question block style
  - mood effects
- Keep the interaction simple, but give every answer state tactile feedback.

#### Council Summary
- Make this a dedicated finale screen.
- Use a narrative decree block in the center.
- Keep the right-side summary visible and richly framed.
- Add a stronger finish moment: seal, glow, or completion state animation.

## Proposed Frontend Structure

```text
src/
  app/
    App.tsx
    router.tsx
  assets/
    scenes/
    ui/
    knights/
  components/
    scene/
    panels/
    cards/
    controls/
    effects/
  features/
    login/
    hub/
    room/
    council/
  data/
    knights.ts
    rooms.ts
    uiText.ts
  lib/
    storage.ts
    api.ts
    motion.ts
  styles/
    tokens.css
    globals.css
```

## Data Model Changes
- Replace emoji sprites with image-based or styled character presentation.
- Extend knight data with:
  - portrait or card art reference
  - trait icon
  - effect type
  - display title
- Extend room data with:
  - screen layout variant
  - animation mood
  - panel anchor positions
  - optional environmental effect

## What We Can Do With Current Mockups
- Match overall composition
- Match atmosphere, palette, framing, and typography hierarchy
- Recreate panel styles and button language
- Rebuild the main screen flow with motion and layers

## What Would Improve Fidelity
Additional mockup support would help if you have it:
- Separate exported assets for:
  - logo/crest
  - panel frames
  - seals
  - icons
  - knight portraits
  - trait symbols
- A dedicated mockup for the hub if it should stay a map
- One mockup of a “normal room” with final intended question layout
- Any notes on motion intent:
  - subtle and premium
  - dramatic and theatrical
  - somewhere in between

## Recommended Next Step
Start with the React/Vite migration and rebuild the login screen first. That will give us the design system, motion language, and asset pipeline we need before touching the rest of the app.
