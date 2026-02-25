# CORE — People Dashboard

## 🔗 Links

| Resource | URL |
|---|---|
| **GitHub Repository** | `https://github.com/YOUR_USERNAME/core-people-dashboard` |
| **Live Demo (Vercel)** | `https://core-people-dashboard.vercel.app` |

> ⚠️ Replace the above with your actual GitHub and Vercel URLs after deployment.

---

## 📸 Preview

![CORE People Dashboard](./src/assets/preview.png)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 18](https://react.dev/) |
| Build Tool | [Vite](https://vitejs.dev/) |
| Styling | Plain CSS (custom, no UI library) |
| Icons | Custom inline SVGs (no icon library needed) |
| Fonts | [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts |
| Deployment | [Vercel](https://vercel.com/) |

---

## 📁 Project Structure

```
src/
├── PeopleDashboard.css       # All global styles
├── employees.js              # Employee data array (edit to add your own photos)
├── icons.jsx                 # All SVG icon components
├── pages/
│   └── People.jsx            # Main page — state management & layout
└── components/
    ├── Sidebar.jsx           # Left navigation drawer
    ├── Header.jsx            # Top bar with clock, icons, avatar
    ├── Searchbar.jsx         # Search input + action buttons
    ├── EmployeeCard.jsx      # Individual employee card
    └── PaginationBar.jsx     # Bottom pagination row
```

---

## ⚙️ Setup Instructions

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/core-people-dashboard.git
cd core-people-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

### 4. Build for Production

```bash
npm run build
```


---

## 🖼️ Adding Your Own Employee Photos

Open `src/employees.js` and update the `photo` field for each employee:

**Option A — Local file (recommended)**
```js
import ethan from "./assets/photos/ethan.jpg";

// 3. Use it in the array
{ id: 1, name: "Ethan Lee", role: "IT Specialist", photo: ethan, dots: [...] }
```

**Option B — Public folder**
```js
{ id: 1, name: "Ethan Lee", role: "IT Specialist", photo: "/photos/ethan.jpg", dots: [...] }
```

---

## 🚀 Deploy to Vercel (Step by Step)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**
5. Your live URL is ready in ~1 minute ✅

---

## 📦 Create a New Vite + React Project (from scratch)

If you are setting this up fresh:

```bash
npm create vite@latest core-people-dashboard -- --template react
cd core-people-dashboard
npm install
```

Then copy the `src/` files from this project into your new project's `src/` folder.

---

## ✅ Features

- ✅ Pixel-perfect match to Figma design
- ✅ Fully responsive — mobile, tablet, desktop
- ✅ Mobile sidebar with slide-in drawer + overlay
- ✅ Live ticking clock in the header
- ✅ Search / filter employees by name or role
- ✅ Rows per page selector in pagination
- ✅ Sticky rounded sidebar with gap (matches Figma layout)
- ✅ No external UI libraries — pure React + CSS
- ✅ Clean component-based architecture

---

## 💡 Assumptions Made

1. **No backend / API** — Employee data is hardcoded in `employees.js`. In a real app this would be fetched from an API.
2. **Pagination is UI-only** — The `< >` buttons and rows-per-page selector are wired to state but do not actually paginate data since all 12 employees fit on one page.
3. **Search is client-side** — Filters the local employee array in real time; no server-side search.
4. **Photos** — Placeholder avatars from [pravatar.cc](https://pravatar.cc) are used. Replace with real photos via `employees.js`.
5. **Active nav item** — "People" is hardcoded as active since this is a single-page demo. In a real app, React Router would handle active states.
6. **Dots on cards** — All employees share the same 4 dot colors as shown in the Figma. These can be customized per employee in `employees.js`.

