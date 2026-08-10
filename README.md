# 🛒 Product Management System

A simple and responsive **Product Management System** built with **HTML, CSS, and Vanilla JavaScript**.

The project allows users to manage products easily through a simple interface, with support for adding, editing, deleting, searching, and filtering products. Product data is stored using the browser's **Local Storage**, so the data remains available after refreshing the page.

---

## 🚀 Features

* 📦 Display all products in a table
* ➕ Add new products
* ✏️ Edit existing products
* 🗑️ Delete products
* 🔍 Search products by name
* 🏷️ Filter products by category
* 👁️ View detailed product information
* 💾 Store products using `localStorage`
* 🔄 Data remains after page refresh
* 📱 Responsive and simple user interface

---

## 🛠️ Technologies Used

* **HTML5** — Structure
* **CSS3** — Styling and layout
* **JavaScript (ES6+)** — Application logic and DOM manipulation
* **Local Storage** — Client-side data persistence

---

## 📂 Project Structure

```text
Product-Management-System/
│
├── index.html
├── style.css
├── main.js
├── README.md
│
└── assets/
    └── images/
```

---

## 📋 Product Information

Each product contains:

```js
{
    id: 1001,
    name: "iPhone 15 Pro",
    price: 55000,
    count: 5,
    category: "phone",
    details: "Apple flagship smartphone with A17 Pro chip."
}
```

---

## 💾 Local Storage

The project uses the browser's `localStorage` to save product data.

Products are loaded when the application starts:

```js
let product =
    JSON.parse(localStorage.getItem("product")) ||
    defaultProducts;
```

Whenever a product is added, edited, or deleted, the data is saved:

```js
function saveProducts() {
    localStorage.setItem(
        "product",
        JSON.stringify(product)
    );
}
```

This means product data will remain available even after refreshing the browser.

---

## 🔎 Search & Filter

### Search

Users can search for products by their names.

### Category Filter

Products can also be filtered by categories such as:

* 📱 Phone
* 💻 Laptop
* ⌚ Wristwatch
* 🎧 AirPods
* 📟 Tablet
* 🎧 Headphone
* 🖱️ Mouse
* ⌨️ Keyboard
* 📷 Camera
* 📺 TV

---

## ⚙️ How to Run

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project

Open the project folder in your code editor.

### 3. Run the project

Open:

```text
index.html
```

in your browser.

You can also use **Live Server** in VS Code for a better development experience.

---

## 🎯 Project Purpose

This project was created to practice and demonstrate fundamental **JavaScript and DOM manipulation concepts**, including:

* Arrays and Objects
* Array Methods
* DOM Manipulation
* Event Listeners
* `localStorage`
* JSON Parsing and Stringifying
* CRUD Operations
* Search and Filtering
* Dynamic HTML Rendering

---

## 📌 CRUD Operations

The application implements the basic CRUD operations:

| Operation  | Description              |
| ---------- | ------------------------ |
| **Create** | Add a new product        |
| **Read**   | Display products         |
| **Update** | Edit product information |
| **Delete** | Remove a product         |

---

## 🔮 Future Improvements

Some possible improvements for future versions:

* [ ] Add product images
* [ ] Add better form validation
* [ ] Add sorting by price and name
* [ ] Add pagination
* [ ] Add dark mode
* [ ] Add authentication
* [ ] Connect to a backend API
* [ ] Replace `localStorage` with a real database

---

## 👨‍💻 Author

**Omar Said Abady**

Computer Science Student | Frontend & Backend Developer

---

⭐ If you like this project, consider giving the repository a star!
