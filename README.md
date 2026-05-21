# 🇮🇳 Government Scheme Finder — Frontend

A clean, mobile-friendly React app that helps Indian citizens discover government welfare schemes they qualify for — powered by Gemini AI on the backend.

[//]: # "> Live demo: [your-deployment-url-here]  "

> Backend repo: [https://github.com/Ghanshyam32/yojana-ai]

---

<!-- ## 📸 Screenshots

![Starting Page](screenshots/step1-personal.jpg)

![Starting Page](screenshots/step2-financial.jpg)

![Starting Page](screenshots/step3-needs.jpg)

![Results](screenshots/results.jpg) -->

## 📸 Screenshots

<div align="center">

<table>
  <tr>
    <td align="center"><b>Step 1 — Personal</b></td>
    <td align="center"><b>Step 2 — Financial</b></td>
  </tr>
  <tr>
    <td><img src="screenshots/step1-personal.jpg" width="340"/></td>
    <td><img src="screenshots/step2-financial.jpg" width="340"/></td>
  </tr>
  <tr>
    <td align="center"><b>Step 3 — Primary Need</b></td>
    <td align="center"><b>Results</b></td>
  </tr>
  <tr>
    <td><img src="screenshots/step3-needs.jpg" width="340"/></td>
    <td><img src="screenshots/results.jpg" width="340"/></td>
  </tr>
</table>

</div>

---

## ✨ Features

- 3-step guided form — no confusing fields, just simple choices
- Tap-to-select chips for all options (no typing required)
- AI-matched results with a plain-English reason per scheme
- Direct "Apply Now" links to official government portals
- Works on mobile — designed for small screens first
- Indian government aesthetic — tricolor accents, clean typography

---

## 🛠 Tech Stack

|           |                                       |
| --------- | ------------------------------------- |
| Framework | React 18                              |
| Styling   | Inline styles + CSS animations        |
| Fonts     | Google Fonts (Noto Serif + Noto Sans) |
| API       | Fetch API → Spring Boot backend       |
| AI        | Google Gemini 2.5 Flash (via backend) |
| Build     | Vite                                  |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- The [backend](https://github.com/Ghanshyam32/yojana-ai) running on `localhost:8080`

### 1. Clone and install

```bash
git clone https://github.com/Ghanshyam32/yojana-ai-frontend.git
cd govt-scheme-frontend
npm install
```

### 2. Run

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

> Make sure your Spring Boot backend is running on port 8080 first.

---

## 🔗 Connecting to Backend

The API base URL is set at the top of `src/App.jsx`:

```js
const API_BASE = "http://localhost:8080/api";
```

For production, change this to your deployed backend URL:

```js
const API_BASE = "https://your-backend-domain.com/api";
```

---

## 📱 How It Works

**Step 1 — Personal Details**  
User selects age (slider), state, and gender.

**Step 2 — Financial & Social Profile**  
Income range, occupation, social category, and land ownership (shown only for farmers).

**Step 3 — Primary Need**  
What kind of support they're looking for — agriculture, housing, health, education, employment, or skill development.

**Results**  
Gemini AI returns up to 6 matching schemes ranked by relevance, each with a one-line reason and a direct apply link.

---

## 🌐 Deployment

### Vercel (recommended, free)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# drag and drop the dist/ folder on netlify.com
```

### GitHub Pages

```bash
npm run build
# push dist/ to gh-pages branch
```

> Remember to update `API_BASE` to your production backend URL before building.

---

## 📂 Project Structure

```
src/
└── App.jsx        # Everything — form, results, API call
public/
└── index.html
```

Single-file component for simplicity. Easy to split into components as it grows.

---

## 🔮 Roadmap

- [ ] Hindi language toggle
- [ ] Share results via WhatsApp
- [ ] Offline mode with cached scheme list
- [ ] State-specific scheme filtering
- [ ] PWA support for home screen install

---

## ⚠️ Disclaimer

Results are AI-generated guidance only. Always verify eligibility on official government portals before applying.

---

## 👨‍💻 Author

**Ghanshyam** — Java Backend Developer  
[LinkedIn](https://www.linkedin.com/in/ghanshyam-mishra-se/) · [GitHub](https://github.com/Ghanshyam32)
