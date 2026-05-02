# UI Alignment Plan

## Goal
Bring the live app much closer to the mock UI direction so the experience feels like the same game: cinematic, ornate, character-driven, and diegetic rather than a generic questionnaire on top of background art.

## Current Mismatch

### What the mock designs communicate
- A dark, high-fantasy presentation with strong framing, layered panels, and premium detail.
- A clear screen architecture: logo/header, main interaction zone, persistent knight summary, and grounded bottom navigation.
- Character identity is central: each knight has a visual card, trait treatment, and strong presence in the scene.
- Questions and summaries feel like part of the world, not plain form controls.
- The finale screen is a ceremonial payoff with a narrative summary, side stats, and a prominent completion CTA.

### What the current app does instead
- Uses the mock images mostly as static background art while the UI floats above them in a simpler web-app layout.
- Relies on emoji placeholders for knights and icons in [public/js/data.js](C:/Users/tgras/Documents/AI/The%20Nights%20Council/public/js/data.js:1) instead of matching the character-card treatment from the mock.
- Has a generic panel system in [public/css/style.css](C:/Users/tgras/Documents/AI/The%20Nights%20Council/public/css/style.css:1) that does not reproduce the frame language, spacing, hierarchy, or decorative structure of the reference images.
- Uses the same room template for all gameplay scenes in [public/index.html](C:/Users/tgras/Documents/AI/The%20Nights%20Council/public/index.html:88), which is too flat for the distinct mock compositions.
- Treats the council scene as a normal question screen in [public/js/game.js](C:/Users/tgras/Documents/AI/The%20Nights%20Council/public/js/game.js:126) instead of a special end-state presentation.

## Product Direction
We should treat the mockups as the visual source of truth and refactor the app into a set of bespoke screen templates instead of one generic overlay system.

## Implementation Plan

### Phase 1: Lock the visual system
- Extract a design language from the mock screens: colors, panel types, border treatments, spacing scale, typography roles, icon style, and button states.
- Replace the current CSS token set with mock-driven tokens for gold trim, blue-black panels, parchment surfaces, candlelight glow, and shadow depth.
- Define reusable UI primitives:
  - crest logo block
  - framed metal panel
  - parchment decree panel
  - bottom nav button
  - knight summary card
  - trait badge
  - ceremonial CTA
- Decide whether textures and ornaments will be cut from the mock assets or recreated in CSS/SVG.

### Phase 2: Rebuild screen layouts to match the mocks
- Login screen:
  - Move to a three-zone composition: centered logo, central code-entry panel, right-side knight preview card, bottom nav strip.
  - Make the knight preview always feel like a collectible dossier instead of a small helper panel.
- Kingdom/character overview:
  - Replace floating map nodes with a presentation closer to the `characters.png` reference or create a true kingdom map screen if that is the intended design.
  - If this screen should really be a rider roster instead of a map, revisit the gameplay flow before implementation.
- Room scenes:
  - Stop using one generic room shell for every location.
  - Build at least two scene variants:
    - conversation scene for normal locations
    - ceremonial council scene for the finale
  - Add left/right composition control so character, plaque, dialogue, and question panel can match each background image.
- Council/final summary:
  - Turn this into a dedicated end screen modeled after `Eindoverzicht.png`.
  - Add persistent right sidebar summary, central decree text, and a proper “quest complete” payoff.

### Phase 3: Align game content with the visual fiction
- Replace emoji-based knight sprites with image-based character portraits or cutouts sourced from the mock character sheet.
- Give each knight a proper metadata model:
  - portrait asset
  - trait icon
  - title/subtitle
  - special visual effect rules
- Upgrade room copy so each location speaks in the tone suggested by the scene art.
- Rewrite summary generation so the final council text reads like an in-world proclamation rather than a raw answer dump.

### Phase 4: Upgrade interaction design
- Replace plain answer buttons with mock-aligned controls:
  - engraved choice chips
  - parchment selectors
  - icon-supported options
  - decorated slider treatment
- Add progressive reveal and state transitions between screens so the app feels ceremonial instead of abrupt.
- Make completion states visually obvious:
  - visited location markers
  - locked/unlocked council gate
  - selected answer emphasis
  - final sealing moment

### Phase 5: Make the codebase support bespoke screens
- Split the current monolithic screen rendering in [public/js/game.js](C:/Users/tgras/Documents/AI/The%20Nights%20Council/public/js/game.js:1) into screen-specific renderers/components.
- Separate presentation data from game logic:
  - `knights`
  - `rooms`
  - `screen layouts`
  - `theme assets`
- Introduce a small view-model layer so each screen can declare:
  - background art
  - panel placements
  - summary content
  - action buttons
- Keep Express as-is unless the content model grows enough to justify a fuller frontend stack.

## Recommended Build Order
1. Confirm the intended hub screen: kingdom map, character roster, or both.
2. Rebuild the login screen until it is visually close to `inlogscherm.png`.
3. Create a reusable knight summary card and trait system.
4. Rebuild one regular room scene using a bespoke layout.
5. Rebuild the council finale as a dedicated summary screen.
6. Apply the final design system and motion pass across the full flow.

## Decisions Needed Before Implementation
- Is `characters.png` meant to replace the current kingdom map screen, or is it a separate roster/legend screen?
- Do we want to use exported crops from the mock art for portraits, badges, seals, and ornaments?
- Should every room keep the same questionnaire structure, or do some scenes need custom interactions?
- Is the goal visual parity only, or should the game flow also change to match the mock story beats?

## Acceptance Criteria
- A user can move through the app and feel the live product matches the same world, hierarchy, and tone as the mock screens.
- No main screen feels like “background image plus generic web form”.
- Knight identity is visible and consistent on login, gameplay, and summary screens.
- The council ending feels like a bespoke climax, not another room form.
- The CSS and JS structure support per-screen compositions without hacks.
