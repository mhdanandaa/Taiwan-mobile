# 精品商店 (Boutique Shop)

# Mhd. Ananda Ridho Alfadillah

A product page with a shopping cart and a simulated checkout, rebuilt from a single HTML file ([legacy/index.html](legacy/index.html)) with React and Tailwind CSS. The UI keeps the original Traditional Chinese text.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # development server
npm test         # unit tests for the cart rules and store
npm run build    # production build
```

## Tasks

| Task                                 | Solution                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------- |
| Dialog on checkout and item removal  | Native `<dialog>`; checkout shows an order summary and a processing state |
| Notification when adding to the cart | Toast messages announced to screen readers                                |
| Total quantity of the cart           | Header badge and cart summary                                             |
| Search box                           | Case-insensitive, accepts full-width input, has an empty state            |
| Updating quantity by multiples       | Type any amount (1–99) on a product card or in the cart                   |

## Tech stack

- **React 19** with function components and hooks
- **Zustand** for cart state
- **Tailwind CSS 4** for styling
- **Vite** for development and builds

## Structure

```
src/
  App.jsx        page layout, drawer and dialog state
  components/    UI components
  hooks/         useCart, useProducts, useToasts
  store/         Zustand cart store
  cart/          pure cart rules (reducer and totals)
  data/          simulated product and order API
```

## Design decisions

- **Cart logic is separate from the UI.** `cartReducer` holds the rules as pure functions, the Zustand store owns the state, and components reach it only through `useCart`.
- **Only the cart is global.** Search text, drawer and dialog visibility and toasts stay as local React state.
- **Totals are derived** from the cart items rather than stored, so they cannot drift out of sync.

## Problems fixed from the original page

| Original problem                                    | Fix                                                           |
| --------------------------------------------------- | ------------------------------------------------------------- |
| Fixed 1200px width and a grid that broke on phones  | Responsive layout with 2 to 4 columns                         |
| Cart sidebar closed after each quantity click       | State-driven drawer with a separate overlay                   |
| Deeply nested CSS selectors                         | Tailwind utility classes                                      |
| Global variables and manual DOM updates             | Components, hooks and a store                                 |
| Product list rendering code duplicated              | A single `ProductCard` component                              |
| No loading or error handling                        | Loading states, and a retry button when products fail to load |
| No feedback after user actions                      | Toasts and confirmation dialogs                               |
| Unused resize listener and uncleaned click listener | Removed; remaining listeners are cleaned up in effects        |

## Limitations

- The product and order APIs are simulated.
- The cart is not saved, so it empties on page refresh.
