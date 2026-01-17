# MESTR Roadmap

Timeline interactiv React pentru progresul proiectului MESTR.

## Stack Tehnologic

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Vercel** - Deployment platform

## Setup Local

```bash
# Instalare dependențe
npm install

# Pornire development server
npm run dev

# Build pentru producție
npm run build

# Preview build local
npm run preview
```

## Deploy pe Vercel

1. Push repository pe GitHub
2. Conectează repository-ul la Vercel
3. Vercel va detecta automat configurația Vite
4. Deploy automat la fiecare push

Sau folosește Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Structură Proiect

```
mestr-roadmap/
├── src/
│   ├── components/
│   │   ├── Roadmap.jsx           # Componenta principală
│   │   ├── RoadmapCard.jsx       # Card quarter
│   │   └── MilestoneModal.jsx    # Modal detalii
│   ├── data/
│   │   └── roadmapData.js        # Date 2026-2028
│   ├── main.jsx                  # Entry point
│   ├── App.jsx                   # Integration point
│   └── index.css                 # Tailwind + Animations
├── index.html                    # HTML template
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vercel.json                   # Vercel configuration
├── ROADMAP_COMPONENT.md          # Documentație componenta
└── package.json                  # Dependencies
```

## 🎯 Funcționalități

### ✅ Implementat

- **Timeline Interactiv**: 3 ani (2026-2028), 10 quarters, ~40 milestones
- **Status System**: IN_PROGRESS (Q1 2026), COMPLETED, UPCOMING
- **Progress Bar**: Sticky top, animat, X/Y milestones
- **Modal Detaliat**: Click pe milestone → context complet
- **Countdown Timer**: Pentru Demo Day (7 Martie 2026) dacă <30 zile
- **Share Buttons**: LinkedIn, Twitter, Facebook
- **Email Signup**: Form "Notify Me" pentru updates
- **Export PDF**: Button (placeholder - needs implementation)
- **Animații**: Fade in on scroll, pulse, hover effects
- **Responsive**: Desktop grid, mobile scroll

### 🔜 TODO

- [ ] PDF export real (html2canvas + jsPDF)
- [ ] Email service integration (Mailchimp/ConvertKit)
- [ ] Analytics tracking (Google Analytics)
- [ ] Admin panel pentru update-uri

## 📚 Documentație

Consultă **[ROADMAP_COMPONENT.md](./ROADMAP_COMPONENT.md)** pentru:
- Cum updatezi milestones
- Cum customizezi culorile
- Cum integrezi în alt proiect
- Implementare PDF export
- Email service setup

## 🎨 Preview

**Desktop:**
- Grid 4 coloane (4 quarters simultan)
- Hover tooltips pe carduri
- Modal full-width

**Mobile:**
- Stack vertical
- Touch-friendly
- Scroll natural

## 📊 Cum Updatezi Datele

### 1. Marchează milestone completat:

Editează `src/data/roadmapData.js`:

```javascript
{
  id: "demo-day-1",
  completed: true, // false → true
}
```

### 2. Schimbă status quarter:

```javascript
{
  id: "2026-q2",
  status: "IN_PROGRESS", // UPCOMING → IN_PROGRESS
}
```

### 3. Updateză current quarter:

```javascript
currentYear: 2026,
currentQuarter: "Q2", // Q1 → Q2
```

Consultă [ROADMAP_COMPONENT.md](./ROADMAP_COMPONENT.md) pentru detalii complete.

## Status

✅ **Setup complet + Componenta Roadmap implementată!**
🚀 **Ready for deployment**
