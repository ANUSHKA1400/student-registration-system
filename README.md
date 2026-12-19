# Student Registration System & Web Security Validation Suite

A responsive, feature-rich web application built with **HTML5, CSS3, and Vanilla JavaScript**. This repository implements a full student record management system with `localStorage` persistence alongside practical implementations of **client-side input validation, dynamic DOM manipulation, browser state controls, and regex security whitelisting** as part of the C-DAC **Secure Programming** curriculum.

---

## 🚀 Features Overview

### 1. Student Record Management (Assignment 1)
* **Student Registration**: Capture Student Name, Student ID, Email, Contact Number, State, and District.
* **Dependent State-District Dropdowns**: Dynamically populates District options based on the selected State (e.g., Kerala, Maharashtra).
* **Persistent Web Storage**: All registered student records are saved in the browser's `localStorage` and automatically re-rendered on page reload.
* **Interactive Data Table**: View, **Edit**, and **Delete** student entries in real time with automated UI updates.

### 2. Client-Side DOM & Browser State Utilities (Assignment 1)
* **Cookie Management Utility**: Demonstrates client-side reading and display of `document.cookie` parameters.
* **Dynamic Background Color Toggler**: Modifies container `<div>` element styles dynamically on click (RED, BLUE, GREEN, YELLOW).
* **Single Dropdown Selector**: Real-time selection tracking and display.

### 3. Comprehensive Input Validation Suite (Assignment 2)
Enforces strict input sanitation and boundary checks to mitigate injection vulnerabilities (XSS, SQLi) and buffer overflow conditions:
* **Digits Only Filter**: Enforces `/^\d+$/` to restrict input exclusively to numeric values (`0-9`).
* **Alphabetic Only Filter**: Enforces `/^[a-zA-Z]+$/` to restrict input strictly to letters (`a-z`, `A-Z`).
* **Special Characters Only Filter**: Enforces `/^[^a-zA-Z0-9]+$/` to allow special symbols (`@#$%!`, etc.) while rejecting letters and numbers.
* **Email Syntax Validation**: Validates standard email address formatting using `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`.
* **Length Boundary Enforcement**: Restricts character inputs between **8 and 20 characters** to prevent buffer overflow and payload flooding attacks.
* **Real-time Input Filtering (`onkeyup`)**: Strips non-alphabetic characters instantly on keypress.
---
## 📁 Repository File Structure

student-registration-system/
├── index.html            # Main Student Registration form, data table & Assignment 1 cards
├── validation-suite.html # Dedicated Assignment 2 Input Validation Suite form
├── style.css             # Responsive layout, form cards, and custom CSS styling
├── script.js            # Storage logic, validation regex handlers, and DOM event listeners
└── README.md             # Project & web security documentation
