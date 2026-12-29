# vue-ecommerce

A small electrical shop built with Vue 3, Vue Router and Pinia: catalogue, search, basket and checkout.

**Try it:** https://dipo1.github.io/vue-ecommerce/

The layout goes back to an HTML shop template I made in 2020. This is a 2026 rebuild of it in Vue, with a new catalogue and drawings.

- Search in one category or in all, filters, sorting, pages, and a grid or list view
- Quick view in a native `<dialog>`
- A basket that respects the stock, knows when delivery is free and survives a reload
- Checkout with validation, and an order confirmation
- Works on phones and with a keyboard

It is a demonstration without a server. Nothing is for sale and no payment is taken.

## Run

Requires Node 22.12 or later.

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build    # checks the types, then builds into dist/
```

`dist/` works on any static host and in any folder, since the routes live after the `#`.

## How it fits together

| Folder | |
|---|---|
| `src/data/catalogue.ts` | The products, and a pure function that filters and sorts them |
| `src/stores` | The basket and the orders |
| `src/pages` | One component for each route, loaded when it is first needed |
| `src/components` | Everything the pages share |

A few decisions:

- **The address holds the filters.** `ProductsPage` keeps no copy of the search, category, sorting or page. It reads them from the route, so a search can be shared and the back button does what it should.
- **Money is counted in cents**, and only formatted when shown.
- **The basket saves ids and quantities**, not products. When it is loaded, each line is checked against the catalogue again.
- **The pictures are one SVG component** that draws twelve shapes in the colour of the product, so there are no image files to load.

## License

[MIT](LICENSE)
