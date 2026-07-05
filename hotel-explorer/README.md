# Marigold Stays

A hotel search app built with React (Vite), integrated with the [Demo Hotels API](https://demohotelsapi.pythonanywhere.com/).
Search, filter, sort, and browse 500+ hotels, then view full details — photo gallery included — in a modal.

## Features

- **Live API integration** — fetches all hotels from `GET /hotels/` and normalizes the data client-side.
- **Search** by hotel name or city.
- **Filters** — city, minimum rating, and maximum price (range slider).
- **Sorting** — recommended, price (low/high), highest rated, name A–Z.
- **Pagination** — 12 hotels per page, with smart page-number truncation.
- **Hotel detail modal** — full description, photo gallery with thumbnails, and price, opened by clicking any card.
- **Loading / error / empty states** — clear feedback at every step, with a retry action if the API call fails.
- **Responsive design** — works down to small mobile widths; keyboard-focusable controls; respects reduced-motion preference.

## Tech stack

- React 19 + Vite
- Plain CSS with a small design-token system (no UI framework)
- No external state library — a single `useHotels` hook manages fetching, filtering, sorting, and pagination

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
├── api/
│   └── hotelApi.js        # fetch + normalize data from the Demo Hotels API
├── components/
│   ├── Header.jsx          # hero + search bar
│   ├── FilterBar.jsx        # city / rating / price / sort controls
│   ├── HotelGrid.jsx        # responsive grid of hotel cards
│   ├── HotelCard.jsx        # single "boarding-pass" style hotel card
│   ├── HotelModal.jsx       # detail modal with photo gallery
│   ├── Pagination.jsx       # page navigation
│   └── StatusView.jsx       # loading / error / empty states
├── hooks/
│   └── useHotels.js         # data fetching + filter/sort/paginate logic
├── utils/
│   └── format.js            # currency formatting, hotel code formatting
├── App.jsx                  # page composition
├── App.css                  # component styling
├── index.css                # design tokens + global styles
└── main.jsx                 # app entry point
```

## API reference

- **Docs:** https://demohotelsapi.pythonanywhere.com/
- **Endpoint used:** `GET /hotels/` → `{ status, count, returned, message, data: Hotel[] }`
- Each `Hotel` has: `id`, `name`, `price`, `rating`, `location`, `description`, `thumbnail`, `photos[]`.

The API returns the entire dataset in a single call, so search, filtering, sorting, and pagination are all
performed client-side in `useHotels.js` for a fast, responsive experience.
