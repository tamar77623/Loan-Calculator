# Loan-Calculator# 🏦 Real-Time Loan Calculator

A sleek, responsive, and lightweight web application that calculates monthly loan payments in real-time as the user types. Built from scratch with pure JavaScript, HTML, and high-contrast CSS typography, focusing on delivering a seamless, button-less User Experience (UX).

🚀 **[Live Demo Link](https://serene-cupcake-79e003.netlify.app/)**

---

## ✨ Features

- **Zero-Friction UI:** No "Calculate" button needed. The application calculates values instantly on every keystroke using dynamic event binding.
- **Auto-Focus Lifecycle:** Automatically focuses on the first input field upon page load to minimize user action steps.
- **Smart Edge-Case Validation:** Prevents division-by-zero errors or `NaN` displays by safely guarding against empty strings and `0` month values.
- **Clean Distributed Mathematics:** Computes fractional interest rates relative to monthly distribution loops, ensuring precise outputs rounded to two decimal places.

---

## 🛠️ Tech Stack

- **Structure:** Semantic HTML5
- **Logic:** Vanilla JavaScript (ES6+)
- **Architecture:** Event-driven DOM manipulation via `oninput`

---

## 🧠 Architectural Insights

### Real-Time Event Architecture
Instead of traditional form submission or click polling, this app utilizes native input tracking to keep the browser thread highly responsive:

```javascript
// Dynamic interaction binding
inp1.oninput = calculateLoan;
inp2.oninput = calculateLoan;
inp3.oninput = calculateLoan;
