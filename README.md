# Product Management Portfolio Website

A high-performance, modern Product Management Portfolio showcasing data-driven product leadership, real-time systems, and an in-depth case study of the **TBM Bordeaux Live Transport Radar**.

---

## 📁 Structure

```text
portfolio/
├── index.html              # Main PM Portfolio Landing Page (Hero, Value Proposition, Projects, Competencies)
├── case-study-tbm.html     # Deep-dive Case Study: TBM Bordeaux Live Transport Radar
├── css/
│   └── style.css           # Modern design system (Dark mode, glassmorphism, responsive, accessible)
├── js/
│   └── main.js             # Interactive scripts (metric counters, dynamic telemetry simulator, scroll tracking)
├── assets/                 # Graphics, diagrams, and project assets
├── start_portfolio.bat     # 1-click launcher (starts local server and opens browser)
└── README.md               # Documentation & deployment guide
```

---

## 🚀 How to Run Locally

### Option 1: Double-Click
Double-click `start_portfolio.bat` in this folder. It will launch a local lightweight server and open your browser automatically at `http://localhost:3000`.

### Option 2: Python Command Line
From this folder, run:
```bash
python -m http.server 3000
```
Then visit [http://localhost:3000](http://localhost:3000) in any browser.

### Option 3: Direct File Opening
You can open `index.html` directly in Chrome, Edge, Safari, or Firefox without any server required!

---

## 🌐 Deploying to the Web

This portfolio is 100% static, fast, and free to deploy:
- **GitHub Pages**: Push this folder to a GitHub repository and turn on GitHub Pages in repository settings.
- **Vercel**: Run `vercel` or connect your GitHub repo.
- **Netlify**: Drag and drop the `portfolio` folder directly into Netlify Drop.

