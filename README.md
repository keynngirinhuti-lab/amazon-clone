# Amazon Clone

A frontend e-commerce practice project built with HTML, CSS, and JavaScript. It recreates key parts of an online shopping experience, including product browsing, a shopping cart, checkout, order-related pages, and delivery options.

> **Project status:** Learning project / frontend prototype. It is not an official Amazon product or a production e-commerce store.

## Features

- **Product listing:** Loads product data from the SuperSimpleDev demo backend and displays product cards.
- **Add to cart:** Add products to the cart and see the cart item count.
- **Cart persistence:** Stores cart data in the browser's `localStorage`, so it remains available in the same browser between page visits.
- **Checkout summary:** Displays cart items, quantities, delivery options, and a payment summary.
- **Cart management:** Update item quantities, remove items, and choose delivery options.
- **Product information:** Supports additional information such as clothing size charts and appliance instructions.
- **Orders and tracking pages:** Includes example order and package-tracking interface pages.

## Built With

- HTML5
- CSS3
- JavaScript (ES modules)
- Browser `localStorage`
- [Day.js](https://day.js.org/) for date calculations and formatting
- [SuperSimpleDev demo backend](https://supersimplebackend.dev/) for product data

## Main Pages

| File | Purpose |
|---|---|
| `amazon.html` | Product listing and shopping home page |
| `checkout.html` | Cart review, delivery choices, and payment summary |
| `orders.html` | Example orders page |
| `tracking.html` | Example package tracking page |

## Getting Started

### Requirements

- A modern web browser.
- Internet access to load product data and external dependencies.
- A local development server.

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/keynngirinhuti-lab/amazon-clone.git
   ```

2. Open the project folder in your code editor.
3. Start a local server. For example, use the **Live Server** extension in Visual Studio Code.
4. Open `amazon.html` through the local server.

A local server is recommended because the project uses JavaScript modules.

## How to Try It

1. Open `amazon.html`.
2. Browse the product list.
3. Select **Add to Cart** on a product.
4. Open the cart / checkout page.
5. Try changing quantities, removing items, and selecting delivery options.

## Important Notes and Limitations

- **External product data:** The product list is fetched from the SuperSimpleDev demo backend. The product page may not load correctly if that service is unavailable or the browser is offline.
- **Browser-only cart storage:** Cart data is saved in `localStorage`. It is not connected to a user account or a cloud database and does not synchronize across devices.
- **Demo checkout:** This project does not process real payments or place real orders.
- **Example order and tracking content:** The orders and tracking pages contain sample/static content. They should not be treated as live order records or real shipment tracking.
- **No production backend:** There is no complete authentication, inventory management, secure payment integration, or production order-management system.
- **Amazon branding and assets:** This is an educational interface recreation and is not affiliated with, endorsed by, or operated by Amazon.

## Possible Improvements

- Replace sample order and tracking content with data generated from actual demo orders.
- Add search and product filtering.
- Improve error messages when product data cannot be loaded.
- Add automated tests for cart and checkout behaviour.
- Build a backend with authentication and persistent order data.
- Improve accessibility and test the layout across different screen sizes.

## Author

**Keyn Ngirinshuti**

- GitHub: [@keynngirinhuti-lab](https://github.com/keynngirinhuti-lab)

---

Built as a hands-on project to practise frontend development, JavaScript modules, object-oriented JavaScript, browser storage, and working with API data.
