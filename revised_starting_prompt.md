# Revised Build Prompt: The Knight's Council
**A high-fidelity medieval RPG survey engine**

---

## Project Overview

Build a web-based, immersive medieval RPG survey game called **"The Knight's Council"**. The game serves as a data-collection tool for a group of friends, wrapped in a dark, atmospheric story. All UI elements, typography, and layouts must strictly mimic the provided designs in `/designs/`.

The game is **non-linear**: after an intro sequence, players are placed in a central "Kingdom Hub" where they can visit locations in any order to complete the survey.

---

## Technical Stack

- **Frontend:** Vanilla HTML5, CSS3 (Custom Properties, Grid, Flexbox), and JavaScript.
- **Backend:** Node.js with Express. Used for session persistence, real-time survey results tracking, and serving the application.
- **Persistence:** 
    - **Client-side:** `localStorage` for immediate state recovery.
    - **Server-side:** Periodic sync of `GameState.answers` to a JSON-based store.
- **Typography:**
    - Headings/Titles: `Cinzel` and `Cinzel Decorative`.
    - Body/Dialog: `IM Fell English`.
    - Loading Strategy: Use `font-display: swap` with medieval-themed fallback colors.
- **Assets:** Layered CSS approach. Scene backgrounds are static images; interactive NPCs, the player's knight, and UI panels are layered on top for depth and animation.

---

## Core Architecture

### 1. Hub-and-Spoke Navigation
- **The Kingdom Map (`het_koninkrijk.png`)** is the primary state-driven router.
- Locations are unlocked/locked based on `GameState.completedRooms`.
- Players can exit a room at any time and return later; their progress within that room's questions is preserved via the backend/localStorage.

### 2. Dynamic Content Engine (`data.js` / API)
The engine is **content-agnostic**. All strings, including system UI (e.g., "Settings", "Help"), NPC dialogue, and question logic, are defined in a data structure.
- **Localization:** While initial content is Dutch, the architecture must support effortless swapping of language packs.
- **Question Types:** Reusable renderers for:
    - `SingleSelect`: Stylized buttons/pills.
    - `MultiSelect`: Toggleable framed tiles.
    - `Slider`: Themed range inputs (e.g., beer-fill meter, afbeulen/chillen scale).
    - `Ranking`: Drag-and-drop framed tiles (touch-friendly implementation).
    - `Veto`: Selection into limited "shield" slots.

### 3. State Machine
```javascript
const GameState = {
  sessionID: null,      // Generated or tied to Knight Code
  knight: null,         // { name, code, trait, sprite }
  currentRoom: 'map',   // active screen ID
  completedRooms: [],   // list of room IDs
  answers: {},          // { 'room.questionID': value }
  rupees: 3000          // Persistent balance for the Brothel screen
};
```

---

## Visual Design Mandates

### 1. Asset Slicing & Layering
- **Backgrounds:** Use the full-screen scene images.
- **UI Panels:** Implement the "Parchment" panels as CSS-styled containers with border-images or background-clips to match the specific framing in the designs.
- **Traits:** Visual traits (e.g., Arthur's cloud, Martijn's tremor) are applied as global CSS classes or absolute-positioned elements that follow the Knight's sprite across screens.

### 2. Atmospheric Effects
- **Candlelight:** CSS radial gradients with `opacity` and `scale` keyframe animations to simulate flicker.
- **Transitions:** Slow, "heavy" fades (0.8s+) to match the stone/velvet aesthetic.
- **HUD:** A persistent, high-fidelity HUD showing the Knight's status and room progress icons.

---

## Screen Flow (Non-Linear)

1.  **Login (`login`):** Enter code, reveal Knight and Trait. Sync with backend.
2.  **The Round Table (`roundtable`):** Narrative intro. Choice leads to oath.
3.  **The Ride (`ride`):** Short animated transition.
4.  **Kingdom Hub (`kingdom`):** The Map. Clicking a location "zooms" into the room.
5.  **Survey Rooms (5-10):**
    - **Kroeg:** Logistics.
    - **Slaapkamer:** Intensity/Duration.
    - **Kaartenkamer:** Destination ranking/vetoes.
    - **Bordeel:** Budget management (live rupee deduction).
    - **Stallen:** Group dynamics.
    - **Jesterstent:** Games/Meta.
6.  **Council Chamber (`council`):** Final summary, JSON export, and data "seal."

---

## Deliverables

- **`server.js`:** Express server handling routes and data persistence.
- **`public/index.html`:** The single-page shell.
- **`public/css/style.css`:** The design system and layout engine.
- **`public/js/game.js`:** The state machine and room renderer.
- **`public/js/data.js`:** The complete, editable content definitions.
- **`data/sessions/`:** Server-side storage for player answers.
