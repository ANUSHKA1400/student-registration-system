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
## 🛠️ Built With

* **HTML5**: Semantic layout, form controls, state/district dropdowns, and input whitelisting attributes.
* **CSS3**: Flexible card layout, data table styling, and dynamic background containers.
* **JavaScript (ES6+)**: Regular expressions (RegExp), Web Storage API (`localStorage`, `cookies`), event listeners, and DOM tree manipulation.

---

## 🛡️ Regular Expression (Regex) Security Reference

| Validation Type | Pattern / Logic | Security Objective |
| :--- | :--- | :--- |
| **Digits Only** | `/^\d+$/` | Restricts non-numeric characters (Student IDs, Phone Numbers). |
| **Alphabetic Only** | `/^[a-zA-Z]+$/` | Restricts digits and special characters to prevent script injection. |
| **Special Chars Only** | `/^[^a-zA-Z0-9]+$/` | Ensures input contains symbols only without letters or numbers. |
| **Email Validation** | `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/` | Validates standard RFC-compliant email structure. |
| **Length Boundaries** | `val.length >= 8 && val.length <= 20` | Prevents buffer overflow and DoS attacks by restricting input size. |

---

## 📚 HTTP Response Codes Quick Reference

| Status Code Series | Category | Description |
| :--- | :--- | :--- |
| **1xx** | Informational | **100 Continue**: Protocol handshake in progress. |
| **2xx** | Success | **200 OK**: Request succeeded; **201 Created**: Resource initialized. |
| **3xx** | Redirection | **301 Moved Permanently**: Relocated URI; **302 Found**: Temporary redirect. |
| **4xx** | Client Errors | **400 Bad Request**: Malformed syntax; **401 Unauthorized**: Auth required; **403 Forbidden**: Access denied; **404 Not Found**: Resource missing. |
| **5xx** | Server Errors | **500 Internal Error**: Unhandled backend exception; **503 Service Unavailable**: Server temporary overload. |

---

## 💻 How to Run

1. **Clone the Repository**: bash
   git clone https://github.com/ANUSHKA1400/student-registration-system
Launch in Browser:
Open index.html for the Student Registration System & Assignment 1 Exercises.
Open validation-suite.html for the Assignment 2 Input Validation Suite.

### **Why this works:**
* **Pipe symbols (`|`) and dashed header bars (`| :--- | :--- |`)** turn plain text lines into proper GitHub tables.
* **Triple backticks (\`\`\`bash)** create dark terminal boxes for code commands like `git clone`.
* **Double hashes (`##`)** render bold, clean section headers.
