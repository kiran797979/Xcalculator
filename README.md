
# XCalculator

XCalculator is a user-friendly calculator app built with React and Vite. It features a clean, responsive interface and supports BODMAS rule evaluation.

## Features
- Single read-only input to display the expression
- 16 buttons in a 4x4 grid: digits 0–9, operators (+, -, *, /), '=', and 'C'
- Result displayed below the input in a single div
- Handles edge cases: shows "Error" for invalid input, "Infinity" for 1/0, and "NaN" for 0/0
- 'C' button clears both input and result
- Responsive and accessible design

## Usage
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the development server:
   ```sh
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Requirements
- Node.js and npm
- No third-party UI libraries used

## Project Structure
- `src/App.jsx`: Main calculator component and logic
- `src/App.css`: Calculator styles

---
This project was bootstrapped with [Vite](https://vitejs.dev/) and uses React functional components with `useState`.
