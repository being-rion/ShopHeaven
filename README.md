# ShopHeaven — E-Commerce Storefront UI

A responsive e-commerce storefront user interface built with HTML, CSS, and vanilla JavaScript. Designed to work cleanly as a static demo on GitHub Pages via automatic fallback loading from `products.json`, while remaining compatible with a PHP backend (`api.php`).

## Live Demo

- GitHub Pages: https://being-rion.github.io/ShopHeaven/

## Features

- Storefront & Discovery (index.html)
  - Promotional hero slider with autoplay, touch/hover pause, navigation arrows, and indicator dots.
  - 8-category filter bar and horizontal category grid with live per-category product counts.
  - Real-time search across product names and descriptions.
  - Dedicated Trending Now, New Arrivals, and Top Rated product sections.
  - Responsive mobile bottom navigation bar and toast notifications.

- Product Details (product.html)
  - Loads individual product details via the ?id= URL parameter.
  - Displays seller verification badge, star rating, discounted/original price, stock/sold counts, and product description.
  - Direct Add to Cart action synced with localStorage.

- Shopping Cart (cart.html)
  - Persistent cart powered by browser localStorage.
  - Quantity increment/decrement controls, single-item removal, clear-cart action, live header count badge, and subtotal calculation.

- Checkout & Order Confirmation (checkout.html, order-success.html)
  - Delivery address form and payment method selector (COD, bKash, Nagad, Card).
  - Sticky itemized order summary calculated from cart items.
  - Confirmation screen displaying the order ID from the ?orderId= query parameter.

- User Account & Order History (login.html, register.html, my-orders.html)
  - Sign-in, registration, and order tracking interfaces.
  - Session UI state stored client-side in localStorage.

- Automatic Data Fallback (data-loader.js + products.json)
  - Attempts to fetch live products from api.php first.
  - Automatically falls back to ./products.json when hosted statically (e.g., GitHub Pages).

## Project Structure

ShopHeaven/
├── index.html          # Main storefront landing page
├── product.html        # Single product detail page
├── cart.html           # Shopping cart management page
├── checkout.html       # Checkout form & order summary page
├── order-success.html  # Order confirmation screen
├── login.html          # User sign-in page
├── register.html       # User registration page
├── my-orders.html      # Customer order history view
├── data-loader.js      # Async product loader with products.json fallback
└── products.json       # Sample product catalog (30 items)

## Running Locally

Browsers block fetch() requests over the file:// protocol due to CORS policies. Always serve the project over HTTP when testing locally:

1. Open the ShopHeaven folder in your terminal or editor.
2. Start a local HTTP server using one of the following:
   - VS Code Live Server: Click Go Live in VS Code.
   - Node.js: npx serve .
   - Python: python -m http.server 8000
3. Visit the local http:// URL shown in your terminal or editor.

## Known Issues & Limitations

### Frontend / Static Hosting (UI)
- Broken Placeholder Actions in product.html: The header toggleCart() and showLogin() handlers currently trigger alert popups ("coming soon!") instead of navigating to cart.html and login.html.
- Cart Link Mismatch in cart.html: The header Cart button links to checkout.html rather than keeping the user on cart.html.
- Static Auth & Order Placement: Because GitHub Pages does not execute PHP, user registration (register.html), login (login.html), checkout submission (checkout.html), and order tracking (my-orders.html) require a connected backend (api.php) to persist real data.
- Randomized Display Values: When discount, oldPrice, stock, or sold are missing on a product record, index.html and product.html fall back to random placeholder numbers.
- No Unescaped Rendering Protection: Dynamic product/order strings are injected into HTML via template literals (innerHTML) without HTML escaping, which can introduce XSS risks if untrusted data is loaded.

### Backend & Security Notes (if connecting api.php / admin.php)
- Unauthenticated Admin Endpoints: POST (add product), PUT (update order status), and DELETE (remove product) routes in api.php lack server-side admin session checks.
- Client-Side Price Trust: Order totals and item prices are accepted directly from the checkout request rather than recalculated on the server.
- Hardcoded Admin Password: admin.php uses a hardcoded default password without regenerating the session ID on login.
- Flat-File Concurrency & Exposure: JSON files (products.json, orders.json, users.json) are written without file locking (flock) and sit in the web root where they may be publicly readable unless blocked by server rules.
- Permissive CORS & Header Injection Risk: api.php sets Access-Control-Allow-Origin: * and passes user-provided email fields directly to mail().

## License

This project is shared as a portfolio and educational storefront UI demo.
