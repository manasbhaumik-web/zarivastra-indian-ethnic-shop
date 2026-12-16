# ZariVastra — Indian Ethnic Boutique E-Commerce Application

A full-stack online e-commerce storefront for Indian Sarees, Festive Dresses, Women's Wear, Night Dresses, General Housewear, and Indian Jewellery — serving **Malaysia (MYR `RM`)** and **Singapore (SGD `S$`)**.

## Features
- **Zero-Dependency Node.js Backend (`server.js`)**
  - REST API endpoints: `/api/health`, `/api/products`, `/api/auth/register`, `/api/auth/login`, `/api/orders`, `/api/orders/track/:orderId`, `/api/newsletter`
  - `scrypt` password hashing, token-based auth sessions, server-side order pricing & promo calculation, and persistent JSON storage (`data/db.json`)
  - Seamless `localStorage` fallback when opened statically
- **Storefront & Catalog**
  - Royal Oxblood (`#5C1A26`) & Antique Gold (`#E8C882`) editorial theme
  - 24 curated products across 6 category carousels + a **Shop All Collections** (`#catalog`) section with live keyword search, category pills, and price/name sorting
  - Live **MYR (`RM`) / SGD (`S$`)** currency switcher across all cards, Quick View, Wishlist, Bag, and Checkout
- **Shopping Bag, Wishlist & 3-Step Checkout**
  - Persistent Wishlist drawer with *Move to Bag*
  - Persistent Shopping Bag drawer with Free Shipping progress bar (`RM 250+`), promo codes (`ZARI30`, `WELCOME10`), and quantity controls
  - 3-Step Checkout (Malaysia/Singapore regions & delivery methods, FPX/PayNow/Card/e-Wallet/COD payment, Order Review & Confirmation receipt)
  - **My Account** Order History modal & **Track Your Order** timeline modal

## Run Locally
```bash
npm start
```
Then open `http://127.0.0.1:8765/`.
