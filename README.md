# HaloSiber Portfolio

Website portofolio pixel art untuk Security Researcher. Built with Next.js + React Three Fiber.

---

## 🚀 Setup & Deploy

### 1. Install dependencies
```bash
npm install
```

### 2. Dev server
```bash
npm run dev
```
Buka `http://localhost:3000`

### 3. Build & deploy ke Vercel
```bash
# Option A: Vercel CLI
npx vercel

# Option B: Push ke GitHub → import di vercel.com (otomatis)
```

---

## ✏️ Panduan Edit (Cari komentar `EDIT DI SINI`)

### Ganti link sosial media
File: `components/HeroSection.js`
```js
const SOCIAL_LINKS = {
  wa: 'https://wa.me/628XXXXXXXXXX',      // Nomor WA kamu
  tiktok: 'https://tiktok.com/@username', // TikTok kamu
  github: 'https://github.com/username',  // GitHub kamu
  discord: 'https://discord.gg/XXXXXX',   // Discord kamu
};
```

### Ganti QR Code
File: `components/InteractiveVoxelCard.js`
1. Simpan file QR kamu di `public/images/qr-code.png`
2. Ubah baris:
```js
const QR_CODE_SRC = null;
// menjadi:
const QR_CODE_SRC = '/images/qr-code.png';
```
3. Di dalam `PixelQRCode` component, ganti div placeholder dengan:
```jsx
<img src={qrSrc} alt="QR Code" width={112} height={112} style={{ imageRendering: 'pixelated' }} />
```

### Ganti teks deskripsi
File: `components/HeroSection.js` → objek `content`

### Tambah/hapus skill
File: `components/SkillsSection.js` → array `SKILLS`

### Tambah/hapus project
File: `components/ProjectsSection.js` → array `PROJECTS`

### Ganti konten belakang kartu
File: `components/InteractiveVoxelCard.js` → function `PixelQRCode`

---

## 📁 Struktur File

```
halosiber/
├── components/
│   ├── IntroLoader.js        ← Animasi boot screen
│   ├── HeroSection.js        ← Bagian atas (nama + sosmed)
│   ├── InteractiveVoxelCard.js ← Kartu 3D (modular, edit di sini)
│   ├── SkillsSection.js      ← Grid skill + progress bar
│   ├── ShowcaseSection.js    ← Layout kartu + skill berdampingan
│   ├── ProjectsSection.js    ← Grid project cards
│   └── Footer.js             ← Footer
├── pages/
│   ├── _app.js
│   ├── _document.js          ← Google Fonts ada di sini
│   └── index.js              ← Halaman utama
├── styles/
│   └── globals.css           ← Semua CSS custom + Tailwind
├── public/
│   └── images/               ← Taruh QR code di sini
├── tailwind.config.js
├── next.config.js
├── vercel.json
└── package.json
```

---

## 🛠 Tech Stack
- **Next.js 14** — Framework React
- **Tailwind CSS** — Utility styling
- **React Three Fiber** — 3D rendering
- **Drei** — R3F helpers
- **Framer Motion** — Animasi
- **Three.js** — WebGL backend
- **Google Fonts** — Press Start 2P + VT323
