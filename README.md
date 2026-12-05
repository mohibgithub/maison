# Maison

<img width="1086" height="1448" alt="image" src="https://github.com/user-attachments/assets/546dacce-0e8b-4cc2-a547-238aac2a32c3" />


🌐 **Live website:** [maison.designwavee.com](https://maison.designwavee.com/)

Maison is an editorial fashion storefront concept for a luxury label. The experience puts a runway and seasonal lookbook first, with collection browsing and shopping interactions alongside the brand story.

## Project Status

This repository currently contains the custom storefront prototype. It is **not connected to a Shopify store yet**: product data and prices are local demo content, the bag and saved items live only in browser memory, and the checkout button displays a private-order message instead of creating a Shopify checkout.

The intended direction is a **headless Shopify storefront**. The custom Maison experience remains the customer-facing website; Shopify becomes the commerce backend for products, variants, inventory, carts, checkout, and (when configured) customer accounts. This is not a Shopify theme at this stage.

## Storefront Features

- Runway presentation with draggable and swipeable looks, keyboard navigation, and a product rail.
- Brand story with selectable chapters and editorial imagery.
- Scroll-led lookbook film with chapter controls and six featured silhouettes.
- Collection grid with category filters, product cards, and add-to-bag interactions.
- Beauty and accessories editorial sections, salon information, and appointment enquiry UI.
- Search, saved pieces, a shopping bag drawer, quantity controls, and responsive navigation.
- Motion and reduced-motion support for the editorial interactions.

These are prototype interactions. They do not currently read or write Shopify data.

## Technology

- Vite 8 for local development and production builds.
- React 19 and TypeScript tooling are present in the project scaffold.
- The current storefront markup and interactions are implemented in `index.html`; `src/main.tsx` and `src/App.tsx` are React scaffold files and do not currently render that storefront.
- GSAP and ScrollTrigger are loaded by the storefront for scroll-led animation.
- Product and runway images are in `public/hero/`; editorial images and the lookbook video are in `src/assets/`.

## Run Locally

**Requirements:** Node.js 20.19+ or 22.12+, and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL after the development server starts. To check a production build and TypeScript diagnostics:

```bash
npm run build
npm run lint
npm run preview
```

`npm run build` writes the deployable site to `dist/`. No Shopify credentials are required to run the current prototype.

## Shopify Integration Plan

Connect this project to Shopify as a headless custom storefront:

1. Create/configure the Shopify store, products, collections, product variants, prices, inventory, and product media in Shopify Admin.
2. Add a small Shopify Storefront API client to the frontend. Replace the hard-coded demo catalogue with Shopify product and collection queries; keep editorial copy and runway sequencing in the storefront or move them to a CMS if the content team needs to manage them.
3. Use Shopify variant IDs for add-to-bag actions. Create a Shopify cart and use the Storefront Cart API to add, update, and remove lines. The displayed count and total should come from the Shopify cart response, not locally parsed display strings.
4. Send customers to the Shopify-hosted checkout using the cart's `checkoutUrl`. Shopify remains responsible for checkout, payment, taxes, shipping, discounts, and order records.
5. Connect account actions to Shopify customer accounts if customer sign-in and order history are required. Keep appointment requests as a separate enquiry workflow unless they are intentionally modelled as Shopify products or bookings.
6. Validate the complete product-to-order flow in a Shopify development store before production launch.

The storefront can remain a Vite/React website while Shopify handles commerce. A separate Shopify theme is only needed if the team later chooses to rebuild the presentation inside Shopify's theme system.

## Shopify Configuration and Security

The Shopify API client and environment variables are **not implemented yet**. When integration starts, use the store's `.myshopify.com` domain and a Storefront API access token with only the required Storefront API permissions. For example, a future local `.env.local` could contain:

```dotenv
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-access-token
VITE_SHOPIFY_API_VERSION=your-supported-stable-version
```

These are proposed names, not active settings. Vite exposes `VITE_` variables in browser code, so only use them for a Storefront API token intended for storefront use. **Never put a Shopify Admin API access token, client secret, or other privileged credential in frontend code or a `VITE_` variable.** Admin API operations and webhooks that require private credentials must run in a trusted server or serverless function. Keep local secrets in `.env.local` and out of Git.

## Before Launch

- Replace demo product data, prices, brand placeholders, and any remote media dependencies with approved store content.
- Implement and test the Shopify Storefront API client, cart lifecycle, and hosted checkout redirect.
- Decide whether saved items should require customer accounts or remain browser-local.
- Test mobile layouts, keyboard access, reduced motion, unavailable variants, inventory changes, and checkout return paths.
- Configure production hosting, domain, analytics, and privacy/consent requirements for the target markets.
