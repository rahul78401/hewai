# Hewai

Women's ethnic wear shop. React, TypeScript, Vite and Tailwind.

    npm install
    npm run dev      # http://localhost:5190
    npm run build

## What to change where

- `src/data/catalog.ts`: categories, subcategories, menu pictures, filters, shipping amount
- `src/data/products.json`: products
- `src/pages/Home.tsx`: home page sections
- `src/pages/Info.tsx`: about, contact, shipping, returns and other text pages
- `src/components/Logo.tsx`, `public/logo.svg`, `public/favicon.svg`: logo and tab icon
- `src/index.css`: colours, fonts, buttons

## Pictures

The pictures in `public/images/` are WebP placeholders. After adding or changing product pictures, run `node scripts/small-images.mjs` to make the phone-size copies.

## Before launch

- **Replace every picture** in `public/images/`. They belong to another brand and are for private design review only. The product names and prices are placeholders too.
- Fill in the policies and contact details in `src/pages/Info.tsx`, and confirm the size chart in `src/components/SizeTable.tsx`.
- Confirm shipping (free from ₹999, otherwise ₹99) and delivery time (4 to 7 days).
- Connect sign-in, stock, orders and payment. Checkout is a preview and sends nothing.
- Remove the `noindex` line in `index.html`.
