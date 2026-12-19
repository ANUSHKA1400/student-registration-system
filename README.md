# Student Registration System & Web Security Suite

A responsive, feature-rich web application built with **HTML5, CSS3, and Vanilla JavaScript**. This repository implements a full student record management system with `localStorage` persistence alongside practical implementations of **client-side input validation, dynamic DOM manipulation, and browser state controls** as part of the C-DAC **Secure Programming** curriculum.

---

## 🚀 Features

### 1. Student Record Management
* **Register Students**: Capture Student Name, Student ID, Email, Contact Number, State, and District.
* **Dependent Dropdowns**: Dynamically populates District options based on the selected State (e.g., Kerala, Maharashtra).
* **Persistent Storage**: All registered records are saved in the browser's `localStorage` and automatically restored on page reloads.
* **Interactive Data Table**: View, **Edit**, and **Delete** student records in real time with automated table re-rendering.

### 2. Client-Side Input Validation & Security Filtering
* **Real-time Input Filtering (`onkeyup`)**: Enforces strict regex whitelisting (`^[a-zA-Z\s]*$`) on the Student Name field to strip out special characters and numbers automatically.
* **Email Syntax Validation (`onblur`)**: Validates email format (`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`) with instant color-coded status messages.
* **Cookie Management Utility**: Demonstrates client-side reading and display of `document.cookie` parameters.
* **Dynamic DOM Manipulation**: Interactive background color toggler modifying `<div>` element styles on click.

---

## 📁 File Structure
student-registration-system/
├── index.html   # Main HTML layout, form controls, exercise cards & data table
├── style.css    # Responsive layout, card styling, and dynamic color box classes
├── script.js   # Event listeners, validation regex, localStorage handlers & DOM logic
└── README.md    # Project documentation
🛠️ Built With
HTML5: Semantic elements, forms, and custom dropdown structures.
CSS3: Flexible layout, cards, custom table formatting, and responsive containers.
JavaScript (ES6+): Event listeners, RegExp validation, DOM tree manipulation, and Web Storage API (localStorage, cookies).
📚 HTTP Response Codes Quick Reference
Status Code Series
Category
Description
1xx
Informational
100 Continue: Protocol handshake in progress.
2xx
Success
200 OK: Request succeeded; 201 Created: Resource initialized.
3xx
Redirection
301 Moved Permanently: Relocated URI; 302 Found: Temporary redirect.
4xx
Client Errors
400 Bad Request: Malformed syntax; 401 Unauthorized: Authentication required; 403 Forbidden: Access denied; 404 Not Found: Resource missing.
5xx
Server Errors
500 Internal Server Error: Unhandled exception; 503 Service Unavailable: Server overload.
💻 How to Run
Clone the repository:
git clone [suspicious link removed]
Open in Browser: Double-click index.html or launch it using Live Server in VS Code.
