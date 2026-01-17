# 🚀 Quick Start Guide - MESTR Roadmap

Ghid rapid pentru a rula și customiza componenta Roadmap.

## ⚡ Start Rapid

```bash
# 1. Instalează dependențele
npm install

# 2. Pornește dev server
npm run dev

# 3. Deschide browser
# http://localhost:3000
```

Componenta Roadmap este deja integrată în `App.jsx` și gata de folosit! 🎉

## 📝 Editare Milestone-uri

### Exemple Practice

#### 1️⃣ Marchează Demo Day-ul ca finalizat (după 7 Martie 2026)

**Fișier:** `src/data/roadmapData.js`

**Găsește:**
```javascript
{
  id: "demo-day-1",
  text: "7 Martie: Primul Demo Day (Oradea)",
  completed: false, // ← Schimbă asta
  // ...
}
```

**Schimbă în:**
```javascript
{
  id: "demo-day-1",
  text: "7 Martie: Primul Demo Day (Oradea)",
  completed: true, // ✅ Completat!
  // ...
}
```

#### 2️⃣ Treci la Q2 2026 (când intri în Aprilie)

**Găsește Q1:**
```javascript
{
  id: "2026-q1",
  quarter: "Q1",
  status: "IN_PROGRESS", // ← Schimbă în "COMPLETED"
  // ...
}
```

**Găsește Q2:**
```javascript
{
  id: "2026-q2",
  quarter: "Q2",
  status: "UPCOMING", // ← Schimbă în "IN_PROGRESS"
  // ...
}
```

**Updatează și currentQuarter:**
```javascript
// La final în roadmapData
currentYear: 2026,
currentQuarter: "Q2", // Q1 → Q2
```

#### 3️⃣ Adaugă un milestone nou în Q2 2026

**Găsește Q2 2026 și adaugă în array-ul `milestones`:**

```javascript
{
  id: "2026-q2",
  quarter: "Q2",
  milestones: [
    // ... milestones existente
    {
      id: "new-milestone-q2", // ID unic
      text: "Lansare marketplace pentru absolvenți", // Descriere
      completed: false,
      importance: "Marketplace-ul conectează absolvenții cu firmele direct, reducând timpul de plasare de la 2 luni la 2 săptămâni.",
      context: "Firmele vor putea vedea profilurile absolvenților, proiectele lor, și review-urile. Absolvenții își construiesc portofoliul public."
    }
  ]
}
```

## 🎨 Customizare Culori

### Schimbă culoarea primară (albastru → altă culoare)

**Fișier:** `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9', // ← Schimbă hex-ul aici
        600: '#0284c7',
        700: '#0369a1',
      },
    },
  },
}
```

**Exemplu: Roșu în loc de albastru**
```javascript
primary: {
  500: '#ef4444', // red-500
  600: '#dc2626', // red-600
  700: '#b91c1c', // red-700
}
```

### Schimbă culoarea de accent (portocaliu → altă culoare)

**Găsește în `src/components/Roadmap.jsx`:**

```javascript
<button className="bg-gradient-to-r from-orange-500 to-red-500">
  Download PDF
</button>
```

**Schimbă în:**
```javascript
<button className="bg-gradient-to-r from-purple-500 to-pink-500">
  Download PDF
</button>
```

## 📊 Statistici Custom

### Afișează progress per an

**Adaugă în `Roadmap.jsx`:**

```javascript
function Roadmap() {
  // Calculează progress pentru 2026
  const year2026 = roadmapData.years.find(y => y.year === 2026);
  const milestones2026 = year2026.quarters.flatMap(q => q.milestones);
  const completed2026 = milestones2026.filter(m => m.completed).length;
  const total2026 = milestones2026.length;
  const progress2026 = (completed2026 / total2026) * 100;

  return (
    <div>
      {/* Afișează pe pagină */}
      <p>Progress 2026: {progress2026.toFixed(0)}%</p>
      {/* ... rest */}
    </div>
  );
}
```

## 🔧 Integrare Email Service

### Mailchimp Integration

**1. Instalează:**
```bash
npm install @mailchimp/mailchimp_marketing
```

**2. Creează API route (backend):**

