# NOVA STORE

A modern and responsive React-based e-commerce application that allows users to explore products, view product details, search and filter products, and manage a shopping cart.

## Features

- Fetch products from the DummyJSON API.
- Display products in an attractive card layout.
- Search products with a 500ms debounce.
- Filter products by category.
- View individual product details using dynamic routing.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Calculate the total cart price.
- Save cart data in localStorage.
- Responsive user interface.

## Technologies Used

- React.js
- JavaScript
- CSS
- React Router DOM
- Context API
- useReducer
- Custom React Hooks
- DummyJSON API
- Vite

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd nova-product-store
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the localhost URL displayed in the terminal.

## API

Product data is fetched from:

https://dummyjson.com/products?limit=0

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── SearchBar.jsx
├── context/
│   └── CartContext.jsx
├── hooks/
│   └── useDebounce.js
├── pages/
│   ├── Home.jsx
│   ├── ProductDetail.jsx
│   └── Cart.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Author

Developed as a Web Development Assignment.
Amama Khalid
24010101-011

## Screenshots

### 1. Home Page
![Home Page](screenshots/01-home.png)

### 2. Search and Filter
![Search and Filter](screenshots/02-search-filter.png)

### 3. Product Details
![Product Details](screenshots/03-product-details.png)

### 4. Shopping Cart
![Shopping Cart](screenshots/04-shopping-cart.png)