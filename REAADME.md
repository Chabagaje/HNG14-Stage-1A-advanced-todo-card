# Stage 1a: Advanced Todo Item Card

An interactive, state-managed To-do application built with semantic HTML, CSS3, and Vanilla JavaScript.

## Features

- **State Management:** Bidirectional syncing between the checkbox and status dropdown.
- **Dynamic UI:** - Edit mode doubles as an "Add Task" form when the card is deleted.
  - Smart "Show More" button appears only for descriptions longer than 3 lines.
  - Priority-based color accents and status-specific icons.
- **Accessibility:** - Semantic HTML with `aria-expanded` and `aria-live` regions.
  - Full keyboard navigation support.
- **Responsiveness:** Adapts perfectly to mobile (320px), tablet, and desktop sizes.

## Tech Stack

- HTML5 (Semantic)
- CSS3 (Flexbox/Grid, Mobile-first)
- JavaScript (ES6+ State handling)

## Design Decisions

- **Single Source of Truth:** Used a `taskState` object to ensure all UI elements (badges, titles, checkboxes) stay in sync.
- **Line Clamping:** Implemented CSS `max-height` with JS `scrollHeight` detection to prevent long descriptions from breaking the layout.
