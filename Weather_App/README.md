# 🌦️ Weather & AQI App

A mobile-responsive, real-time **Weather & Air Quality (AQI) Dashboard** built with pure **Semantic HTML5, CSS3, and Vanilla JavaScript**—with zero frameworks, zero `<div>` tags, and **no API keys required**.

---

## 🌐 Live Preview

- **Live Demo:** [https://engg-angrejsingh.github.io/my-mini-projects/Weather_App/](https://engg-angrejsingh.github.io/my-mini-projects/Weather_App/)

---

## 📸 Screenshot

![Weather & AQI App Screenshot](./assets/Screeshot.png)

---

## ✨ Features

- **Automatic Location Tracking:** Detects your live location on startup via the Browser Geolocation API and reverse-geocodes it into a readable `City, Country` label, with automatic IP-based location fallback if GPS is denied or unavailable.
- **One-Click GPS Re-Center:** Snap back to your current location at any time after searching other cities.
- **Live Weather & 4-Day Interactive Forecast:** Displays real-time temperature, weather condition, precipitation probability, humidity, and wind speed. Clicking (or pressing `Enter` on) any forecast card updates the entire dashboard for that day.
- **Real-Time US Air Quality Index (AQI):** Fetches live and forecasted AQI in parallel with weather data and displays color-coded status badges (**Good**, **Moderate**, **Sensitive**, **Unhealthy**, **Very Unhealthy**, **Hazardous**).
- **Dynamic Animated Weather Scenes:** Automatically adapts sky gradients and pure CSS/SVG animations—glowing sun, drifting clouds, slanted falling rain, layered snow, rolling fog, and lightning flashes—based on WMO weather codes, with zero external image dependencies.
- **Smart City Autocomplete:** Typing 2+ characters fetches live city suggestions with state/country info, 250ms debouncing, `AbortController` request cancellation, and full keyboard navigation (`↑`, `↓`, `Enter`, `Esc`).
- **Pure Semantic HTML5 & Accessibility:** Built with meaningful tags (`<main>`, `<article>`, `<section>`, `<dl>`, `<figure>`, `<time>`, `<address>`), ARIA live regions, combobox roles, and `prefers-reduced-motion` support.
- **Mobile Responsive:** Clean, adaptive layout designed for a smooth experience on mobile screens.

---

## 🛠️ Tech Stack & APIs

| Layer | Technology / API | Purpose |
| :--- | :--- | :--- |
| **Markup & SEO** | Semantic HTML5 + Open Graph Meta Tags | Accessible zero-`<div>` structure, SEO metadata, and inline SVG favicon |
| **Styling & Motion** | CSS3 (Flexbox, Grid, `@keyframes`) | Mobile-responsive layout, AQI badges, and animated weather scenes |
| **Logic** | Vanilla JavaScript (ES6+) | `async/await`, `Promise.all()`, debounced autocomplete, and DOM updates |
| **Weather & Search** | [Open-Meteo APIs](https://open-meteo.com/) | Free Geocoding, Weather Forecast, and Air Quality JSON APIs (no API key) |
| **Location** | Browser Geolocation API + [BigDataCloud API](https://www.bigdatacloud.com/) | Client-side GPS reverse geocoding and automatic IP fallback |
| **Icons & Fonts** | [Remix Icon](https://remixicon.com/) & Google Fonts (`Poppins`) | Weather condition icons, UI controls, and typography |

---

## 📂 Project Structure

```text
Weather_App/
├── index.html      # Semantic HTML5 layout, SEO meta tags, inline SVG favicon
├── style.css       # Dark-mode UI, weather scene themes, animations, mobile responsive layout
├── script.js       # Geolocation, parallel API calls, AQI logic, city autocomplete
├── assets          # screenshort 
└── README.md       # Project documentation
```

---

## 🚀 Run Locally

No build tools, package installs, or API keys are required.

1. Clone the repository:

```bash
git clone [https://github.com/engg-angrejsingh/my-mini-projects.git](https://github.com/engg-angrejsingh/my-mini-projects.git)
```

2. Navigate into the `Weather_App` folder:

```bash
cd my-mini-projects/Weather_App
```

3. Open `index.html` directly in your browser (or launch with VS Code **Live Server** for full GPS geolocation support over `localhost`).

---

## 🌡️ AQI Scale Reference

| US AQI Range | Category | Indicator Color |
| :--- | :--- | :--- |
| `0 – 50` | Good | Green |
| `51 – 100` | Moderate | Yellow |
| `101 – 150` | Sensitive | Orange |
| `151 – 200` | Unhealthy | Red |
| `201 – 300` | Very Unhealthy | Purple |
| `301+` | Hazardous | Crimson |

---

## 👤 Author

**Angrej Singh**

- GitHub: [@engg-angrejsingh](https://github.com/engg-angrejsingh)
- LinkedIn: [Angrej Singh](https://www.linkedin.com/in/angrej-singh-a8a839373/)
- X: [@AngrejSingh_Dev](https://x.com/AngrejSingh_Dev)