# Cards & Transactions Overview

A Vue 3 + TypeScript frontend application that simulates a banking-style overview page. Users can view payment cards, select one, and inspect its transactions with filtering capabilities.

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`.

## Tech Stack

- **Vue 3** with Composition API and `<script setup>`
- **TypeScript** for type safety
- **Vite** as the build tool

No additional UI libraries were used — all styling is done with scoped CSS to keep the project lightweight and dependency-free.

## Project Structure

```
src/
├── components/
│   ├── Card.vue              # Single card component with selection state
│   └── Transaction.vue       # Transaction component
├── data/
│   ├── cards.json            # Card data
│   └── transactions.json     # Transaction data grouped by card ID
├── services/
│   └── api.ts                # Async data fetching layer
├── types/
│   └── index.ts              # TypeScript interfaces (Card, Transaction, TransactionMap)
└── App.vue                   # Main application component
```

## Architecture Decisions

### Service Layer for Data Access

Data is loaded through async functions in `services/api.ts` rather than importing JSON files directly into components. This means replacing the local data with real API calls (e.g., `fetch()`) would only require changes in one file — no component code would need to change.

### State Management in App.vue

All shared state (`selectedCardId`, `minimumAmount`, cards, transactions) lives in `App.vue` as the single source of truth. Child components receive data via **props** and communicate back via **emits**. This keeps the data flow predictable and easy to follow without needing a state management library like Pinia for an application of this size.

### Computed Properties for Derived Data

Filtered transactions are handled through Vue's `computed()` rather than methods. This provides automatic caching — the filtered list only recalculates when the selected card or filter value actually changes, not on every re-render.

### Filter Resets on Card Switch

A `watch()` on `selectedCardId` resets the filter input when the user switches cards, as required by the specification. The filter starts as `null` so the input shows placeholder text instead of `0`.

## Assumptions and Tradeoffs

- **Refund handling**: Transactions with negative amounts (e.g., refunds) are visually distinguished with a green border. The amount filter uses `Math.abs()` so that a refund of -100€ is treated as 100€ when filtering — this prevents refunds from disappearing when a filter is applied.
- **Card colors**: The selected card is highlighted with a light blue background and a subtle scale animation to provide clear visual feedback. Unselected cards remain grey.
- **Transaction-card visual relationship**: Selected card transactions are shown with a colored border to create a visual connection between the selected card and its transactions, as described in the requirements.
- **No routing**: Since the application is a single-page overview, Vue Router was not added. All interaction happens on one page.
- **No state management library**: Pinia was not used because the app is small enough that component-level state with props/emits is sufficient and easier to understand.

## What I Would Improve With More Time

- **Error states**: Error handling if the API call fails.
- **Responsive design**: Improve the layout for mobile devices — stack cards vertically on small screens.
- **Unit tests**: Add tests for the filtering logic and component interactions using Vitest and Vue Test Utils.
- **Accessibility**: Add proper ARIA labels, keyboard navigation for card selection, and focus management.
- **Animations**: Add transition animations when switching between cards and when transactions appear/disappear from filtering.
- **Pagination or virtual scrolling**: For large datasets, implement pagination or virtual scrolling to maintain performance.
- **Search by description**: Add a text search filter in addition to the amount filter.