```javascript
// pages/api/subscribe.js (Next.js) sau backend Express
import mailchimp from '@mailchimp/mailchimp_marketing';

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: process.env.MAILCHIMP_SERVER_PREFIX, // ex: "us1"
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  try {
    await mailchimp.lists.addListMember(process.env.MAILCHIMP_LIST_ID, {
      email_address: email,
      status: 'subscribed',
    });

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

**3. Updatează `Roadmap.jsx`:**

```javascript
const handleEmailSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });

    if (response.ok) {
      setEmailSubmitted(true);
    } else {
      alert('Eroare la înscriere. Încearcă din nou.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Eroare de conexiune.');
  }
};
```

## 📄 PDF Export (Real Implementation)

**1. Instalează:**
```bash
npm install html2canvas jspdf
```

**2. Updatează `handleExportPDF` în `Roadmap.jsx`:**

```javascript
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const handleExportPDF = async () => {
  // Ascunde butoanele temporar
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => btn.style.display = 'none');

  // Capture screenshot
  const element = document.body;
  const canvas = await html2canvas(element, {
    scale: 2, // Quality
    logging: false,
    useCORS: true
  });

  // Restore buttons
  buttons.forEach(btn => btn.style.display = '');

  // Generate PDF
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');

  const imgWidth = 210; // A4 width in mm
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // Add first page
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= 297; // A4 height

  // Add more pages if needed
  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;
  }

  pdf.save('mestr-roadmap.pdf');
};
```

## 🚀 Deploy pe Vercel

### Opțiunea 1: GitHub → Vercel (Recomandat)

**1. Push pe GitHub:**
```bash
git init
git add .
git commit -m "Initial commit: MESTR Roadmap"
git branch -M main
git remote add origin https://github.com/USERNAME/mestr-roadmap.git
git push -u origin main
```

**2. Conectează la Vercel:**
- Mergi pe [vercel.com](https://vercel.com)
- Click "Import Project"
- Selectează repository-ul GitHub
- Click "Deploy"

**3. Vercel detectează automat:**
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

✅ Deploy automat la fiecare push pe `main`!

### Opțiunea 2: Vercel CLI

```bash
# Instalează Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

## 🎯 Exemple de Customizare

### 1. Schimbă headline-ul

**Fișier:** `src/data/roadmapData.js`

```javascript
export const roadmapData = {
  headline: "Cum construim cel mai bun program de meserii", // ← Editează aici
  subheadline: "De la 0 la 1.000+ în 3 ani", // ← Și aici
  // ...
}
```

### 2. Adaugă un al 4-lea an (2029)

**Adaugă în array-ul `years`:**

```javascript
years: [
  // ... 2026, 2027, 2028
  {
    year: 2029,
    quarters: [
      {
        id: "2029-q1",
        quarter: "Q1",
        period: "Ian-Mar",
        status: "UPCOMING",
        milestones: [
          {
            id: "expansion-2029",
            text: "Expansiune în 5 orașe",
            completed: false,
            importance: "...",
            context: "..."
          }
        ],
        target: "200 cursanți Q1",
        details: "Anul scalării nationale.",
        icon: "🌍"
      }
      // ... Q2, Q3, Q4
    ]
  }
]
```

### 3. Schimbă icon-urile pentru quarters

**În `roadmapData.js`, găsește:**

```javascript
{
  quarter: "Q1",
  icon: "🎯" // ← Schimbă cu orice emoji
}
```

**Exemple:**
- 🚀 (lansare)
- 💎 (premium)
- ⚡ (rapid)
- 🔥 (trending)
- 🏆 (victorie)

## 🐛 Troubleshooting

### Problema: Componenta nu se afișează

**Verifică:**
1. `npm install` rulat?
2. `npm run dev` rulează?
3. Console errors? (F12 în browser)

### Problema: Animațiile nu funcționează

**Verifică:** `index.css` conține animațiile custom?

```css
@keyframes fadeIn { ... }
@keyframes slideUp { ... }
```

### Problema: Countdown nu se afișează

**Verifică:**
1. Data e în format corect: `"2026-03-07"`
2. Data e <30 zile în viitor
3. Milestone ID = `"demo-day-1"`

### Problema: Modal nu se închide

**Verifică:** Click pe overlay (fundal negru) sau tasta ESC.

**Dacă tot nu funcționează:** Verifică că `onClose` e trecut corect la `MilestoneModal`.

## 📚 Resurse

- **Documentație completă:** [ROADMAP_COMPONENT.md](./ROADMAP_COMPONENT.md)
- **Tailwind CSS Docs:** https://tailwindcss.com/docs
- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev

## 💬 Suport

Întrebări? Issues?
1. Citește [ROADMAP_COMPONENT.md](./ROADMAP_COMPONENT.md)
2. Verifică console errors (F12)
3. Deschide issue pe GitHub

---

**Succes cu MESTR Roadmap! 🚀**
