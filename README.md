# Animated Creative Dashboard

A dual-view dashboard for the Live Creative feature — animated brand tiles on publisher pages.
Switch between **CEO view** (key numbers + charts) and **Learn how it works** (full explainer for new users).

---

## Files

```
animated-creative-dashboard/
├── index.html   — all page structure and content
├── style.css    — all styling (light + dark mode)
├── charts.js    — Chart.js chart definitions
├── app.js       — view switching logic
└── README.md    — this file
```

---

## How to host on GitHub Pages

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in
2. Click **New repository**
3. Name it `animated-creative-dashboard` (or anything you like)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload the files

**Option A — drag and drop (easiest)**
1. Open your new repository on GitHub
2. Click **Add file → Upload files**
3. Drag all 4 files (`index.html`, `style.css`, `charts.js`, `app.js`) into the upload area
4. Scroll down and click **Commit changes**

**Option B — via Git command line**
```bash
git clone https://github.com/YOUR_USERNAME/animated-creative-dashboard.git
cd animated-creative-dashboard
# copy your 4 files here, then:
git add .
git commit -m "Add dashboard files"
git push origin main
```

### Step 3 — Enable GitHub Pages

1. In your repository, go to **Settings** (top tab)
2. Scroll down to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Set branch to `main`, folder to `/ (root)`
5. Click **Save**
6. Wait ~60 seconds, then visit:

```
https://YOUR_USERNAME.github.io/animated-creative-dashboard/
```

---

## How to update the data

All data lives in `charts.js`. To update numbers:

### Update Batch 0 CTR results
```js
// Line 4-7 in charts.js
const B0_DATA = [5.53, 0.81, 2.26, 15.70, -2.51, 11.37];
//               Avast·Amzn  Rbck·Amzn  Shift·Amzn  Avast·Wmt  Rbck·Wmt  Shift·Wmt
```

### Update Batch 1 pre/post CTR
```js
const B1_PRE  = [0.2596, 0.1990, 0.0590, 0.0513];
const B1_POST = [0.2559, 0.1979, 0.0594, 0.0513];
//               OneNews·Amzn  Shift·Amzn  OneNews·Wmt  Shift·Wmt
```

### Update Batch 1 impressions change
```js
const IMPS_DATA = [-0.23, 4.64, -0.11, 9.03];
//                 OneNews·Amzn  Shift·Amzn  OneNews·Wmt  Shift·Wmt
```

### Update headline metric cards
Metric card numbers are in `index.html`. Search for `mcard-value` to find them:
```html
<div class="mcard-value">6</div>       <!-- creatives live -->
<div class="mcard-value">3</div>       <!-- publishers -->
<div class="mcard-value">2</div>       <!-- brands -->
<div class="mcard-value date-val">14 May</div>  <!-- next go-live -->
<div class="mcard-value positive">+15.7%</div>  <!-- best CTR uplift -->
```

### Add Batch 2 results
1. Duplicate a results section in `index.html` (e.g. copy the Batch 1 section)
2. Change the section number to `07`, update the title and description
3. Add new chart data arrays in `charts.js` and call `new Chart(...)` in the `DOMContentLoaded` block

---

## Dark mode

The dashboard automatically switches to dark mode based on the user's OS setting. No action needed — it's built into `style.css` using `@media (prefers-color-scheme: dark)`.

---

## Dependencies

| Library | Version | Loaded from |
|---|---|---|
| Chart.js | 4.4.1 | cdnjs.cloudflare.com |
| DM Sans font | latest | Google Fonts |
| DM Mono font | latest | Google Fonts |

No npm, no build step — just open `index.html` in a browser.

---

## Customisation tips

- **Change brand names**: search `Amazon` and `Walmart` in `index.html`
- **Change publisher names**: search `Redbrick`, `Shift`, `Avast` in `index.html`
- **Change go-live date**: update the `14 May` text in the header metric card and timeline
- **Add a new batch**: duplicate a batch section in `index.html`, add its chart data to `charts.js`
- **Change colours**: all colours are CSS variables at the top of `style.css`
