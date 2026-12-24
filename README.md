# 💱 Currency Converter

A clean, responsive web app that converts an amount from one currency to another using daily exchange rates. Built with plain HTML, CSS and JavaScript, with no frameworks or build tools.

**[Live Demo](https://abhilash-mattapally.github.io/currency-coverter/)**

## 📑 Table of Contents

- [Features](#-features)
- [Technologies Used](#️-technologies-used)
- [API Details](#-api-details)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## ✨ Features

- Convert between a wide range of currency codes (default: USD to INR)
- Country flags that update with the selected currency
- One-click swap between source and target currencies
- Input validation for empty, zero and negative amounts
- Loading spinner, with the button disabled while rates are fetched
- Friendly error message if a rate cannot be retrieved
- Results shown with up to 4 decimal places
- Responsive layout for desktop and mobile

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and form |
| CSS3 | Styling, Flexbox layout and media queries |
| JavaScript (ES2020) | DOM handling, `fetch` with `async`/`await`, number formatting |
| [Font Awesome](https://fontawesome.com/) | Icons |
| [FlagsAPI](https://flagsapi.com/) | Country flag images |

---

## 🔌 API Details

Exchange rates come from the free [Exchange API](https://github.com/fawazahmed0/exchange-api). No API key is required, and rates are updated daily (they are not real-time market rates).

**Endpoint**

```http
GET https://latest.currency-api.pages.dev/v1/currencies/{base}.json
```

`{base}` is the lowercase source currency code, such as `usd`.

**Sample response** (shortened, values are illustrative)

```json
{
  "date": "2026-01-01",
  "usd": {
    "inr": 90.0,
    "eur": 0.85
  }
}
```

**Conversion formula**

```text
converted amount = amount × data[from][to]
```

---

## 📂 Project Structure

```text
currency-converter/
├── index.html      # App markup
├── style.css       # Styling and responsive rules
├── codes.js        # Currency code to country code mapping
├── script.js       # Conversion logic and event handling
├── screenshots/    # Images used in this README
└── README.md
```

---

## 🚀 Setup Instructions

**Prerequisites:** a modern web browser and an internet connection.

1. Clone the repository

   ```bash
   git clone https://github.com/abhilash-mattapally/currency-converter.git
   ```

2. Move into the project folder

   ```bash
   cd abhilash-mattapally
   ```

3. Open `index.html` in your browser, or start a local server

   ```bash
   python -m http.server 8000
   ```

4. If you started a server, visit `http://localhost:8000`

**Usage:** enter an amount, choose the two currencies and click **Get Exchange Rate**.

---

## 📸 Screenshots

| Desktop | Mobile |
|:---:|:---:|
| ![Desktop view](screenshots/desktop.png) | ![Mobile view](screenshots/mobile.png) |

---

## 🔮 Future Improvements

- [ ] Update the amount symbol to match the source currency
- [ ] Remove discontinued currency codes and verify all flags
- [ ] Show currency names alongside codes, with search
- [ ] Display the date of the exchange rate
- [ ] Add a fallback API URL for reliability
- [ ] Add an accessible label to the swap button
- [ ] Add historical rate charts
- [ ] Add dark mode

---

## 👤 Author

**M Abhilash**
B.Tech, Computer Science and Engineering

- GitHub: [@abhilash-mattapally](https://github.com/abhilash-mattapally)
---

⭐ If you found this project useful, consider giving it a star!
