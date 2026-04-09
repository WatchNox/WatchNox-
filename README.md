# 🕐 WATCH NOX — Premium Watch Website

A luxury, light-themed, interactive e-commerce website for **WATCH NOX** — Dhaka, Bangladesh.

---

## 📁 Project Structure

```
watchnox/
├── index.html          ← Main website file
├── style.css           ← All styles (light luxury theme)
├── script.js           ← Interactions: 3D tilt, drag rotation, filter
├── README.md           ← This file
└── assets/
    ├── logo.png        ← Your logo (replace SVG in header)
    ├── casio/
    │   ├── a158w/
    │   │   ├── frame_01.jpg   ← Watch frame images
    │   │   ├── frame_02.jpg
    │   │   └── ... frame_30.jpg
    │   ├── a159w/
    │   │   └── frame_01.jpg ... frame_30.jpg
    │   └── f91w/
    │       └── frame_01.jpg ... frame_30.jpg
    ├── skmei/
    │   └── original/
    │       └── frame_01.jpg ... frame_30.jpg
    └── poedagar/
        └── 930/
            └── frame_01.jpg ... frame_30.jpg
```

---

## 🖼️ HOW TO ADD YOUR WATCH IMAGES (Step-by-Step)

### Step 1: Organize Your Photos
Name your images like this:
```
frame_01.jpg
frame_02.jpg
frame_03.jpg
...
frame_30.jpg
```
Put them in the correct folder (e.g., `assets/casio/a158w/`)

### Step 2: Edit index.html — Replace Placeholder with Your Images

Find this block in index.html (there's one for each watch):
```html
<!-- For Casio A158W, look for id="seq-casio-a158w" -->
<div class="image-sequence" id="seq-casio-a158w">
  <div class="watch-placeholder">
    <img src="..." class="product-img">   ← DELETE THIS
  </div>
</div>
```

Replace it with:
```html
<div class="image-sequence" id="seq-casio-a158w">
  <img src="assets/casio/a158w/frame_01.jpg" class="seq-frame active" data-index="0" alt="Casio A158W" loading="lazy">
  <img src="assets/casio/a158w/frame_02.jpg" class="seq-frame" data-index="1" alt="Casio A158W" loading="lazy">
  <img src="assets/casio/a158w/frame_03.jpg" class="seq-frame" data-index="2" alt="Casio A158W" loading="lazy">
  <!-- ... add all 20-30 frames ... -->
  <img src="assets/casio/a158w/frame_30.jpg" class="seq-frame" data-index="29" alt="Casio A158W" loading="lazy">
  <div class="drag-hint">
    <svg ...></svg>
    Drag to rotate
  </div>
</div>
```

**Key rules:**
- First image MUST have class `seq-frame active`
- All others just have class `seq-frame`
- Add `loading="lazy"` to all for performance
- Use 20–30 frames for smooth rotation

### Step 3: Add Your Logo
Replace the SVG logo in the `<nav>` section:
```html
<!-- Find this and replace with: -->
<img src="assets/logo.png" alt="WATCH NOX" class="logo-img" style="height:44px;">
```

### Step 4: Add a Hero Watch Image
Find `<div class="watch-placeholder-hero">` and replace with:
```html
<img src="assets/casio/a158w/frame_01.jpg" alt="Featured Watch" style="width:100%;height:100%;object-fit:contain;padding:20px;">
```

---

## ➕ HOW TO ADD A NEW WATCH PRODUCT

Copy this template into the `products-grid` div in `index.html`:

```html
<article class="product-card" data-brand="casio" data-model="newmodel">
  <!-- Optional badge: <div class="card-badge">New</div> -->
  <div class="product-viewer">
    <div class="product-tilt-wrap" data-tilt>
      <div class="image-sequence" id="seq-casio-newmodel">
        <!-- ADD YOUR IMAGES HERE (see Step 2 above) -->
        <img src="assets/casio/newmodel/frame_01.jpg" class="seq-frame active" data-index="0" alt="Watch Name" loading="lazy">
        <!-- ... more frames ... -->
        <div class="drag-hint">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/></svg>
          Drag to rotate
        </div>
      </div>
      <div class="shine-overlay"></div>
    </div>
  </div>
  <div class="product-info">
    <p class="product-brand">Casio</p>
    <h3 class="product-name">Model Name Here</h3>
    <div class="product-specs">
      <span class="spec">Feature 1</span>
      <span class="spec">Feature 2</span>
    </div>
    <p class="product-desc">Your premium product description here. Make it elegant and informative.</p>
    <div class="product-details">
      <div class="detail-row"><span class="detail-label">Movement</span><span class="detail-val">Quartz</span></div>
      <div class="detail-row"><span class="detail-label">Case</span><span class="detail-val">Stainless Steel</span></div>
    </div>
    <div class="product-actions">
      <a href="https://wa.me/8801631787082?text=I want to order MODEL NAME" target="_blank" class="btn-order">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Order via WhatsApp
      </a>
      <a href="https://m.me/watchnoxbd" target="_blank" class="btn-messenger">Messenger</a>
    </div>
  </div>
</article>
```

**data-brand values:** `casio` | `skmei` | `poedagar` (controls filter tabs)

---

## 🌐 HOW TO PUBLISH ON GITHUB PAGES (Free Hosting)

### Step 1: Create GitHub Account
Go to [github.com](https://github.com) and sign up (free).

### Step 2: Create a New Repository
1. Click the **+** button → **New repository**
2. Name it: `watchnox` (or anything you like)
3. Make it **Public**
4. Click **Create repository**

### Step 3: Upload Your Files
**Option A — Via GitHub Website (Easy):**
1. Open your repository
2. Click **Add file** → **Upload files**
3. Drag ALL your files (index.html, style.css, script.js, assets folder)
4. Click **Commit changes**

**Option B — Via Git (Faster for updates):**
```bash
git init
git add .
git commit -m "Initial WATCH NOX website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/watchnox.git
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository → **Settings**
2. Click **Pages** in the left sidebar
3. Under **Source**: select **Deploy from a branch**
4. Branch: **main** / Folder: **/ (root)**
5. Click **Save**

### Step 5: Your Website is Live! 🎉
Wait 1–2 minutes, then visit:
```
https://YOUR_USERNAME.github.io/watchnox/
```

---

## 📱 PERFORMANCE TIPS (Bangladesh Mobile Users)

1. **Compress images** before upload: Use [squoosh.app](https://squoosh.app) → convert to WebP → quality 75-80%
2. **Image sizes**: Max 300KB per frame image, 800×800px resolution
3. **30 frames** is ideal for smooth rotation. Less = choppier, more = slower load.
4. All images already have `loading="lazy"` — they only load when visible

---

## 📞 CONTACT INFO IN WEBSITE

| Field | Value |
|-------|-------|
| WhatsApp | 01631-787082 |
| Facebook | watchnoxbd |
| Instagram | @watchnoxbd |
| Location | Dhaka, Bangladesh 1100 |

To update: Search for `8801631787082` or `watchnoxbd` in index.html and replace.

---

*Built with ❤️ for WATCH NOX — Premium Timepieces, Dhaka*
